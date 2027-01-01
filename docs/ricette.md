# Ricette: come aggiungere cose

Dopo ogni modifica: `npm test` (i test segnalano quasi tutto quello che manca).

## Un muscolo

1. `src/data/muscoli.js`: nuovo oggetto (id slug, `nome`, `zona`, `gruppoPadre`, `descrizione`, `sinonimi`). I sotto-muscoli vanno dopo il loro gruppo.
2. `src/data/anatomia.js`: `id: a(origine, inserzione, azione)`.
3. `src/i18n/en/muscoli.js` e `src/i18n/en/anatomia.js`: riga inglese.
4. Esercizi: un sotto-muscolo deve avere almeno un esercizio di `allenamento` suo; per gli altri tipi eredita dal gruppo. Un nuovo gruppo deve avere almeno 3 esercizi di allenamento e uno per ogni tipo.
5. Sagoma: se il muscolo è disegnato in Open-Muscle-Map, aggiungi la corrispondenza in `MAPPA` di `scripts/importa-sagoma.mjs` e rigenera `mappa-corpo.json`; altrimenti deve avere un `gruppoPadre` disegnato.

## Un esercizio scritto a mano

1. `src/data/esercizi.js`, array `eserciziBase`, nella sezione del muscolo: `{ id, nome, tipo, muscoli, attrezzatura, istruzioni }`. Metti per primo il muscolo principale. Id unico.
2. `src/i18n/en/esercizi.js`: `id | name | equipment | instructions`.

## Un esercizio da free-exercise-db

Riga in `scripts/fedb/traduzioni.txt`, poi rilancia `scripts/importa-esercizi.mjs`
(comandi in testa allo script). Non modificare `esercizi-importati.js` a mano.

## Un attrezzo

Riga in `attrezzi` (`src/data/attrezzi.js`) e disegno con lo stesso id in
`src/components/DisegnoAttrezzo.jsx` (viewBox 80×60, classi `n`, `g`, `a` e `ln`, `lg`, `la`).

## Un testo dell'interfaccia

Chiave in `testi.it` **e** `testi.en` (`src/i18n/testi.js`), poi `t('chiave')`.

## Un tema

1. `TEMI` in `src/lib/impostazioni.js`.
2. Blocco `:root[data-tema="<id>"]` con le variabili in `src/index.css` (copia da uno esistente).
3. `[data-anteprima='<id>']` in `src/App.css`.
4. `tema.<id>` in IT ed EN in `testi.js`.

## Una lingua

`LINGUE` in `impostazioni.js`, `testi.<lingua>` + `NOMI_LINGUE`, file in
`src/i18n/<lingua>/` e adattare `src/i18n/index.js` (oggi conosce solo `en`)
e `formattaPeso` in `massimale.js` (virgola/punto).

## Una pagina

Aggiungi il nome in `analizza()` di `src/lib/rotta.js`, il ramo in `App.jsx`
e, se serve, una voce in `VOCI` (barra in basso) con `nav.<pagina>` in `testi.js`.
