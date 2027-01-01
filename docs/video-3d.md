# Video 3D (MoveKit)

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
