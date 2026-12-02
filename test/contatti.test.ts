import { describe, expect, it, vi } from "vitest";
import worker from "../worker/index";
import { chiaveContatto, contattoDaSalvare, leggiContatto, riassunto, webhookValido } from "../worker/contatti";
import { profiloVuoto } from "../src/lib/filtri";

const base = { tipo: "aiuto", email: "Anna@Esempio.IT", bandoId: "115547", consenso: true };

describe("leggiContatto", () => {
  it("tiene una richiesta di aiuto ben fatta e pulisce i campi", () => {
    const r = leggiContatto({
      ...base,
      nome: "  Anna\u0000 Rossi ",
      telefono: "+39 333 123 4567",
      messaggio: "Riga uno\nriga due\u0007",
      azienda: { piva: "IT 12345678903", nome: "ACME SRL" },
      profilo: { regione: "Veneto" },
    });
    expect(r).toEqual({
      tipo: "aiuto",
      email: "anna@esempio.it",
      nome: "Anna  Rossi",
      telefono: "+39 333 123 4567",
      messaggio: "Riga uno\nriga due",
      bandoId: "115547",
      azienda: { piva: "12345678903", nome: "ACME SRL" },
      profilo: null,
    });
  });

  it("senza consenso, con email o telefono sbagliati, o senza bando non passa", () => {
    expect(leggiContatto({ ...base, consenso: "sì" })).toBeNull();
    expect(leggiContatto({ ...base, consenso: undefined })).toBeNull();
    expect(leggiContatto({ ...base, email: "non-una-email" })).toBeNull();
    expect(leggiContatto({ ...base, email: "a@b" })).toBeNull();
    expect(leggiContatto({ ...base, telefono: "<script>" })).toBeNull();
    expect(leggiContatto({ ...base, bandoId: "../etc" })).toBeNull();
    expect(leggiContatto({ ...base, bandoId: undefined })).toBeNull();
    expect(leggiContatto({ ...base, tipo: "spam" })).toBeNull();
    expect(leggiContatto("ciao")).toBeNull();
  });

  it("per gli avvisi tiene solo i filtri ammessi e scarta un'azienda con P.IVA falsa", () => {
    const r = leggiContatto({
      tipo: "avvisi",
      email: "anna@esempio.it",
      consenso: true,
      bandoId: "115547",
      azienda: { piva: "12345678901", nome: "FALSA" },
      profilo: {
        regione: "Veneto",
        dimensione: "Gigante",
        soggetto: "startup",
        obiettivi: ["digitale", "digitale", "bitcoin"],
        soloFondoPerduto: true,
      },
    });
    expect(r?.bandoId).toBeNull();
    expect(r?.azienda).toBeNull();
    expect(r?.profilo).toEqual({
      regione: "Veneto",
      dimensione: null,
      soggetto: "startup",
      settore: null,
      obiettivi: ["digitale"],
      soloFondoPerduto: true,
    });
  });
});

describe("chiavi, riassunto e webhook", () => {
  const avvisi = contattoDaSalvare(
    { ...leggiContatto({ tipo: "avvisi", email: "a@b.it", consenso: true, profilo: { ...profiloVuoto, regione: "Lazio" } })! },
    null,
    "https://bandes.example",
    new Date("2026-12-02T10:00:00Z"),
  );

  it("un'iscrizione agli avvisi per email, una richiesta di aiuto per volta", () => {
    expect(chiaveContatto(avvisi)).toBe("avvisi:a@b.it");
    const aiuto = { ...avvisi, tipo: "aiuto" as const };
    expect(chiaveContatto(aiuto)).toMatch(/^aiuto:2026-12-02T10:00:00.000Z:[0-9a-f-]{36}$/);
  });

  it("registra versione e momento del consenso", () => {
    expect(avvisi.consenso).toEqual({ versione: "2026-12-02", quando: "2026-12-02T10:00:00.000Z" });
    expect(riassunto(avvisi)).toBe("Nuova iscrizione agli avvisi\na@b.it\nFiltri: Lazio");
  });

  it("accetta solo webhook https", () => {
    expect(webhookValido("https://hooks.slack.com/services/x")).toBe("https://hooks.slack.com/services/x");
    expect(webhookValido("http://esempio.it")).toBeNull();
    expect(webhookValido("non un url")).toBeNull();
    expect(webhookValido(undefined)).toBeNull();
  });
});

// ---------- L'endpoint, con un KV finto ----------

const catalogo = JSON.stringify({
  aggiornato: "2026-12-01",
  totaleCatalogo: 1,
  bandi: [{ id: "115547", titolo: "Bando di prova" }],
});

function ambiente(conKv = true) {
  const salvati = new Map<string, { valore: string; opzioni: unknown }>();
  const env = {
    ASSETS: { fetch: async () => new Response(catalogo) },
    MODELLO: "x",
    CONTATTI: conKv
      ? {
          put: async (chiave: string, valore: string, opzioni: unknown) => void salvati.set(chiave, { valore, opzioni }),
        }
      : undefined,
  };
  const ctx = { waitUntil: vi.fn(), passThroughOnException: vi.fn() };
  return { env, ctx, salvati };
}

const chiama = (env: unknown, ctx: unknown, corpo: unknown, percorso = "/api/contatto") =>
  worker.fetch!(
    new Request(`https://bandes.example${percorso}`, {
      method: percorso === "/api/contatto" ? "POST" : "GET",
      body: percorso === "/api/contatto" ? JSON.stringify(corpo) : undefined,
    }) as never,
    env as never,
    ctx as never,
  );

describe("POST /api/contatto", () => {
  it("salva la richiesta con il titolo del bando e la scadenza automatica", async () => {
    const { env, ctx, salvati } = ambiente();
    const r = await chiama(env, ctx, base);
    expect(r.status).toBe(200);
    expect(r.headers.get("x-frame-options")).toBe("DENY");
    const [[chiave, { valore, opzioni }]] = [...salvati];
    expect(chiave).toMatch(/^aiuto:/);
    expect(JSON.parse(valore)).toMatchObject({
      email: "anna@esempio.it",
      bando: { id: "115547", titolo: "Bando di prova" },
      sito: "https://bandes.example",
    });
    expect(opzioni).toMatchObject({ expirationTtl: 24 * 30 * 24 * 60 * 60 });
  });

  it("al bot che riempie il campo nascosto dice di sì e non salva niente", async () => {
    const { env, ctx, salvati } = ambiente();
    const r = await chiama(env, ctx, { ...base, sito: "https://spam.example" });
    expect(r.status).toBe(200);
    expect(salvati.size).toBe(0);
  });

  it("rifiuta un bando che non è nel catalogo e una richiesta senza consenso", async () => {
    const { env, ctx, salvati } = ambiente();
    expect((await chiama(env, ctx, { ...base, bandoId: "999" })).status).toBe(400);
    expect((await chiama(env, ctx, { ...base, consenso: false })).status).toBe(400);
    expect(salvati.size).toBe(0);
  });

  it("senza KV né webhook i contatti sono spenti, e /api/stato lo dice", async () => {
    const { env, ctx } = ambiente(false);
    expect((await chiama(env, ctx, base)).status).toBe(503);
    const stato = await (await chiama(env, ctx, null, "/api/stato")).json();
    expect(stato).toMatchObject({ contatti: false });
  });
});
