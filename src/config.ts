import type { Impresa } from "./lib/tipi";

// Chi pubblica l'app cambia solo questo file.
export const CONFIG = {
  nome: "Bandes",
  codice: "https://github.com/Martes-AI/bandes",
  autore: { nome: "Martes AI", url: "https://martes-ai.com" },
  /**
   * Invito mostrato sui bandi che pagano digitale, AI, software o formazione.
   * Mettilo a null per toglierlo.
   */
  invito: {
    testo: "Questo bando può pagare un progetto di AI o la formazione del tuo team. Martes AI può esserne il fornitore",
    azione: "Parliamone",
    url: "https://martes-ai.com",
  } as { testo: string; azione: string; url: string } | null,
  /**
   * Il fornitore già impostato nella valutazione con l'AI, che l'utente può cambiare.
   * Mettilo a null per partire senza fornitore.
   */
  fornitoreSuggerito: {
    impresa: {
      piva: "18331241002",
      nome: "Martes AI",
      comune: "Roma",
      provincia: "RM",
      regione: "Lazio",
      sito: "https://martes-ai.com",
    },
    cosa: "Progetti di AI su misura, automazione dei processi e formazione del team sull'AI",
  } as { impresa: Impresa; cosa: string } | null,
  /**
   * Chi tratta i dati di chi usa l'app: compare nell'informativa privacy (/#privacy).
   * Chi pubblica l'app mette qui i suoi dati. Se manca l'email, l'informativa rimanda al sito dell'autore.
   */
  titolare: {
    nome: "Martes AI",
    piva: "18331241002",
    sede: "Roma",
    email: null as string | null,
  },
  /**
   * Il riquadro "Vuoi aiuto con questo bando?" nella scheda di ogni bando.
   * Le richieste arrivano nel KV CONTATTI e, se c'è, al webhook (vedi README). Mettilo a null per toglierlo.
   */
  aiuto: {
    titolo: "Vuoi aiuto con questo bando?",
    testo: "Lasciaci un contatto: ti diciamo se puoi chiederlo e come preparare la domanda.",
  } as { titolo: string; testo: string } | null,
  /** L'iscrizione agli avvisi sui nuovi bandi, sopra la lista. Mettilo a null per toglierla. */
  avvisi: {
    titolo: "Avvisami sui nuovi bandi per me",
    testo: "Ti scriviamo quando esce un bando che corrisponde ai filtri che hai scelto. Ti cancelli quando vuoi.",
  } as { titolo: string; testo: string } | null,
};
