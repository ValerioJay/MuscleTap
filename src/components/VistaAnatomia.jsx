// Disegna lo scheletro in una posa, con un muscolo e la freccia del movimento.
import { movimenti } from '../anatomia/dati.js'
import { ALTEZZA, LARGHEZZA, SPECCHIO, VISTE, applica, ossoLungo, posa, specchiaPunto } from '../anatomia/scheletro.js'

const mat = (m) => `matrix(${m.map((n) => +n.toFixed(4)).join(' ')})`

function Forma({ f }) {
  switch (f.k) {
    case 'p': return <path className="of" d={f.d} />
    case 'l': return <path className="of" d={ossoLungo(f.a, f.b, f.w)} />
    case 'c': return <circle className="of" cx={f.x} cy={f.y} r={f.r} />
    case 'e': return <ellipse className="of" cx={f.x} cy={f.y} rx={f.rx} ry={f.ry} transform={`rotate(${f.rot} ${f.x} ${f.y})`} />
    case 's': return (
      <g>
        <path className="os-bordo" d={f.d} strokeWidth={f.w + 1.6} />
        <path className="os" d={f.d} strokeWidth={f.w} />
      </g>
    )
    case 'v': {
      // vertebre lungo una curva (a → q → b)
      const out = []
      for (let i = 0; i < f.n; i++) {
        const t = (i + 0.5) / f.n
        const u = 1 - t
        const px = u * u * f.a[0] + 2 * u * t * f.q[0] + t * t * f.b[0]
        const py = u * u * f.a[1] + 2 * u * t * f.q[1] + t * t * f.b[1]
        const tx = 2 * u * (f.q[0] - f.a[0]) + 2 * t * (f.b[0] - f.q[0])
        const ty = 2 * u * (f.q[1] - f.a[1]) + 2 * t * (f.b[1] - f.q[1])
        const ang = (Math.atan2(ty, tx) * 180) / Math.PI - 90
        const sc = 0.8 + 0.35 * t
        out.push(
          <rect key={i} className="of" x={px - (f.w * sc) / 2} y={py - (f.h * sc) / 2} width={f.w * sc} height={f.h * sc * 0.86}
            rx={1.8} transform={`rotate(${ang.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`} />,
        )
      }
      return <g>{out}</g>
    }
    case 'd': return <path className="od" d={f.d} />
    case 'x': return <path className="ox" d={f.d} />
    default: return null
  }
}

// Punto [seg, x, y] nel mondo; "specchiato" = copia sul lato destro.
function mondo(M, segs, [seg, x, y], specchiato) {
  if (!specchiato) return applica(M[seg], [x, y])
  const s2 = segs[`${seg}.d`] ? `${seg}.d` : seg
  return applica(M[s2], specchiaPunto([x, y]))
}

