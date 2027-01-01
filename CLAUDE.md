# MuscleTap — guida rapida per Claude

PWA (React 19 + Vite 8, `vite-plugin-pwa`) per scegliere un muscolo (lista con
sinonimi o sagoma SVG fronte/retro) e vedere esercizi di riscaldamento,
stretching dinamico, allenamento (forza/resistenza con % 1RM) e stretching
statico. **Niente backend, niente AI**: tutti i dati sono file JS in `src/data/`,
lo stato utente è in `localStorage`.

- Live: https://valeriojay.github.io/MuscleTap/ (GitHub Pages via Actions)
- Numeri attuali: 72 muscoli (18 gruppi + 54 sotto-muscoli), 970 esercizi
  (131 scritti a mano + 235 da free-exercise-db + 604 da MoveKit), 7 temi, lingue IT/EN.
- Codice, nomi di variabili e commenti sono **in italiano**. Mantieni lo stile.

## Comandi

```bash
npm ci
npm run dev      # sviluppo
npm test         # vitest (dati, ricerca, 1RM, rotte, sagoma, traduzioni)
npm run lint     # oxlint
npm run build    # build in dist/
```

## Regole di lavoro

- **Il repository è pubblico**: mai committare dati sensibili (email, nomi o
  dati personali, token, chiavi, password, link privati, id di sessione).
- L'utente scrive in italiano, spesso dal telefono: risposte brevi.
- Vuole **merge diretto su `main`** e deploy, senza aspettare la review.
  Ogni push su `main` pubblica (workflow `.github/workflows/pages.yml`,
  che lancia anche `npm test`: se i test falliscono non pubblica).
- Ogni testo visibile passa da `t('chiave')` e va aggiunto in IT **e** EN
  (`src/i18n/testi.js`); un test lo verifica.
- Ogni muscolo deve avere almeno un esercizio per ognuno dei 4 tipi
  (anche ereditato dal gruppo), la scheda anatomica IT/EN e una zona
  evidenziabile sulla sagoma: lo verificano i test.
- `src/data/esercizi-importati.js`, `esercizi-movekit.js`, `passi-movekit.js` e `mappa-corpo.json` sono
  **generati** dagli script in `scripts/`: non modificarli a mano.
- Zoom bloccato apposta (`index.html` + `src/main.jsx`); gli input hanno
  font 16px per non far zoomare iOS.
- Fonti e licenze dei dati: `CREDITI.md`. Le foto di free-exercise-db non si usano.
- Video e immagini MoveKit **mai nel repository** (licenza): vedi `docs/video-3d.md`.

## Mappa dei documenti

| File | Cosa trovi |
| --- | --- |
| [docs/architettura.md](docs/architettura.md) | struttura file, flusso dell'app, rotte hash, componenti |
| [docs/dati.md](docs/dati.md) | schema di muscoli, esercizi, anatomia, prescrizioni; ricerca per sinonimi; 1RM Epley |
| [docs/sagoma.md](docs/sagoma.md) | sagoma SVG fronte/retro, pannelli, evidenziazione |
| [docs/video-3d.md](docs/video-3d.md) | video 3D MoveKit: come si attivano, licenza |
| [docs/i18n.md](docs/i18n.md) | italiano/inglese: testi dell'interfaccia e contenuti |
| [docs/impostazioni-e-temi.md](docs/impostazioni-e-temi.md) | impostazioni, temi, chiavi localStorage, preferiti |
| [docs/pwa-e-deploy.md](docs/pwa-e-deploy.md) | PWA, aggiornamento automatico, GitHub Pages |
| [docs/risorse-design.md](docs/risorse-design.md) | ricerca su Unslop, Kokonut UI, Motion, Anime.js: licenze e regole di stile |
| [docs/ricette.md](docs/ricette.md) | come aggiungere muscolo, esercizio, tema, testo, lingua |
| [docs/da-fare.md](docs/da-fare.md) | cose da fare rimandate (video 3D di tutti gli esercizi): non iniziarle senza richiesta |

Tieni questi documenti aggiornati quando cambi il codice che descrivono.
