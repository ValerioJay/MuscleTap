# MuscleTap

App web (PWA, React + Vite) per scegliere un muscolo e trovare esercizi di
stretching o di allenamento (forza/resistenza). Niente AI: tutto da un
database locale.

## Avvio

```bash
npm install
npm run dev     # sviluppo
npm test        # test di dati, ricerca, 1RM, rotte, sagoma e traduzioni
npm run build   # build PWA in dist/
```

## Pubblicazione

Ogni push su `main` pubblica l'app su GitHub Pages (`.github/workflows/pages.yml`).
Una volta sola: Settings → Pages → Source: **GitHub Actions**.

## Struttura

- `src/data/muscoli.js` – 18 gruppi e 54 sotto-muscoli (`gruppoPadre`), con descrizione e sinonimi
- `src/data/anatomia.js` – origine, inserzione e azione di ogni muscolo (OpenStax, CC BY 4.0)
- `src/data/esercizi.js` – esercizi scritti a mano + `esercizi-importati.js` (free-exercise-db, tradotti) + `esercizi-movekit.js` (MoveKit), 970 in tutto, filtro per attrezzatura
- `src/data/prescrizioni.js` – serie, ripetizioni, % 1RM e recupero per obiettivo
- `src/data/sagoma.js` + `mappa-corpo.json` – sagoma fronte/retro con 112 pannelli (Open-Muscle-Map, MIT)
- `src/components/Sagoma.jsx` – sagoma cliccabile: tocchi un muscolo, poi “Apri”
- `scripts/` – script per rigenerare esercizi importati e sagoma dalle fonti
- `src/lib/rotta.js` – navigazione con l’hash dell’URL (funziona il tasto indietro)
- `src/lib/archivio.js` – preferiti e muscoli recenti salvati sul telefono
- `src/lib/ricerca.js` – ricerca di muscoli (nome e sinonimi) ed esercizi (nome)
- `src/lib/massimale.js` – stima del massimale (Epley) e carico in kg
- `src/lib/impostazioni.js` – tema (7 temi) e lingua salvati sul telefono
- `src/i18n/` – testi dell’interfaccia (`testi.js`) e contenuti in inglese (`en/`)

Fonti e licenze dei dati: vedi [CREDITI.md](CREDITI.md).

Documentazione interna per chi sviluppa: [CLAUDE.md](CLAUDE.md) e la cartella [docs/](docs/).
