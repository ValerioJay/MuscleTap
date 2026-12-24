# Architettura

## Struttura

```
index.html               meta viewport (zoom bloccato), theme-color, icone
vite.config.js           base './', plugin React e PWA (manifest)
src/main.jsx             applica tema/lingua, registra il service worker, blocca il pizzico
src/App.jsx              testata, pagina corrente, barra di navigazione in basso; home "Corpo"
src/nome-app.js          nome dell'app (testata, titolo pagina, manifest)
src/App.css, index.css   stile; index.css contiene variabili e temi
src/components/          schermate e pezzi di UI
src/data/                database locale (muscoli, esercizi, anatomia, prescrizioni, sagoma)
src/lib/                 logica senza UI (rotte, ricerca, 1RM, dischi, impostazioni, archivio) e movimento.js
src/font/                Sofia Sans (OFL), salvata nel repo per l'uso offline
src/i18n/                testi interfaccia IT/EN e contenuti in inglese
scripts/                 import da fonti open (esercizi, sagoma)
public/                  icone PWA
.github/workflows/pages.yml  test + build + deploy su GitHub Pages
```

## Flusso

1. `main.jsx` chiama `applica()` (tema e `lang` sulla radice), registra il SW, monta `<App/>`.
2. `App.jsx`: se `introVista` è falso mostra `Introduzione` (lingua + livello al primo avvio).
3. Altrimenti sceglie la pagina da `useRotta()`.

## Rotte (`src/lib/rotta.js`)

Navigazione con l'hash, così il tasto indietro del telefono funziona.

| Hash | Pagina |
| --- | --- |
| `#/` (o sconosciuto) | `corpo` — home: `Sagoma`, gruppi, preferiti, recenti |
| `#/cerca` | `ListaMuscoli` — ricerca per nome/sinonimi |
| `#/preferiti` | `Preferiti` — muscoli ed esercizi salvati |
| `#/impostazioni` | `Impostazioni` |
| `#/muscolo/<id>[/<tipo>]` | `SchedaMuscolo`; `tipo` è uno dei 4 tipi di `prescrizioni.js` (senza: riscaldamento) |

- `vai(percorso, { sostituisci })`: `sostituisci` usa `replaceState` (usato quando si cambia tipo, per non riempire la cronologia).
- `indietro()`: `history.back()` se abbiamo aperto pagine noi, altrimenti torna in home.
- `<main key=…>` cambia a ogni pagina: lo stato locale dei componenti si azzera.

## Componenti (`src/components/`)

| File | Ruolo |
| --- | --- |
| `Introduzione.jsx` | primo avvio: lingua, livello (principiante/esperto); salva `introVista` |
| `Sagoma.jsx` | sagoma cliccabile (`default`), `SagomaMini` (anteprima statica) e `SagomaZoom` (si avvicina al muscolo acceso) |
| `ListaMuscoli.jsx` | campo di ricerca + elenco gruppi/sotto-muscoli |
| `SchedaMuscolo.jsx` | scheda muscolo: descrizione, anatomia, sotto-muscoli, scelta tipo, obiettivo forza/resistenza, filtro attrezzatura, lista esercizi |
| `Esercizio.jsx` | card esercizio (istruzioni, attrezzo, livello, stella preferito, `CalcoloCarico` se allenamento) |
| `CalcoloCarico.jsx` | pulsante + foglio dal basso: peso e ripetizioni → 1RM (Epley) → intervallo di carico; salva in `musclebignami:massimali` |
| `Rotella.jsx` | rotella 3D per scegliere un numero, adattata da Kokonut UI (MIT) |
| `Bilanciere.jsx` | bilanciere disegnato con i dischi da mettere (`lib/dischi.js`), solo per esercizi col bilanciere |
| `Segmenti.jsx` | scelta tra poche voci affiancate |
| `Preferiti.jsx` | elenco muscoli ed esercizi preferiti |
| `Impostazioni.jsx` | lingua, unità kg/lb, livello, tema, rivedi introduzione |
| `Icone.jsx` | icone SVG inline |

Animazioni: Motion (`motion/react`) per i componenti, Anime.js solo per l'SVG
(`lib/movimento.js`). Entrambe rispettano `prefers-reduced-motion`.

Stato globale: niente librerie. `lib/impostazioni.js` e `lib/archivio.js` sono
piccoli store con `useSyncExternalStore`. Alcuni componenti tengono scelte in
variabili di modulo (es. `vistaSalvata` in `Sagoma.jsx`, `obiettivoSalvato` in
`SchedaMuscolo.jsx`) per ricordarle tornando indietro.

## Test

`vitest` (`npm test`): `src/data/dati.test.js`, `src/data/sagoma.test.js`,
`src/i18n/i18n.test.js`, `src/lib/*.test.js`. Controllano integrità del DB,
copertura dei tipi, sagoma, traduzioni complete, ricerca, Epley e rotte.
