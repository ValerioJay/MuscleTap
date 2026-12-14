// Scheletro disegnato a mano in SVG, con articolazioni che si muovono.
// Tre viste: "lato" (di profilo, guarda a destra), "fronte" e "retro".
// Ogni segmento ruota attorno al suo perno; i figli seguono il padre.
// Nelle viste fronte/retro i segmenti con "lato: true" esistono doppi:
// "omero" (a sinistra nello schermo) e "omero.d" (specchiato a destra).

export const LARGHEZZA = 200
export const ALTEZZA = 430

// ---------- Forme ----------
// p: tracciato pieno · l: osso lungo · c: cerchio · e: ellisse
// s: osso sottile disegnato come linea (coste) · v: fila di vertebre
// d: dettaglio scuro (orbite, fori) · x: linea di dettaglio

const p = (d) => ({ k: 'p', d })
const l = (a, b, w) => ({ k: 'l', a, b, w })
const c = (x, y, r) => ({ k: 'c', x, y, r })
const e = (x, y, rx, ry, rot = 0) => ({ k: 'e', x, y, rx, ry, rot })
const s = (d, w) => ({ k: 's', d, w })
const v = (a, q, b, n, w, h) => ({ k: 'v', a, q, b, n, w, h })
const d = (dd) => ({ k: 'd', d: dd })
const x = (dd) => ({ k: 'x', d: dd })

// Tracciato di un osso lungo da a a b, largo w, con le estremità a due lobi.
export function ossoLungo([x1, y1], [x2, y2], w) {
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.hypot(dx, dy)
  const ux = dx / L
  const uy = dy / L
  const P = (t, o) => `${(x1 + ux * t - uy * o).toFixed(2)},${(y1 + uy * t + ux * o).toFixed(2)}`
  const f = w * 0.22 // metà fusto
  const n = w * 0.5 // metà estremità
  const k = Math.min(w * 1.1, L / 3)
  // estremità attorno a t0; dir = +1 all'inizio, -1 alla fine; sg = lato di partenza
  const capo = (t0, dir, sg) => {
    const T = (q) => t0 + dir * q
    return (
      `C${P(T(k * 0.5), sg * f)} ${P(T(k * 0.25), sg * n)} ${P(T(0), sg * n * 0.92)} ` +
      `C${P(T(-k * 0.38), sg * n * 0.9)} ${P(T(-k * 0.42), sg * n * 0.1)} ${P(T(-k * 0.16), 0)} ` +
      `C${P(T(-k * 0.42), -sg * n * 0.1)} ${P(T(-k * 0.38), -sg * n * 0.9)} ${P(T(0), -sg * n * 0.92)} ` +
      `C${P(T(k * 0.25), -sg * n)} ${P(T(k * 0.5), -sg * f)} ${P(T(k), -sg * f)} `
    )
  }
  return `M${P(k, f)} ${capo(0, 1, 1)}L${P(L - k, -f)} ${capo(L, -1, -1)}Z`
}

// Coste di profilo: dalla colonna (dietro) allo sterno (davanti).
const costeLato = Array.from({ length: 10 }, (_, i) => {
  const y = 108 + i * 8.2
  const xs = 91 - Math.sin((i / 9) * Math.PI) * 3
  const xe = i < 7 ? 117 + i * 0.6 : 112 - (i - 7) * 6
  const ye = i < 7 ? y + 16 + i * 1.4 : y + 14
  return s(`M${xs},${y} C${xs + 9},${y - 5} ${xe - 6},${ye - 13} ${xe},${ye}`, 3.4 - i * 0.12)
})

// Coste di fronte (metà sinistra dello schermo): arco dalla colonna allo sterno.
const costeFronte = Array.from({ length: 10 }, (_, i) => {
  const y = 106 + i * 7.6
  const ampio = 23 + Math.sin(((i + 2) / 11) * Math.PI) * 9
  const fine = i < 7 ? 99 : 99 - (i - 6) * 6
  return s(
    `M98,${y} C${100 - ampio * 0.7},${y - 7} ${100 - ampio - 6},${y + 2} ${100 - ampio},${y + 11} ` +
      `C${100 - ampio + 3},${y + 21} ${fine - 10},${y + 22} ${fine},${y + 17}`,
    3.2 - i * 0.1,
  )
})

