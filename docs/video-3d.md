# Video 3D

## Video creati da noi

- Elenco: `videoOriginali` in `src/lib/video.js`; file in `public/video/<id>.mp4` e `<id>.webp`.
  Si vedono dentro l'app (al tocco) al posto del collegamento a MoveKit.
- Per ora c'è solo `panca-piana` (prova). Si rigenera con `scripts/video/` (vedi il README lì):
  modello del corpo MakeHuman (CC0), posa, attrezzi, luci e camera scritti da noi, render con Blender.
- Rosso = muscolo principale, arancione = muscoli che aiutano.
- Il video si scarica solo al tocco e non entra nella cache offline della PWA.

## Video MoveKit

- Ogni esercizio con un equivalente MoveKit ha uno slug: `slugVideo(e)` in `src/data/esercizi.js`
  (esercizi `mk-…` = lo slug stesso; esercizi nostri = `gemelli` in `esercizi-movekit.js`).
- `videoDi(e)` (`src/lib/video.js`) restituisce `{ pagina, clip?, poster? }`.
  - Senza video nostri: `Video3D.jsx` mostra un collegamento alla pagina ufficiale su movekit.com.
  - Con video nostri: anteprima e, al tocco, il video nella scheda.
- Si attivano al build con `VITE_VIDEO_BASE` (cartella o CDN con `<slug>.mp4` e `<slug>.webp`)
  e `VITE_VIDEO_SLUGS` (slug separati da virgola, oppure `tutti`).

Il workflow di pubblicazione non imposta queste variabili: sul sito c'è solo il collegamento.

## Licenza: cosa non fare

- **Mai** mettere nel repository i file di MoveKit: è pubblico, e la licenza vieta di
  rendere scaricabili i file originali.
- Le anteprime gratuite con filigrana (`previews.movekit.com` e la cartella `videos/`
  dei dataset) valgono solo per prove private: mai sul sito pubblicato.
- Per il sito servono i video a pagamento (una tantum), ospitati fuori dal repository.
  Termini: https://movekit.com/license