const fmt = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`

// Muscolo a fuso: contorno più largo al centro, sottile (tendine) agli estremi.
function fuso(O, V, I, w) {
  const C = [2 * V[0] - (O[0] + I[0]) / 2, 2 * V[1] - (O[1] + I[1]) / 2]
  const N = 28
  const sx = []
  const dx = []
  const fibre = [[], [], []]
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const u = 1 - t
    const px = u * u * O[0] + 2 * u * t * C[0] + t * t * I[0]
    const py = u * u * O[1] + 2 * u * t * C[1] + t * t * I[1]
    let tx = 2 * u * (C[0] - O[0]) + 2 * t * (I[0] - C[0])
    let ty = 2 * u * (C[1] - O[1]) + 2 * t * (I[1] - C[1])
    const L = Math.hypot(tx, ty) || 1
    tx /= L
    ty /= L
    const larg = 0.8 + (w / 2 - 0.8) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.08) / 0.84))), 0.9)
    sx.push([px - ty * larg, py + tx * larg])
    dx.push([px + ty * larg, py - tx * larg])
    ;[-0.5, 0, 0.5].forEach((q, j) => fibre[j].push([px - ty * larg * q, py + tx * larg * q]))
  }
  const d = `M${sx.map(fmt).join('L')}L${dx.reverse().map(fmt).join('L')}Z`
  return { d, fibre: fibre.map((f) => `M${f.map(fmt).join('L')}`) }
}

function ventaglio(Os, Is, cA, cB) {
  const d =
    `M${Os.map(fmt).join('L')}Q${fmt(cB)} ${fmt(Is[Is.length - 1])}` +
    (Is.length > 1 ? `L${Is.slice(0, -1).reverse().map(fmt).join('L')}` : '') +
    `Q${fmt(cA)} ${fmt(Os[0])}Z`
  const fibre = Os.map((o, i) => {
    const j = Os.length > 1 ? Math.round((i * (Is.length - 1)) / (Os.length - 1)) : 0
    const I = Is[j] ?? Is[0]
    const mid = [(o[0] + I[0]) / 2, (o[1] + I[1]) / 2]
    return `M${fmt(o)}L${fmt(mid)}L${fmt(I)}`
  })
  return { d, fibre }
}

function Muscolo({ cfg, M, segs, specchiato }) {
  const W = (p) => mondo(M, segs, p, specchiato)
  let forma
  if (cfg.fuso) forma = fuso(W(cfg.fuso[0]), W(cfg.fuso[1]), W(cfg.fuso[2]), cfg.w)
  else {
    const v = cfg.ventaglio
    forma = ventaglio(v.origini.map(W), v.inserzioni.map(W), W(v.cA), W(v.cB))
  }
  return (
    <g className="muscolo">
      <path className="mf" d={forma.d} />
      {forma.fibre.map((f, i) => <path key={i} className="mfib" d={f} />)}
    </g>
  )
}

// Freccia curva attorno all'articolazione che si muove.
function Freccia({ cfg, vista, specchiato }) {
  const { moto } = cfg
  const seg = specchiato ? `${moto.seg}.d` : moto.seg
  const angoli = (a) => ({ ...cfg.posa, [moto.seg]: a, ...(moto.unLato && specchiato ? { [`${moto.seg}.d`]: a } : {}) })
  const P0 = posa(vista, angoli(moto.da))
  const P1 = posa(vista, angoli(moto.a))
  const sg = P0.segs[seg] ?? P0.segs[moto.seg]
  const id = sg.id
  const pivot = applica(P0.M[id], sg.perno)
  const punta = specchiato ? specchiaPunto(moto.punta) : moto.punta
  const a = applica(P0.M[id], punta)
  const b = applica(P1.M[id], punta)
  const r = moto.r ?? Math.min(46, Math.hypot(a[0] - pivot[0], a[1] - pivot[1]) * 0.72)
  const f0 = Math.atan2(a[1] - pivot[1], a[0] - pivot[0])
  let f1 = Math.atan2(b[1] - pivot[1], b[0] - pivot[0])
  let delta = f1 - f0
  while (delta > Math.PI) delta -= 2 * Math.PI
  while (delta < -Math.PI) delta += 2 * Math.PI
  if (Math.abs(delta) < 0.05) return null
  // lascia un po' di margine agli estremi
  const g0 = f0 + delta * 0.12
  f1 = f0 + delta * 0.86
  const pt = (f) => [pivot[0] + r * Math.cos(f), pivot[1] + r * Math.sin(f)]
  const [x0, y0] = pt(g0)
  const [x1, y1] = pt(f1)
  const sweep = delta > 0 ? 1 : 0
  const large = Math.abs(f1 - g0) > Math.PI ? 1 : 0
  // punta della freccia: tangente all'arco
  const tg = f1 + (delta > 0 ? Math.PI / 2 : -Math.PI / 2)
  const h = 7
  const ax = x1 + Math.cos(tg) * h
  const ay = y1 + Math.sin(tg) * h
  const nx = Math.cos(f1) * h * 0.75
  const ny = Math.sin(f1) * h * 0.75
  const arco = `M${x0.toFixed(1)},${y0.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 ${large} ${sweep} ${x1.toFixed(1)},${y1.toFixed(1)}`
  const testa = `M${(x1 + nx).toFixed(1)},${(y1 + ny).toFixed(1)} L${ax.toFixed(1)},${ay.toFixed(1)} L${(x1 - nx).toFixed(1)},${(y1 - ny).toFixed(1)} Z`
  return (
    <g className="freccia">
      <path className="fr-bordo" d={arco} />
      <path className="fr-bordo" d={testa} />
      <path className="fr" d={arco} />
      <path className="fr-testa" d={testa} />
    </g>
  )
}

export default function VistaAnatomia({ vista, angoli = {}, muscolo, evid = {}, onOsso, freccia = true, etichetta, box }) {
  const def = VISTE[vista]
  const { segs, M } = posa(vista, angoli)
  const cfg = muscolo ? movimenti[muscolo] : null
  const doppio = vista !== 'lato'

  const ossa = []
  def.ossa.forEach((osso, i) => {
    if (osso.solo && osso.solo !== vista) return
    const cls = `osso${evid[osso.id] ? ` ${evid[osso.id]}` : ''}${onOsso ? ' tocca' : ''}`
    const forme = osso.forme.map((f, j) => <Forma key={j} f={f} />)
    const props = onOsso ? { onClick: () => onOsso(osso.id), role: 'button', 'aria-label': osso.id } : {}
    const lista = ossa
    lista.push(
      <g key={`${i}s`} className={cls} transform={mat(M[osso.seg])} {...props}>
        {forme}
        {osso.specchio && <g transform={mat(SPECCHIO)}>{forme}</g>}
      </g>,
    )
    if (doppio && segs[`${osso.seg}.d`]) {
      lista.push(
        <g key={`${i}d`} className={cls} transform={mat(M[`${osso.seg}.d`])} {...props}>
          <g transform={mat(SPECCHIO)}>{forme}</g>
        </g>,
      )
    }
  })

  return (
    <svg className="vista-anatomia" viewBox={box ? box.map((n) => n.toFixed(1)).join(' ') : `0 0 ${LARGHEZZA} ${ALTEZZA}`} role="img" aria-label={etichetta}>
      <g>{ossa}</g>
      {cfg && <Muscolo cfg={cfg} M={M} segs={segs} />}
      {cfg && doppio && <Muscolo cfg={cfg} M={M} segs={segs} specchiato />}
      {cfg && freccia && <Freccia cfg={cfg} vista={vista} />}
      {cfg && freccia && doppio && !cfg.moto.unLato && <Freccia cfg={cfg} vista={vista} specchiato />}
    </svg>
  )
}