// ---------- Vista di profilo ----------
const LATO = {
  segmenti: {
    bacino: { padre: null, perno: [100, 214] },
    tronco: { padre: 'bacino', perno: [94, 206] },
    testa: { padre: 'tronco', perno: [96, 96] },
    spalla: { padre: 'tronco', perno: [110, 104] },
    omero: { padre: 'spalla', perno: [100, 112] },
    avambraccio: { padre: 'omero', perno: [100, 180] },
    mano: { padre: 'avambraccio', perno: [102, 241] },
    femore: { padre: 'bacino', perno: [101, 218] },
    tibia: { padre: 'femore', perno: [103, 312] },
    piede: { padre: 'tibia', perno: [100, 396] },
  },
  // ordine di disegno: dal fondo al primo piano
  ossa: [
    { id: 'sacro', seg: 'bacino', forme: [p('M88,194 C82,204 82,220 88,232 L92,231 C89,219 89,206 93,197 Z')] },
    { id: 'colonna', seg: 'tronco', forme: [v([94, 100], [82, 150], [95, 200], 17, 8, 6.2)] },
    { id: 'scapola', seg: 'spalla', forme: [p('M94,106 L101,110 L94,162 L87,158 L86,118 Z'), x('M88,120 L99,112')] },
    { id: 'coste', seg: 'tronco', forme: costeLato },
    { id: 'sterno', seg: 'tronco', forme: [l([115, 108], [121, 162], 7)] },
    { id: 'bacino', seg: 'bacino', forme: [
      p('M86,194 C92,182 112,182 118,194 C121,202 116,210 111,216 L115,229 C116,236 107,238 103,233 L95,238 C88,239 85,232 89,225 C84,214 82,203 86,194 Z'),
      d('M101,211 m-5,0 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0'),
      d('M103,226 m-3,0 a3,2.4 0 1,0 6,0 a3,2.4 0 1,0 -6,0'),
    ] },
    { id: 'cervicali', seg: 'testa', forme: [v([98, 66], [93, 82], [96, 98], 6, 8, 5)] },
    { id: 'cranio', seg: 'testa', forme: [
      p('M74,50 C71,28 86,12 107,12 C127,12 140,26 138,44 C138,49 142,53 143,57 C144,60 141,62 139,63 L140,69 C140,73 136,74 133,74 L124,75 C119,75 114,72 110,69 L103,66 C96,68 88,70 82,66 C77,62 75,57 74,50 Z'),
      d('M126,45 m-7.5,0 a7.5,7 0 1,0 15,0 a7.5,7 0 1,0 -15,0'),
      d('M137,56 L142,58 L137,61 Z'),
      d('M96,56 m-2.6,0 a2.6,2.6 0 1,0 5.2,0 a2.6,2.6 0 1,0 -5.2,0'),
      x('M104,58 C112,56 120,57 126,58'),
      x('M100,26 C110,22 122,24 130,32'),
    ] },
    { id: 'mandibola', seg: 'testa', forme: [
      p('M97,57 C100,55 104,56 105,60 C106,67 109,73 115,75 L135,74 C139,74 140,78 138,82 C135,87 126,89 116,88 C107,87 100,81 98,72 Z'),
      x('M118,75 L136,75 M122,73 L122,77 M126,73 L126,77 M130,73 L130,77 M134,73 L134,77'),
    ] },
    { id: 'femore', seg: 'femore', forme: [l([99, 222], [103, 306], 13), c(101, 216, 6.5), c(94, 224, 5.5)] },
    { id: 'rotula', seg: 'femore', forme: [e(111, 306, 3.6, 6.2, -10)] },
    { id: 'perone', seg: 'tibia', forme: [l([96, 318], [96, 392], 5)] },
    { id: 'tibia', seg: 'tibia', forme: [l([104, 313], [101, 394], 11)] },
    { id: 'calcagno', seg: 'piede', forme: [e(92, 407, 9, 7, 10)] },
    { id: 'piede', seg: 'piede', forme: [
      p('M93,398 C100,394 108,396 114,401 L133,410 C138,412 138,417 133,417 L98,416 C94,414 92,404 93,398 Z'),
      x('M114,404 L118,416 M121,407 L124,416 M127,409 L129,416'),
    ] },
    { id: 'clavicola', seg: 'spalla', forme: [l([100, 104], [116, 106], 6)] },
    { id: 'omero', seg: 'omero', forme: [l([100, 116], [100, 180], 11), c(100, 112, 6.5)] },
    { id: 'ulna', seg: 'avambraccio', forme: [l([98, 181], [100, 240], 6.5), c(96, 180, 4)] },
    { id: 'radio', seg: 'avambraccio', forme: [l([104, 185], [105, 239], 6.5)] },
    { id: 'mano', seg: 'mano', forme: [
      p('M98,240 C102,237 108,238 109,242 L110,256 C110,259 100,260 99,256 Z'),
      s('M100,257 L100,276 M103,258 L104,278 M106,258 L107,277 M109,256 L110,272', 2.6),
      s('M109,248 L114,262', 2.6),
    ] },
  ],
}

