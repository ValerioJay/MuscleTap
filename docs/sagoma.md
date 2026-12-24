# Sagoma del corpo

Fonte: Open-Muscle-Map (MIT, © 2026 PerspicaciousGuy), convertita da
`scripts/importa-sagoma.mjs` in `src/data/mappa-corpo.json` (generato, non toccare a mano).

## Formato di `mappa-corpo.json`

```js
{
  viewBox: { fronte: '0 0 627 1254', retro: '627 0 627 1254' },
  sagome: { fronte: { t, paths }, retro: { t, paths } }, // contorno del corpo
  pannelli: [ // 112 pannelli
    { id: 'front-right-sternocleidomastoid-01', v: 'fronte', m: 'sternocleidomastoideo',
      t: 'translate(…) scale(…)', paths: [[d, transform], …] },
  ],
}
```

- `m` = id del muscolo nel DB, `null` per tendini/articolazioni (solo decorativi, non toccabili).
- La corrispondenza muscoli Open-Muscle-Map → id DB è l'oggetto `MAPPA` nello script.

## `src/data/sagoma.js`

- `pannelliPer(vista)`, `viewBox`, `sagome`, `VISTE`.
- `idsEvidenziati(muscolo)`: il muscolo + i suoi sotto-muscoli; se nessuno è disegnato (es. romboidi, sotto il trapezio) risale al gruppo padre.
- `vistaMigliore(muscolo)`: vista con più pannelli accesi (a parità, `muscolo.zona`).
- `gruppiPerVista(vista)`: gruppi con quella `zona` (chip sotto la sagoma).

## `src/components/Sagoma.jsx`

- `Sagoma`: tasti Davanti/Dietro (o dito di lato), tocco su un pannello → muscolo scelto e acceso → pulsante col nome e il numero di esercizi → `#/muscolo/<id>`. Pannelli accessibili da tastiera.
- `SagomaMini`: piccola sagoma statica con il muscolo acceso (preferiti e recenti in home).
- `SagomaZoom`: parte intera e sposta il `viewBox` sui pannelli accesi (scheda, intro); se il muscolo è sui due lati ne inquadra uno.
- Classi CSS: `.silhouette`, `.pannello`, `.toccabile`, `.acceso`, `.neutro` (in `App.css`).

## Test (`sagoma.test.js`)

Ogni pannello toccabile punta a un muscolo esistente; ogni muscolo del DB si
può evidenziare (direttamente o tramite il gruppo). Se aggiungi un muscolo non
disegnato, deve avere un `gruppoPadre` disegnato.
