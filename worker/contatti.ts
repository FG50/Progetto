import { OBIETTIVI, SOGGETTI } from "../src/lib/filtri";
import { pivaValida, pulisciPiva } from "../src/lib/piva";
import {
  DIMENSIONI,
  MAX_MESSAGGIO,
  MESI_CONSERVAZIONE,
  VERSIONE_PRIVACY,
  type Profilo,
  type RichiestaContatto,
} from "../src/lib/tipi";

/** Un contatto come resta nel KV `CONTATTI` e come arriva al webhook. */
export interface ContattoSalvato extends RichiestaContatto {
  bando: { id: string; titolo: string } | null;
  consenso: { versione: string; quando: string };
  ricevuto: string;
  sito: string;
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]{1,185}\.[a-z]{2,24}$/i;
const TELEFONO = /^\+?[\d\s.\-()/]{6,30}$/;
const OBIETTIVI_AMMESSI = new Set(OBIETTIVI.map((o) => o.chiave));
const SOGGETTI_AMMESSI = new Set<string>(SOGGETTI.map((s) => s.chiave));

/** Testo libero: niente caratteri di controllo (gli a capo restano solo dove servono), spazi in fondo tolti. */
function testo(v: unknown, max: number, aCapo = false): string {
  if (typeof v !== "string") return "";
  const pulito = v.replace(aCapo ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ");
  return pulito.trim().slice(0, max);
}

function leggiProfilo(v: unknown): Omit<Profilo, "cerca"> | null {
  if (!v || typeof v !== "object") return null;
  const p = v as Record<string, unknown>;
  return {
    regione: testo(p.regione, 60) || null,
    dimensione: DIMENSIONI.includes(p.dimensione as never) ? (p.dimensione as Profilo["dimensione"]) : null,
    soggetto: SOGGETTI_AMMESSI.has(p.soggetto as string) ? (p.soggetto as Profilo["soggetto"]) : null,
    settore: testo(p.settore, 80) || null,
    obiettivi: Array.isArray(p.obiettivi)
      ? [...new Set(p.obiettivi.filter((o): o is string => typeof o === "string" && OBIETTIVI_AMMESSI.has(o)))]
      : [],
    soloFondoPerduto: p.soloFondoPerduto === true,
  };
}

/**
 * Il corpo arriva dal browser: si ricostruisce campo per campo.
 * Senza consenso, con un'email non valida o con un "aiuto" senza bando la richiesta non passa.
 */
export function leggiContatto(corpo: unknown): RichiestaContatto | null {
  if (!corpo || typeof corpo !== "object") return null;
  const c = corpo as Record<string, unknown>;
  if (c.tipo !== "aiuto" && c.tipo !== "avvisi") return null;
  if (c.consenso !== true) return null;

  const email = testo(c.email, 254).toLowerCase();
  if (!EMAIL.test(email)) return null;

  const telefono = testo(c.telefono, 30);
  if (telefono && !TELEFONO.test(telefono)) return null;

  const bandoId = typeof c.bandoId === "string" && /^\d{1,10}$/.test(c.bandoId) ? c.bandoId : null;
  if (c.tipo === "aiuto" && !bandoId) return null;

  let azienda: RichiestaContatto["azienda"] = null;
  if (c.azienda && typeof c.azienda === "object") {
    const a = c.azienda as Record<string, unknown>;
    const piva = pulisciPiva(String(a.piva ?? ""));
    const nome = testo(a.nome, 120);
    if (piva && pivaValida(piva) && nome) azienda = { piva, nome };
  }

  return {
    tipo: c.tipo,
    email,
    nome: testo(c.nome, 120),
    telefono,
    messaggio: testo(c.messaggio, MAX_MESSAGGIO, true),
    bandoId: c.tipo === "aiuto" ? bandoId : null,
    azienda,
    profilo: c.tipo === "avvisi" ? leggiProfilo(c.profilo) : null,
  };
}

/** Le iscrizioni agli avvisi hanno una chiave per email: una nuova iscrizione aggiorna i filtri. */
export function chiaveContatto(c: ContattoSalvato): string {
  return c.tipo === "avvisi" ? `avvisi:${c.email}` : `aiuto:${c.ricevuto}:${crypto.randomUUID()}`;
}

/** Una riga leggibile per chi riceve il contatto (Slack, Discord, email via Make o Zapier). */
export function riassunto(c: ContattoSalvato): string {
  const chi = [c.nome, c.azienda && `${c.azienda.nome} (P.IVA ${c.azienda.piva})`, c.email, c.telefono]
    .filter(Boolean)
    .join(" · ");
  if (c.tipo === "aiuto") {
    const su = c.bando ? `"${c.bando.titolo}" (id ${c.bando.id})` : `il bando ${c.bandoId}`;
    return `Nuova richiesta di aiuto su ${su}\n${chi}${c.messaggio ? `\n\n${c.messaggio}` : ""}`;
  }
  const filtri = c.profilo
    ? [c.profilo.regione, c.profilo.dimensione, c.profilo.settore, ...c.profilo.obiettivi].filter(Boolean).join(", ")
    : "";
  return `Nuova iscrizione agli avvisi\n${chi}${filtri ? `\nFiltri: ${filtri}` : ""}`;
}

export const SECONDI_CONSERVAZIONE = MESI_CONSERVAZIONE * 30 * 24 * 60 * 60;

export function contattoDaSalvare(
  r: RichiestaContatto,
  bando: { id: string; titolo: string } | null,
  sito: string,
  adesso = new Date(),
): ContattoSalvato {
  const quando = adesso.toISOString();
  return { ...r, bando, consenso: { versione: VERSIONE_PRIVACY, quando }, ricevuto: quando, sito };
}

/** Solo indirizzi https: il webhook lo imposta chi pubblica l'app, ma un errore di battitura non deve rompere niente. */
export function webhookValido(v: string | undefined): string | null {
  if (!v) return null;
  try {
    return new URL(v).protocol === "https:" ? v : null;
  } catch {
    return null;
  }
}