// ---------- Viste di fronte e di dietro (metà sinistra; la destra è specchiata) ----------
const FRONTE = {
  segmenti: {
    bacino: { padre: null, perno: [100, 214] },
    tronco: { padre: 'bacino', perno: [100, 206] },
    testa: { padre: 'tronco', perno: [100, 96] },
    spalla: { padre: 'tronco', perno: [97, 104], lato: true },
    omero: { padre: 'spalla', perno: [74, 110], lato: true },
    avambraccio: { padre: 'omero', perno: [69, 180], lato: true },
    mano: { padre: 'avambraccio', perno: [64, 240], lato: true },
    femore: { padre: 'bacino', perno: [86, 219], lato: true },
    tibia: { padre: 'femore', perno: [85, 312], lato: true },
    piede: { padre: 'tibia', perno: [87, 396], lato: true },
  },
  ossa: [
    { id: 'colonna', seg: 'tronco', solo: 'fronte', forme: [v([100, 160], [100, 182], [100, 204], 5, 12, 7)] },
    { id: 'coste', seg: 'tronco', specchio: true, forme: costeFronte },
    { id: 'colonna', seg: 'tronco', solo: 'retro', forme: [v([100, 100], [100, 152], [100, 204], 17, 9, 6)] },
    { id: 'scapola', seg: 'spalla', solo: 'retro', forme: [p('M77,107 L96,113 C93,128 90,144 87,158 C82,150 78,130 77,107 Z'), x('M80,116 L95,121')] },
    { id: 'sterno', seg: 'tronco', solo: 'fronte', forme: [l([100, 106], [100, 160], 10)] },
    { id: 'sacro', seg: 'bacino', forme: [p('M93,198 L107,198 L104,224 C102,229 98,229 96,224 Z')] },
    { id: 'bacino', seg: 'bacino', specchio: true, forme: [
      p('M95,197 C88,188 78,186 72,190 C68,200 72,212 79,220 C80,226 82,232 88,236 L98,236 L99,228 C96,226 93,224 92,219 C93,210 96,204 95,197 Z'),
      d('M89,229 m-3.5,0 a3.5,4.5 0 1,0 7,0 a3.5,4.5 0 1,0 -7,0'),
    ] },
    { id: 'cervicali', seg: 'testa', forme: [v([100, 74], [100, 86], [100, 99], 5, 9, 5)] },
    { id: 'cranio', seg: 'testa', solo: 'fronte', forme: [
      p('M100,16 C116,16 124,30 123,46 C123,52 121,58 119,62 L116,68 C112,73 88,73 84,68 L81,62 C79,58 77,52 77,46 C76,30 84,16 100,16 Z'),
      d('M91,46 m-6.5,0 a6.5,6 0 1,0 13,0 a6.5,6 0 1,0 -13,0'),
      d('M109,46 m-6.5,0 a6.5,6 0 1,0 13,0 a6.5,6 0 1,0 -13,0'),
      d('M100,52 L103,60 L97,60 Z'),
      x('M89,68 L111,68 M93,66 L93,70 M97,66 L97,70 M101,66 L101,70 M105,66 L105,70 M109,66 L109,70'),
    ] },
    { id: 'cranio', seg: 'testa', solo: 'retro', forme: [
      p('M100,16 C116,16 124,30 123,46 C123,56 119,64 112,70 C106,73 94,73 88,70 C81,64 77,56 77,46 C76,30 84,16 100,16 Z'),
      x('M100,18 L100,40 M86,60 C92,64 108,64 114,60'),
    ] },
    { id: 'mandibola', seg: 'testa', solo: 'fronte', forme: [
      p('M82,60 C82,70 86,80 94,84 C98,86 102,86 106,84 C114,80 118,70 118,60 L114,62 C113,72 108,78 100,79 C92,78 87,72 86,62 Z'),
    ] },
    { id: 'clavicola', seg: 'spalla', forme: [l([97, 104], [73, 102], 6)] },
    { id: 'omero', seg: 'omero', forme: [l([73, 114], [69, 180], 11), c(75, 110, 6.5)] },
    { id: 'radio', seg: 'avambraccio', forme: [l([64, 183], [60, 239], 6)] },
    { id: 'ulna', seg: 'avambraccio', forme: [l([72, 181], [67, 239], 6)] },
    { id: 'mano', seg: 'mano', forme: [
      p('M58,239 C62,236 70,236 70,240 L70,254 C68,258 60,258 58,254 Z'),
      s('M60,256 L58,274 M63,257 L62,278 M66,257 L66,277 M69,255 L70,272', 2.5),
      s('M58,246 L53,258', 2.6),
    ] },
    { id: 'femore', seg: 'femore', forme: [l([82, 226], [85, 306], 13), c(89, 219, 6.5), c(80, 224, 5.5)] },
    { id: 'rotula', seg: 'femore', solo: 'fronte', forme: [e(85, 308, 5, 6)] },
    { id: 'perone', seg: 'tibia', forme: [l([78, 318], [80, 392], 5)] },
    { id: 'tibia', seg: 'tibia', forme: [l([87, 314], [88, 394], 11)] },
    { id: 'piede', seg: 'piede', forme: [
      p('M80,396 C84,393 92,393 95,396 L97,412 C97,417 78,417 78,412 Z'),
      x('M82,412 L82,417 M86,412 L86,417 M90,412 L90,417 M94,412 L94,417'),
    ] },
  ],
}

