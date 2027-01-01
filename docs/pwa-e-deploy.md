# PWA e pubblicazione

## PWA

- `vite.config.js`: `VitePWA({ registerType: 'autoUpdate', injectRegister: false, manifest })`.
  `workbox: { skipWaiting: true, clientsClaim: true }` è indispensabile: con
  `injectRegister: false` il plugin non le aggiunge e la nuova versione resterebbe in attesa.
  `base: './'` per funzionare sotto `/MuscleTap/` su Pages e in locale.
- Registrazione in `src/main.jsx` con `registerSW({ immediate: true })`: l'app
  installata si aggiorna e ricarica da sola. Controlla aggiornamenti all'apertura,
  quando torna visibile (`visibilitychange`) e ogni ora.
- Icone in `public/` (svg, 192, 512, maskable 512, apple-touch-icon).
- Orientamento `portrait`, `display: standalone`.

## Deploy — `.github/workflows/pages.yml`

Su ogni push a `main` (o a mano, `workflow_dispatch`):
`npm ci` → `npm test` → `npm run build` → upload `dist/` → `deploy-pages`.
Se i test falliscono il sito non viene aggiornato. Node 22.

URL: https://valeriojay.github.io/MuscleTap/ (Settings → Pages → Source: GitHub Actions).
Dominio personalizzato: non ancora scelto.

## Flusso di lavoro con l'utente

Branch di lavoro → PR → merge diretto su `main` (l'utente non vuole aspettare
la review) → controllare che il workflow Pages sia verde.

Per verificare che online ci sia l'ultima versione: `npm run build` su `main` e confronto
del contenuto di `dist/assets/index-*.js` con quello del sito. Il nome del file può
cambiare da una macchina all'altra anche a contenuto identico.
