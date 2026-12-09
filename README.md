# MuscleBignami

App web (PWA, React + Vite) per scegliere un muscolo e trovare esercizi di
stretching o di allenamento (forza/resistenza). Niente AI: tutto da un
database locale.

## Avvio

```bash
npm install
npm run dev     # sviluppo
npm test        # test della ricerca
npm run build   # build PWA in dist/
```

## Struttura

- `src/data/muscoli.js` – 18 gruppi (uno per zona della sagoma) e i loro sotto-muscoli (`gruppoPadre`), con descrizione e sinonimi
- `src/data/esercizi.js` – esercizi di stretching e allenamento
- `src/data/prescrizioni.js` – serie, ripetizioni, % 1RM e recupero per obiettivo
- `src/data/sagoma.js` – sagoma SVG fronte/retro: una zona (path) per muscolo
- `src/components/Sagoma.jsx` – sagoma cliccabile; zone non nel DB disattivate
- `src/lib/rotta.js` – navigazione con l’hash dell’URL (funziona il tasto indietro)
- `src/lib/archivio.js` – preferiti e muscoli recenti salvati sul telefono
- `src/lib/ricerca.js` – ricerca per nome e sinonimi
- `src/lib/massimale.js` – stima del massimale (Epley) e carico in kg