export const VISTE = { lato: LATO, fronte: FRONTE, retro: FRONTE }

// ---------- Cinematica ----------
// matrice affine [a, b, c, d, e, f] come in SVG
const mul = (m, n) => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
]
const ruota = (gradi, [px, py]) => {
  const r = (gradi * Math.PI) / 180
  const co = Math.cos(r)
  const si = Math.sin(r)
  return [co, si, -si, co, px - co * px + si * py, py - si * px - co * py]
}
export const applica = (m, [px, py]) => [m[0] * px + m[2] * py + m[4], m[1] * px + m[3] * py + m[5]]
export const SPECCHIO = [-1, 0, 0, 1, LARGHEZZA, 0]
export const specchiaPunto = ([px, py]) => [LARGHEZZA - px, py]

// Elenco dei segmenti della vista, con quelli specchiati (id + ".d").
export function segmentiDi(vista) {
  const base = VISTE[vista].segmenti
  const out = {}
  for (const [id, sg] of Object.entries(base)) {
    out[id] = { ...sg, id, destro: false }
    if (sg.lato) {
      const padre = sg.padre && base[sg.padre]?.lato ? `${sg.padre}.d` : sg.padre
      out[`${id}.d`] = { ...sg, id: `${id}.d`, padre, perno: specchiaPunto(sg.perno), destro: true, base: id }
    }
  }
  return out
}

// Matrici di tutti i segmenti per gli angoli dati ({ omero: 30, ... }).
// Sul lato destro l'angolo è invertito, così il movimento è simmetrico.
export function posa(vista, angoli) {
  const segs = segmentiDi(vista)
  const M = {}
  const calcola = (id) => {
    if (M[id]) return M[id]
    const sg = segs[id]
    const base = sg.base ?? id
    let ang = angoli[base] ?? 0
    if (sg.destro) ang = angoli[`${base}.d`] ?? -ang
    const padre = sg.padre ? calcola(sg.padre) : [1, 0, 0, 1, 0, 0]
    M[id] = mul(padre, ruota(ang, sg.perno))
    return M[id]
  }
  Object.keys(segs).forEach(calcola)
  return { segs, M }
}

// Punto di un segmento ("omero.d" = lato destro, con coordinate del sinistro).
export function puntoMondo(M, seg, punto) {
  const destro = seg.endsWith('.d')
  return applica(M[seg], destro ? specchiaPunto(punto) : punto)
}
