<p align="center">
  <img src="docs/immagini/banner.png" alt="Bandes: tutti i bandi aperti per la tua impresa, in una pagina" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licenza-MIT-5be49b?style=flat-square&labelColor=141415" alt="Licenza MIT"></a>
  <a href="https://www.incentivitalia.gov.it/open-data"><img src="https://img.shields.io/badge/dati-Incentivi%20Italia-5be49b?style=flat-square&labelColor=141415" alt="Dati di Incentivi Italia"></a>
  <a href="https://workers.cloudflare.com"><img src="https://img.shields.io/badge/gira%20su-Cloudflare%20Workers-5be49b?style=flat-square&labelColor=141415&logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <img src="https://img.shields.io/badge/React%2019-TypeScript-5be49b?style=flat-square&labelColor=141415&logo=react&logoColor=white" alt="React 19 e TypeScript">
</p>

<p align="center">
  <b>Tutti i bandi aperti per le imprese italiane, in una pagina.</b><br>
  Scegli regione, dimensione e cosa vuoi finanziare: la lista si stringe sui bandi che puoi chiedere davvero.<br>
  Gratis, open source, tuo in pochi minuti.
</p>

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Martes-AI/bandes"><img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare"></a>
</p>

<p align="center">
  <img src="docs/immagini/demo.gif" alt="Bandes in azione: partita IVA, filtri, lista e scheda del bando" width="100%">
</p>

---

## 👋 Perché esiste

In Italia ogni giorno ci sono centinaia di bandi aperti: ministeri, regioni, Camere di Commercio.
Il catalogo pubblico ne conta più di seimila, tra aperti e chiusi.
Trovare quelli giusti per la tua azienda vuol dire passare ore tra siti diversi, PDF e requisiti scritti in burocratese.

Bandes fa quel lavoro per te.
Scrivi la partita IVA, dici cosa vuoi finanziare, e in un secondo vedi solo i bandi che fanno al caso tuo.
Se vuoi, l'AI li legge uno per uno e ti dice quali puoi chiedere e perché.

## ✨ Come si usa, in tre passi

### 1. Scrivi la tua partita IVA

Bandes la controlla sul registro europeo VIES, trova ragione sociale e sede e imposta da solo la regione.
La mappa si accende sulla tua regione e i numeri si aggiornano subito.

<img src="docs/immagini/filtri.png" alt="Partita IVA verificata, regione impostata e filtri attivi" width="100%">

### 2. Scegli cosa vuoi finanziare

Digitale e AI, software, formazione, macchinari, assunzioni, energia, export e altro.
Accanto a ogni voce vedi quanti bandi restano, prima ancora di cliccare.
La lista si ordina per pertinenza, scadenza o importo, e i bandi che chiudono entro 30 giorni hanno il loro timbro.

<img src="docs/immagini/lista.png" alt="La lista dei bandi filtrati con contributo e scadenza" width="100%">

### 3. Apri il bando e chiedi all'AI

Ogni scheda dice cos'è, a chi si rivolge, cosa prevede, quanto dà, quando scade, con il link al bando ufficiale.

<img src="docs/immagini/scheda.png" alt="La scheda di un bando con contributo, spesa ammessa, scadenza e dotazione" width="100%">

Racconti in due righe cosa fa la tua azienda e, se vuoi, a chi affideresti il lavoro.
L'AI legge i primi 20 bandi della lista e per ognuno ti dice **fa per te**, **da verificare** o **non fa per te**, con una frase sul perché e una sulla cosa da controllare.
Controlla anche le regole del bando su chi può fare da fornitore: elenchi, accreditamenti, legami con l'impresa.

<img src="docs/immagini/ai.png" alt="Il pannello per la valutazione con l'AI, con descrizione dell'azienda e fornitore" width="100%">

## 🧭 Cosa trovi dentro

