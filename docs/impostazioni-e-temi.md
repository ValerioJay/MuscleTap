# Impostazioni, temi e dati salvati

## Impostazioni — `src/lib/impostazioni.js`

Store con `useSyncExternalStore`. Valori e predefiniti:

| Chiave | Valori | Predefinito |
| --- | --- | --- |
| `tema` | `TEMI`: auto, chiaro, scuro, oceano, foresta, tramonto, notte | `auto` |
| `lingua` | `LINGUE`: it, en | `it` |
| `unita` | `UNITA`: kg, lb | `kg` |
| `livello` | `LIVELLI`: principiante, esperto | `principiante` |
| `attrezzo` | `ATTREZZATURE` di `esercizi.js` | `tutti` |
| `introVista` | boolean | `false` |

- `imposta(chiave, valore)` o `imposta({ … })`: salva, chiama `applica()`, avvisa gli ascoltatori.
- `impostazioni()`: lettura fuori da React (usata da `t()`).
- `applica()`: `data-tema` e `lang` su `<html>`, e aggiorna i `<meta name="theme-color">` con `--bg` del tema.

## Temi — `src/index.css`

Ogni tema è un blocco `:root[data-tema="<id>"] { --bg: …; … }` di variabili CSS.
`--campo` è il colore pieno dietro la sagoma, `--acceso` il muscolo scelto, `--azione` i pulsanti.
`auto` segue `prefers-color-scheme`. `notte` = nero OLED. L'anteprima nei
riquadri delle impostazioni è in `App.css` (`[data-anteprima='<id>'] { --a1; --a2; --a3 }`).
Il nome mostrato è `tema.<id>` in `testi.js`.

## localStorage

| Chiave | Contenuto | Dove |
| --- | --- | --- |
| `musclebignami:impostazioni` | oggetto impostazioni | `lib/impostazioni.js` |
| `musclebignami:archivio` | `{ muscoli: [id], esercizi: [id], recenti: [id] }` (preferiti + ultimi 6 visti) | `lib/archivio.js` |
| `musclebignami:massimali` | `{ [idEsercizio]: { peso, rip, unita } }` ultimi valori del calcolo carico (convertiti se cambia unità) | `components/CalcoloCarico.jsx` |

Il prefisso `musclebignami:` è il vecchio nome dell'app: non si vede e non va cambiato,
altrimenti chi usa già l'app perde preferiti e impostazioni.

Tutte le scritture sono in `try/catch`: senza storage l'app funziona solo per la sessione.
Se cambi la forma di un oggetto salvato, gestisci i vecchi valori (come fa `carica()` con i default).
