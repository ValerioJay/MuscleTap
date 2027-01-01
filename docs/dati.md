# Dati

Tutto in `src/data/`, in italiano. L'inglese è in `src/i18n/en/` (vedi [i18n.md](i18n.md)).

## Muscoli — `muscoli.js`

```js
{
  id: 'tricipite',            // slug, usato in URL, esercizi, sagoma, traduzioni
  nome: 'Tricipite',
  zona: 'retro',              // 'fronte' | 'retro': vista in cui si vede meglio
  idZonaSagoma: 'zona-tricipite', // legacy, oggi non usato dal codice
  gruppoPadre: null,          // null = gruppo principale; altrimenti id del gruppo
  descrizione: '…',
  sinonimi: ['dietro braccio', …], // parole comuni per la ricerca
}
```

- 18 gruppi (`gruppoPadre: null`) + 54 sotto-muscoli (capi, fasci, muscoli specifici).
- Helper esportati: `perId`, `gruppi`, `sottoMuscoli(id)`, `gruppoDi(m)`.

## Esercizi — `esercizi.js` + `esercizi-importati.js`

```js
{
  id: 'push-down-cavo',
  nome: 'Push down al cavo',
  tipo: 'allenamento', // 'riscaldamento' | 'stretching-dinamico' | 'allenamento' | 'stretching-statico'
  muscoli: ['tricipite', 'tricipite-capo-laterale'], // il primo è il principale
  attrezzatura: 'cavo alto', // testo libero; il primo attrezzo decide la categoria
  istruzioni: '…',
  // solo importati:
  livello: 'principiante' | 'intermedio' | 'esperto',
  fonte: 'fedb' | 'movekit',
  en: { nome, attrezzatura, istruzioni }, // testo originale inglese
}
```

- `esercizi = [...eserciziBase, ...importati, ...movekit]` (131 a mano + 235 da free-exercise-db + 604 da MoveKit).
- Gli id importati iniziano con `fedb-` o `mk-`.
- `eserciziSpecifici(idMuscolo, tipo)`: esercizi del muscolo (per un gruppo anche dei sotto-muscoli), ordinati mettendo prima quelli in cui il muscolo compare più in alto in `muscoli`.
- `eserciziPer(idMuscolo, tipo)`: come sopra, ma un sotto-muscolo senza esercizi eredita quelli del gruppo.
- `categoriaAttrezzo(e)` → `corpo | manubri | bilanciere | macchine` (regex sul primo attrezzo); `ATTREZZATURE` include anche `tutti`.
- `ordinaPerLivello(elenco, livello)`: per `principiante` mette prima gli esercizi semplici (senza livello = base).

### Esercizi importati

`scripts/importa-esercizi.mjs` legge il JSON di free-exercise-db (commit fissato
nello script) e `scripts/fedb/traduzioni.txt`
(`idOrigine | nome | istruzioni | sotto-muscoli extra | tipo R/D/S/A`) e rigenera
`esercizi-importati.js`. Per aggiungerne uno: nuova riga in `traduzioni.txt`, poi
rilancia lo script (istruzioni in testa allo script).

### Esercizi MoveKit

`scripts/importa-movekit.mjs` legge il dataset (commit nello script) e genera
`esercizi-movekit.js` (testi brevi, sempre caricato) e `passi-movekit.js`
(passo per passo IT/EN, caricato solo aprendo "Passo per passo").
In `scripts/movekit/`:

- `muscoli.mjs`: regole sullo slug per passare dai 16 muscoli MoveKit ai nostri 72.
- `doppioni.txt`: `slug = id nostro`, esercizi che avevamo già (danno il video al nostro).
- `esclusi.txt`: test di valutazione, sedute di nuoto/corsa/bici, doppioni interni.

## Attrezzi — `attrezzi.js`

`attrezzi`: 26 attrezzi `{ id, prova, nome, sinonimi, en }`. `prova` è la regex applicata ad
`attrezzatura`: un esercizio sta in **tutti** gli attrezzi che usa (diverso da `categoriaAttrezzo`,
che guarda solo il primo). `PRECISA` corregge, solo per il raggruppamento, gli esercizi
con attrezzatura imprecisa alla fonte (es. trazioni segnate "corpo libero"). Un test verifica
che ogni esercizio sia raggiungibile da almeno un attrezzo.

## Anatomia — `anatomia.js`

`anatomia[id] = { origine, inserzione, azione }` per ogni muscolo. Fonte
OpenStax A&P 2e (CC BY 4.0), `FONTE_ANATOMIA` per il link. Inglese in
`src/i18n/en/anatomia.js`.

## Tipi e prescrizioni — `prescrizioni.js`

- `tipi`: i 4 tipi nell'ordine della seduta (riscaldamento → dinamico → allenamento → statico). I testi mostrati vengono da `testi.js` (`tipo.<id>`, `.descrizione`, `.dose`), non dai campi `nome` qui.
- `prescrizioni.forza`: 3-5 serie × 1-6 rip, 80-90% 1RM, recupero 2-5 min.
- `prescrizioni.resistenza`: 2-3 serie × 12-20+ rip, 50-65% 1RM, recupero 30-90 s.
- Obiettivo predefinito: `resistenza` per principianti, `forza` per esperti.

## Ricerca — `src/lib/ricerca.js`

`cercaMuscoli(query, muscoli)` normalizza (minuscolo, niente accenti/punteggiatura),
toglie parole vuote ("il", "del", "muscolo"…) e assegna un punteggio su nome e
sinonimi: uguale 100, inizia con 80, contiene 60, tutte le parole come prefissi 40,
+5 se è il nome. Restituisce `{ muscolo, corrispondenza }` (il sinonimo trovato).
`ListaMuscoli` passa i sinonimi della lingua corrente (`sinonimiMuscolo`).

`cercaEsercizi(query, voci)` cerca nei nomi IT ed EN (`nomiEsercizio`), tollera singolare/plurale
e l'ordine delle parole. Muscolo principale e attrezzo restringono ("curl bicipite") ma da soli
non danno esercizi. Le voci (`voceEsercizio`) si preparano alla prima ricerca, una volta per lingua.

## Massimale — `src/lib/massimale.js`

- Epley: `1RM = peso × (1 + rip/30)`; con 1 rip = peso; input non valido → `null`.
- `RIP_MAX_AFFIDABILI = 12` (oltre, la stima è meno affidabile: avviso in UI).
- Carico: `caricoPeso(1RM, [min%, max%], unita)`; kg arrotondati a 0,5, lb all'unità.
- `converti(v, 'kg'|'lb', …)`, `formattaPeso`/`formattaIntervallo` (virgola in IT, punto in EN).
