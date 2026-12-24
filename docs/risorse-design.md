# Risorse per lo stile (ricerca del 24/12/2026)

Obiettivo: evitare che il sito sembri uguale a tanti altri, o fatto dall'AI.
Stelle, versioni e licenze sono quelle viste su GitHub e npm in quella data.

| Risorsa | Repo | Licenza | Cos'è | Per MuscleTap |
| --- | --- | --- | --- | --- |
| Unslop | [heydamir/unslop](https://github.com/heydamir/unslop) (33,5k stelle) | CC BY 4.0 (citare l'autore) | Skill per Claude Code: trova i segni di grafica "da AI" e li corregge | Si usa come lista di controllo, non è una libreria |
| Kokonut UI | [kokonut-labs/kokonutui](https://github.com/kokonut-labs/kokonutui) (2,5k) | MIT | Oltre 200 componenti React da copiare | Richiede Tailwind, che qui non c'è: si adatta il singolo componente |
| Motion | [motiondivision/motion](https://github.com/motiondivision/motion) (37k) | MIT | Animazioni per React (ex Framer Motion), `motion` 15.0.3 | Transizioni dei componenti, pannelli da trascinare, molle |
| Anime.js | [juliangarnier/anime](https://github.com/juliangarnier/anime) (76k) | MIT | Motore di animazione JS, `animejs` 5.1.0 | Animazioni SVG: sagoma, zoom sul muscolo |

"Unslop" è un nome usato da più progetti. Quello sopra è il più seguito per la
grafica. Alternativa: [felipebasurto/unslop-ui](https://github.com/felipebasurto/unslop-ui)
(MIT), più centrata su testi e decorazioni inutili. `theclaymethod/unslop`
riguarda la scrittura; `mshumer/unslop` crea regole anti-ripetizione per un campo a scelta.

## Cosa evitare (da Unslop)

- Sfumature blu-viola, testo sfumato, aloni colorati, vetro sfocato.
- Emoji usate come icone, saluti con la manina, punti esclamativi.
- Etichette piccole in maiuscolo spaziato, tutto a pillola, tutto dentro schede uguali.
- Font di sistema scelto da nessuno, titoli in grassetto 800.
- Animazioni continue o che rimbalzano senza motivo.

## Cosa fare

- Un'idea che appartiene solo a questo prodotto: qui la sala pesi e la sagoma.
- Un solo elemento forte per schermata, tutto il resto tranquillo.
- Spazi su griglia di 4px, un colore d'accento, due famiglie di caratteri al massimo.
- Rispettare `prefers-reduced-motion`.

## Componenti di Kokonut UI adatti a noi

- `wheel-picker`: rotella per peso e ripetizioni nel calcolo del carico.
- `detent-dial`: manopola a scatti. `smooth-tab`: schede da strisciare.
- `scroll-index`: indice laterale per elenchi lunghi.

## Attenzione

- Motion e Anime.js fanno cose simili: usarli entrambi pesa di più. Regola: Motion per i
  componenti React, Anime.js solo per l'SVG.
- I font vanno salvati nel repo, non presi da Google Fonts, o l'app offline li perde.
- Copiando codice MIT o CC BY, aggiungere la fonte in `CREDITI.md`.
