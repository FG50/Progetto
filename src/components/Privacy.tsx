import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CONFIG } from "../config";
import { dataLunga } from "../lib/formato";
import { MESI_CONSERVAZIONE, VERSIONE_PRIVACY } from "../lib/tipi";

/**
 * Informativa privacy (art. 13 GDPR), aperta da /#privacy.
 * È una base scritta sul funzionamento reale dell'app: chi la pubblica la faccia rivedere a chi segue la sua privacy.
 */
export function Privacy({ chiudi }: { chiudi: () => void }) {
  const pannello = useRef<HTMLDivElement>(null);
  const t = CONFIG.titolare;
  const contattaci = t.email ? (
    <>
      scrivi a <a href={`mailto:${t.email}`}>{t.email}</a>
    </>
  ) : (
    <>
      usa i contatti su{" "}
      <a href={CONFIG.autore.url} target="_blank" rel="noreferrer">
        {CONFIG.autore.url.replace(/^https?:\/\//, "")}
      </a>
    </>
  );

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && chiudi();
    window.addEventListener("keydown", esc);
    pannello.current?.focus();
    return () => window.removeEventListener("keydown", esc);
  }, [chiudi]);

  return (
    <div className="velo" onClick={chiudi}>
      <div
        className="pannello privacy"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titolo-privacy"
        tabIndex={-1}
        ref={pannello}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="pannello-testa">
          <span className="muto">Aggiornata il {dataLunga(VERSIONE_PRIVACY)}</span>
          <button className="icona-bottone" onClick={chiudi} aria-label="Chiudi">
            <X size={18} strokeWidth={1.5} />
          </button>
        </header>

        <div className="pannello-corpo">
          <h2 id="titolo-privacy">Informativa privacy</h2>

          <section className="sezione">
            <h3>Chi tratta i dati</h3>
            <p>
              {t.nome}, P.IVA {t.piva}, con sede a {t.sede}. Per qualsiasi domanda sui tuoi dati {contattaci}.
            </p>
          </section>

          <section className="sezione">
            <h3>Cosa resta solo nel tuo browser</h3>
            <p>
              Filtri, partita IVA, descrizione dell'azienda e fornitore restano nella memoria del tuo browser, per
              ritrovarli alla prossima visita. Non ci arrivano e li cancelli svuotando i dati del sito. Non usiamo
              cookie di profilazione né pubblicità.
            </p>
          </section>

          <section className="sezione">
            <h3>Partita IVA</h3>
            <p>
              Quando scrivi una partita IVA la verifichiamo sul registro VIES della Commissione europea, che ci
              restituisce ragione sociale e sede. La risposta resta nella cache del server per 7 giorni, così la stessa
              partita IVA non viene chiesta due volte.
            </p>
          </section>

          <section className="sezione">
            <h3>Valutazione con l'AI e ricerca del fornitore</h3>
            <p>
              Solo se li usi, la descrizione dell'azienda, i filtri, i dati dell'azienda e del fornitore vanno a un
              modello di intelligenza artificiale tramite OpenRouter. Chiediamo a OpenRouter di usare solo fornitori
              che non conservano i dati e non li usano per addestrare i modelli. Questi fornitori possono trovarsi
              fuori dall'Unione europea, per esempio negli Stati Uniti. Non salviamo quello che scrivi: solo il
              giudizio dell'AI resta nella cache del server per 24 ore, per non pagare due volte la stessa domanda.
            </p>
          </section>

          <section className="sezione">
            <h3>Richieste di aiuto e avvisi</h3>
            <p>
              Se ci chiedi aiuto su un bando o ti iscrivi agli avvisi, salviamo email, nome, telefono e messaggio che
              scrivi, il bando o i filtri scelti e, se l'hai inserita, la partita IVA della tua azienda. Li usiamo solo
              per risponderti e per mandarti gli avvisi che hai chiesto. La base giuridica è la tua richiesta e il tuo
              consenso (art. 6.1 lettere a e b del GDPR). I dati stanno sui server di Cloudflare e si cancellano da
              soli dopo {MESI_CONSERVAZIONE} mesi. Puoi revocare il consenso e chiederne la cancellazione in ogni
              momento.
            </p>
          </section>

          <section className="sezione">
            <h3>Chi ci aiuta a far funzionare l'app</h3>
            <p>
              Cloudflare ospita l'app e i dati dei contatti. OpenRouter e i fornitori dei modelli AI elaborano le
              richieste di valutazione. La Commissione europea gestisce il registro VIES. Per i trasferimenti fuori
              dall'Unione europea valgono le garanzie previste dal GDPR, come le clausole contrattuali standard.
            </p>
          </section>

          <section className="sezione">
            <h3>I tuoi diritti</h3>
            <p>
              Puoi chiedere di vedere, correggere, cancellare o ricevere i tuoi dati, limitarne l'uso o opporti
              (articoli 15-22 del GDPR): per farlo {contattaci}. Puoi anche fare reclamo al{" "}
              <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">
                Garante per la protezione dei dati personali
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
