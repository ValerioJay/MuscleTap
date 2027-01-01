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
src/lib/                 logica senza UI (rotte, ricerca, 1RM, impostazioni, archivio)
src/i18n/                testi interfaccia IT/EN e contenuti in inglese
scripts/                 import da fonti open (esercizi, sagoma)
public/                  icone PWA; public/video/ = video creati da noi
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
| `#/` (o sconosciuto) | `corpo` — home: saluto, preferiti, recenti, `Sagoma` |
| `#/cerca` | `ListaMuscoli` — ricerca di muscoli e attrezzi (nome/sinonimi) ed esercizi (nome) |
| `#/esercizio/<id>` | `SchedaEsercizio` — un solo esercizio, aperto dalla ricerca |
| `#/attrezzi` | `Attrezzi` — griglia di attrezzi disegnati da cui partire |
| `#/attrezzo/<id>[/<gruppo>]` | `SchedaAttrezzo` — tutti gli esercizi dell'attrezzo, filtrabili per gruppo muscolare |
| `#/preferiti` | `Preferiti` — muscoli ed esercizi salvati |
| `#/impostazioni` | `Impostazioni` |
| `#/muscolo/<id>[/<tipo>]` | `SchedaMuscolo`; `tipo` è uno dei 4 tipi di `prescrizioni.js` |

- `vai(percorso, { sostituisci })`: `sostituisci` usa `replaceState` (usato quando si cambia tipo, per non riempire la cronologia).
- `indietro()`: `history.back()` se abbiamo aperto pagine noi, altrimenti torna in home.
- `<main key=…>` cambia a ogni pagina: lo stato locale dei componenti si azzera.

## Componenti (`src/components/`)

| File | Ruolo |
| --- | --- |
| `Introduzione.jsx` | primo avvio: lingua, livello (principiante/esperto); salva `introVista` |
| `Sagoma.jsx` | sagoma cliccabile (`default`) e `SagomaMini` (anteprima statica con muscolo acceso) |
| `ListaMuscoli.jsx` | campo di ricerca + elenco gruppi/sotto-muscoli + esercizi trovati (20 alla volta) |
| `SchedaEsercizio.jsx` | pagina di un esercizio, con obiettivo e dose |
| `Attrezzi.jsx`, `SchedaAttrezzo.jsx` | scelta dell'attrezzo e pagina con i suoi esercizi |
| `DisegnoAttrezzo.jsx` | disegni SVG originali degli attrezzi, colorati dal tema |
| `VoceEsercizio.jsx` | riga che apre la pagina di un esercizio (ricerca e attrezzi) |
| `Obiettivo.jsx` | scelta forza/resistenza con serie, rip, carico, recupero; `useObiettivo()` ricorda la scelta |
| `SchedaMuscolo.jsx` | scheda muscolo: descrizione, anatomia, sotto-muscoli, scelta tipo, obiettivo forza/resistenza, filtro attrezzatura, lista esercizi |
| `Esercizio.jsx` | card esercizio: negli elenchi solo nome, attrezzo e stella; al tocco si apre (video, istruzioni, livello, muscoli, `CalcoloCarico` se allenamento). Con `fissa` è sempre aperta |
| `Passi.jsx` | istruzioni passo per passo degli esercizi MoveKit (caricate al tocco) |
| `Video3D.jsx` | video nella scheda (nostro o MoveKit) o collegamento a MoveKit (vedi [video-3d.md](video-3d.md)) |
| `CalcoloCarico.jsx` | peso + ripetizioni → 1RM (Epley) → intervallo di carico; salva in `musclebignami:massimali` |
| `Preferiti.jsx` | elenco muscoli ed esercizi preferiti |
| `Impostazioni.jsx` | lingua, unità kg/lb, livello, tema, rivedi introduzione |
| `Icone.jsx` | icone SVG inline |

Stato globale: niente librerie. `lib/impostazioni.js` e `lib/archivio.js` sono
piccoli store con `useSyncExternalStore`. Alcuni componenti tengono scelte in
variabili di modulo (es. `vistaSalvata` in `Sagoma.jsx`, `obiettivoSalvato` in
`Obiettivo.jsx`) per ricordarle tornando indietro.

## Test

`vitest` (`npm test`): `src/data/dati.test.js`, `src/data/sagoma.test.js`,
`src/i18n/i18n.test.js`, `src/lib/*.test.js`. Controllano integrità del DB,
copertura dei tipi, sagoma, traduzioni complete, ricerca, Epley e rotte.
