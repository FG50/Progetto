import { useId, useState, type FormEvent } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { MAX_MESSAGGIO, type Impresa, type Profilo, type TipoContatto } from "../lib/tipi";

type Stato = { fase: "pronto" } | { fase: "invio" } | { fase: "inviato" } | { fase: "errore"; messaggio: string };

const ERRORI: Record<string, string> = {
  "troppe-richieste": "Troppe richieste in poco tempo. Riprova tra un minuto",
  "richiesta-non-valida": "Controlla l'email e il telefono, poi riprova",
  "contatti-non-attivi": "I contatti non sono attivi su questa installazione",
};

interface Props {
  tipo: TipoContatto;
  /** Per "aiuto": il bando su cui si chiede aiuto */
  bandoId?: string;
  /** Per "avvisi": i filtri da salvare insieme all'email */
  profilo?: Profilo;
  azienda: Impresa | null;
  /** Testo del bottone di invio */
  azione: string;
  /** Il modulo completo (nome, telefono, messaggio) o solo l'email */
  completo?: boolean;
  /** Cosa dire dopo l'invio */
  grazie: string;
}

/** Modulo di contatto: manda a /api/contatto e non salva niente nel browser. */
export function ModuloContatto({ tipo, bandoId, profilo, azienda, azione, completo = false, grazie }: Props) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState(azienda?.nome ?? "");
  const [telefono, setTelefono] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [trappola, setTrappola] = useState("");
  const [stato, setStato] = useState<Stato>({ fase: "pronto" });

  if (stato.fase === "inviato") {
    return (
      <p className="contatto-fatto" role="status">
        <Check size={16} strokeWidth={2} aria-hidden />
        {grazie}
      </p>
    );
  }

  async function invia(e: FormEvent) {
    e.preventDefault();
    setStato({ fase: "invio" });
    const { cerca: _cerca, ...filtri } = profilo ?? ({} as Profilo);
    try {
      const risposta = await fetch("/api/contatto", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          tipo,
          email,
          nome,
          telefono,
          messaggio,
          bandoId: bandoId ?? null,
          azienda: azienda ? { piva: azienda.piva, nome: azienda.nome } : null,
          profilo: profilo ? filtri : null,
          consenso,
          sito: trappola,
        }),
      });
      const dati = (await risposta.json().catch(() => ({}))) as { errore?: string };
      if (!risposta.ok) throw new Error(dati.errore);
      setStato({ fase: "inviato" });
    } catch (err) {
      const codice = err instanceof Error ? err.message : "";
      setStato({ fase: "errore", messaggio: ERRORI[codice] ?? "Non è partito. Riprova tra poco" });
    }
  }

  return (
    <form className={completo ? "contatto completo" : "contatto"} onSubmit={invia}>
      <div className="contatto-campi">
        <label className="campo">
          <span className="campo-etichetta">Email</span>
          <input
            className="testo"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            value={email}
            placeholder="nome@azienda.it"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {completo && (
          <>
            <label className="campo">
              <span className="campo-etichetta">
                Nome o azienda <span className="muto">facoltativo</span>
              </span>
              <input
                className="testo"
                autoComplete="organization"
                maxLength={120}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </label>
            <label className="campo">
              <span className="campo-etichetta">
                Telefono <span className="muto">facoltativo</span>
              </span>
              <input
                className="testo"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />
            </label>
          </>
        )}
      </div>

      {completo && (
        <label className="campo">
          <span className="campo-etichetta">
            Cosa vorresti finanziare <span className="muto">facoltativo</span>
          </span>
          <textarea
            rows={3}
            maxLength={MAX_MESSAGGIO}
            value={messaggio}
            placeholder="Es. Un gestionale e la formazione del team. Siamo 12 persone"
            onChange={(e) => setMessaggio(e.target.value)}
          />
        </label>
      )}

      {/* Nascosto alle persone: lo compilano solo i bot. */}
      <label className="trappola" aria-hidden>
        Sito
        <input tabIndex={-1} autoComplete="off" value={trappola} onChange={(e) => setTrappola(e.target.value)} />
      </label>

      {azienda && (
        <p className="campo-nota">
          Con la richiesta mandiamo anche {azienda.nome} (P.IVA {azienda.piva}), che hai inserito nei filtri.
        </p>
      )}

      <label className="consenso" htmlFor={`${id}-consenso`}>
        <input
          id={`${id}-consenso`}
          type="checkbox"
          required
          checked={consenso}
          onChange={(e) => setConsenso(e.target.checked)}
        />
        <span>
          Ho letto l'
          <a href="/#privacy" target="_blank" rel="noreferrer">
            informativa privacy
          </a>
          {tipo === "avvisi"
            ? " e voglio ricevere gli avvisi via email"
            : " e acconsento a essere ricontattato su questa richiesta"}
        </span>
      </label>

      <div className="contatto-piede">
        {stato.fase === "errore" && (
          <span className="errore piccolo" role="alert">
            {stato.messaggio}
          </span>
        )}
        <button className="bottone primario" type="submit" disabled={stato.fase === "invio"}>
          {stato.fase === "invio" && <LoaderCircle className="gira" size={16} strokeWidth={1.5} aria-hidden />}
          {azione}
        </button>
      </div>
    </form>
  );
}
