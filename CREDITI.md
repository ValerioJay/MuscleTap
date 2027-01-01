# Crediti e licenze dei dati

MuscleTap usa solo risorse aperte, senza backend e senza AI.

## Esercizi — free-exercise-db
- Fonte: https://github.com/yuhonas/free-exercise-db (commit f31a53d), licenza **The Unlicense** (pubblico dominio).
- 235 esercizi scelti e tradotti in italiano (nomi e istruzioni riscritte in breve) in `scripts/fedb/traduzioni.txt`, generati in `src/data/esercizi-importati.js` da `scripts/importa-esercizi.mjs`.
- Le **foto** del dataset **non** sono usate: non hanno una licenza chiara.

## Esercizi — MoveKit
- Exercise data © MoveKit (https://movekit.com), licenza **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/).
- Fonte: https://github.com/hasaneyldrm/exercises-dataset (commit c461d62, cartella `data/`).
- Modifiche: scelti 604 esercizi su 849, assegnati ai muscoli e ai tipi dell'app, attrezzi rinominati, alcuni nomi cambiati.
- **Video e immagini** MoveKit non sono coperti da questa licenza e non sono nel repository.

## Video creati da noi (`public/video/`)
- Corpo: modello base, scheletro e forme di **MakeHuman** (https://github.com/makehumancommunity/makehuman, commit a8bc2d5), licenza **CC0**.
- Posa, movimento, attrezzi e colori dei muscoli sono originali (`scripts/video/`); render con Blender.

## Sagoma del corpo — Open-Muscle-Map
- Fonte: https://github.com/PerspicaciousGuy/Open-Muscle-Map (commit df85e6c), licenza MIT.
- Pannelli SVG della mappa maschile convertiti in `src/data/mappa-corpo.json` da `scripts/importa-sagoma.mjs`, collegati ai muscoli del DB.

```
MIT License

Copyright (c) 2026 PerspicaciousGuy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Anatomia — OpenStax
- Origine, inserzione e azione di ogni muscolo (`src/data/anatomia.js`) sono riassunte e tradotte da
  *OpenStax, Anatomy and Physiology 2e*, cap. 11, Betts e altri, 2022,
  https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction — licenza **CC BY 4.0**
  (https://creativecommons.org/licenses/by/4.0/). Modifiche: testo riassunto e tradotto in italiano.