| Funzione | Cosa fa |
|---|---|
| 📚 **Catalogo completo** | Ogni notte scarica l'open data di [Incentivi Italia](https://www.incentivitalia.gov.it/open-data), il portale del MIMIT, e tiene solo i bandi aperti |
| ⚡ **Filtri istantanei** | Regione, dimensione, tipo di impresa, settore, cosa vuoi finanziare, solo fondo perduto. Tutto gira nel browser |
| 🗺️ **Mappa d'Italia** | Ogni regione si accende in base a quanti bandi ha. Tocchi una regione e la lista si filtra |
| 🪪 **Partita IVA** | Verificata su [VIES](https://ec.europa.eu/taxation_customs/vies/), con ragione sociale e sede |
| 🤝 **Il fornitore** | Lo cerchi per partita IVA o per nome: Bandes lo trova sul web e verifica la partita IVA su VIES |
| 🤖 **AI facoltativa** | Un giudizio sui primi 20 bandi, con il perché. Senza chiave AI l'app funziona lo stesso |
| 📬 **Contatti** | Nella scheda di ogni bando "Vuoi aiuto con questo bando?", sopra la lista l'iscrizione agli avvisi. Chi pubblica l'app riceve le richieste nel KV e, se vuole, su Slack, Discord, Make o Zapier |
| 🔒 **Niente account** | Nessun login: profilo e filtri restano nel tuo browser. La descrizione dell'azienda va solo al modello AI, e solo se lo usi. Sul server resta solo il contatto che lasci tu, con il consenso, e si cancella da solo dopo 24 mesi |

## 🚀 Mettilo online in 5 minuti

Il modo più semplice è il pulsante qui sotto: Cloudflare copia il progetto sul tuo account e lo pubblica.
Il piano gratuito di Cloudflare Workers basta.

<a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Martes-AI/bandes"><img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare"></a>

Oppure a mano, dal terminale:

```bash
npx wrangler login
npm run deploy
npx wrangler secret put OPENROUTER_API_KEY   # facoltativo, per l'AI
```

### Quanto costa

- **L'app:** zero, sul piano gratuito di Cloudflare.
- **L'AI:** la paga chi pubblica l'app. Con il modello predefinito (`deepseek/deepseek-v4.1-flash`) una valutazione di 20 bandi costa circa un centesimo, una ricerca del fornitore per nome meno di un centesimo.
- **Protezioni già incluse:** ogni indirizzo IP può chiedere al massimo 5 valutazioni e 20 ricerche al minuto, e le domande uguali escono dalla cache senza pagare.

Metti comunque un tetto di spesa alla chiave su [OpenRouter](https://openrouter.ai/keys).
Il modello si cambia nella variabile `MODELLO` di `wrangler.jsonc`.

### Renderlo privato

Se pubblichi l'app solo per il tuo team, proteggi l'indirizzo con [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/applications/configure-apps/self-hosted-apps/): chi non è autorizzato non vede la pagina e non consuma la tua chiave AI.
La demo di Martes AI è protetta così.

### Ricevere i contatti

Le richieste di aiuto e le iscrizioni agli avvisi finiscono nel KV `CONTATTI`, che wrangler crea da solo al primo deploy.
Per leggerle:

```bash
npx wrangler kv key list --binding CONTATTI --remote
npx wrangler kv key get --binding CONTATTI --remote "aiuto:2026-12-02T10:00:00.000Z:..."
```

Le chiavi `aiuto:…` sono le richieste di aiuto, una per invio; le chiavi `avvisi:<email>` sono le iscrizioni, una per email con gli ultimi filtri scelti.

Per ricevere ogni contatto appena arriva, imposta un webhook https: Slack e Discord mostrano il riassunto, Make e Zapier ricevono anche tutti i campi in `contatto`.

```bash
npx wrangler secret put WEBHOOK_CONTATTI
```

Gli avvisi per ora si mandano a mano: prima del primo invio chiedi a ogni iscritto di confermare l'email.
Se togli il KV e non metti il webhook, i moduli spariscono.

### Privacy

L'informativa si apre da `/#privacy` e dal piede della barra laterale.
Chi pubblica l'app mette i suoi dati in `titolare` dentro `src/config.ts` e la fa rivedere a chi segue la sua privacy: il testo descrive come funziona l'app, ma non sostituisce un parere.
La valutazione con l'AI passa solo da provider che, secondo OpenRouter, non conservano i dati e non li usano per addestrare i modelli (`data_collection: "deny"`).

## 💻 Provarlo sul tuo computer

Serve Node.js 20 o più recente.

```bash
git clone https://github.com/Martes-AI/bandes
cd bandes
npm install
npm run catalogo   # scarica i bandi aperti di oggi
npm run dev        # apre l'app su http://localhost:5173
```

Per la valutazione con l'AI copia `.dev.vars.example` in `.dev.vars` e mettici la tua chiave [OpenRouter](https://openrouter.ai/keys).

## 🎨 Personalizzarlo

Nome, link al codice, autore, invito finale, fornitore preimpostato, titolare della privacy e testi dei moduli di contatto stanno tutti in un file: `src/config.ts`.
Le voci di "Cosa vuoi finanziare" sono in `src/lib/filtri.ts`: ognuna è una regola sui campi del catalogo, facile da aggiungere o cambiare.

## 🛠️ Come è fatto

<details>
<summary><b>Struttura del codice e API</b> (per chi vuole metterci le mani)</summary>

<br>

```
public/catalogo.json     i bandi aperti al momento del deploy (circa 330 KB compressi)
src/                     l'app React: filtri, mappa, lista, scheda
src/lib/filtri.ts        le regole dei filtri e dell'ordinamento
src/lib/piva.ts          controllo della partita IVA e sede dal registro VIES
src/data/mappa.json      l'Italia a puntini (generata una volta da scripts/mappa.mjs)
worker/                  il Cloudflare Worker: app, API e aggiornamento notturno del catalogo
worker/catalogo.ts       legge a flusso i 28 MB di Incentivi Italia e salva i bandi aperti in KV
scripts/catalogo.mjs     lo stesso aggiornamento dal tuo computer, per il catalogo incluso nel deploy
```

Le API del Worker:

| Endpoint | Cosa fa |
|---|---|
| `GET /api/catalogo` | il catalogo più recente tra quello in KV e quello incluso nel deploy |
| `GET /api/impresa?piva=` | ragione sociale e sede dal registro VIES |
| `GET /api/cerca-impresa?q=` | cerca un'azienda per nome o partita IVA (ricerca web + verifica VIES) |
| `POST /api/valuta` | il giudizio dell'AI sui primi 20 bandi |
| `POST /api/contatto` | una richiesta di aiuto su un bando o un'iscrizione agli avvisi, solo con il consenso |

Il filtro è in due passi.
Prima le regole sui campi del catalogo (regione, dimensione, settore, spese ammesse), istantanee e gratis.
Poi, solo se lo chiedi, un modello linguistico legge il testo dei primi 20 bandi.

</details>

<details>
<summary><b>Aggiornamento del catalogo</b></summary>

<br>

Ogni giorno alle 5:15 UTC il cron del Worker scarica il catalogo di Incentivi Italia e lo salva nel KV `CATALOGO`, che wrangler crea da solo al primo deploy.
Se il download fallisce resta il catalogo del giorno prima, e se il KV è vuoto l'app usa quello incluso nel deploy.

Il portale di Incentivi Italia non risponde ai server di GitHub Actions (negli Stati Uniti), per questo l'aggiornamento gira su Cloudflare.
Leggere 28 MB a flusso chiede qualche secondo di CPU: sul piano gratuito di Workers il cron può fermarsi per il limite di CPU.
In quel caso aggiorna il catalogo dal tuo computer e ripubblica:

```bash
npm run catalogo && npm run deploy
```

</details>

## ⚠️ Limiti da sapere

- I dati sono quelli del catalogo pubblico, che a volte è in ritardo o incompleto: un bando chiuso può risultare ancora aperto per qualche giorno, e alcuni bandi delle Camere di Commercio mancano.
- I bandi "a sportello" senza data di chiusura aperti prima del 2025 vengono esclusi, perché quasi sempre i fondi sono finiti.
- La ricerca del fornitore per nome passa dal web: i risultati con la spunta hanno la partita IVA verificata su VIES, gli altri no.
- L'AI legge solo la scheda del catalogo, non il PDF del bando. Il suo giudizio è un primo filtro, non un parere: requisiti e scadenze vanno sempre controllati sul bando ufficiale.

## 🙌 Contribuire

Hai trovato un bando che manca, un filtro che sbaglia o un'idea per migliorarlo?
Apri una [issue](https://github.com/Martes-AI/bandes/issues) o una pull request: ogni aiuto è benvenuto.
E se Bandes ti è utile, lascia una ⭐ al progetto: ci aiuta a farlo conoscere.

## 📜 Crediti e licenze

- Codice: licenza [MIT](LICENSE), © Martes AI.
- Dati dei bandi: [Incentivi Italia](https://www.incentivitalia.gov.it), licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Registro delle partite IVA: [VIES](https://ec.europa.eu/taxation_customs/vies/) della Commissione europea.
- Confini delle regioni: [openpolis/geojson-italy](https://github.com/openpolis/geojson-italy) su dati ISTAT, licenza CC BY 4.0.
- Interfaccia disegnata con il metodo [unslop](https://github.com/heydamir/unslop) di Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licenza CC BY 4.0.

---

<p align="center">
  Fatto con cura in Italia da <a href="https://martes-ai.com"><b>Martes AI</b></a><br>
  <sub>Vuoi usare un bando per un progetto di AI o per formare il tuo team? <a href="https://martes-ai.com">Parliamone</a>.</sub>
</p>
