import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { eserciziPer } from '../data/esercizi.js'
import { perId } from '../data/muscoli.js'
import { tipi } from '../data/prescrizioni.js'
import { gruppiPerVista, idsEvidenziati, pannelliPer, sagome, viewBox, vistaMigliore } from '../data/sagoma.js'
import { accendiPannelli, inquadra, onda } from '../lib/movimento.js'
import { vai } from '../lib/rotta.js'
import { nomeMuscolo, t } from '../i18n/index.js'
import { IconaFreccia } from './Icone.jsx'
import Segmenti from './Segmenti.jsx'

// la vista e il muscolo scelti restano quando si torna indietro
let vistaSalvata = 'fronte'
let sceltoSalvato = null

function Pannello({ p, className, ...resto }) {
  return (
    <g transform={p.t} className={className} {...resto}>
      {p.paths.map(([d, t], i) => (
        <path key={i} d={d} transform={t || undefined} />
      ))}
    </g>
  )
}

function Corpo({ vista, children, className, label, ref }) {
  return (
    <svg ref={ref} viewBox={viewBox[vista]} className={className} role={label ? 'group' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Pannello p={sagome[vista]} className="silhouette" />
      {children}
    </svg>
  )
}

const pannelliFermi = (vista, ids) =>
  pannelliPer(vista).map((p) => (
    <Pannello key={p.id} p={p} className={ids.has(p.m) ? 'pannello acceso' : p.m ? 'pannello' : 'pannello neutro'} />
  ))

// Sagoma piccola e non interattiva con il muscolo evidenziato.
export function SagomaMini({ muscolo }) {
  const vista = vistaMigliore(muscolo)
  return (
    <Corpo vista={vista} className="sagoma-mini">
      {pannelliFermi(vista, idsEvidenziati(muscolo))}
    </Corpo>
  )
}

// Riquadro (nelle coordinate della sagoma) che contiene i pannelli accesi.
// Se il muscolo è sui due lati e lontano dal centro si inquadra un lato solo.
function riquadro(svg) {
  const zone = [...svg.querySelectorAll('.acceso')].map((g) => {
    const b = g.getBBox()
    const m = g.transform.baseVal.consolidate().matrix
    const angoli = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f])
    const xs = angoli.map((a) => a[0])
    const ys = angoli.map((a) => a[1])
    return { x1: Math.min(...xs), x2: Math.max(...xs), y1: Math.min(...ys), y2: Math.max(...ys) }
  })
  if (!zone.length) return null
  const unisci = (z) => ({
    x1: Math.min(...z.map((r) => r.x1)), x2: Math.max(...z.map((r) => r.x2)),
    y1: Math.min(...z.map((r) => r.y1)), y2: Math.max(...z.map((r) => r.y2)),
  })
  const tutto = unisci(zone)
  const meta = (tutto.x1 + tutto.x2) / 2
  const lato = zone.filter((r) => (r.x1 + r.x2) / 2 > meta)
  const unLato = lato.length ? unisci(lato) : tutto
  return tutto.x2 - tutto.x1 > 300 && unLato.x1 - meta > 40 ? unLato : tutto
}

// Sagoma che parte intera e si avvicina al muscolo acceso.
export function SagomaZoom({ muscolo, className }) {
  const ref = useRef(null)
  const vista = vistaMigliore(muscolo)
  useLayoutEffect(() => {
    const svg = ref.current
    const z = riquadro(svg)
    if (!z) return
    const { width, height } = svg.getBoundingClientRect()
    const forma = width / height || 1
    // altezza inquadrata: il muscolo più un po' di corpo intorno
    const h = Math.max((z.y2 - z.y1) * 1.7, ((z.x2 - z.x1) * 1.35) / forma, 230)
    const [vx, vy, vw, vh] = viewBox[vista].split(' ').map(Number)
    const centro = { x: (z.x1 + z.x2) / 2, y: (z.y1 + z.y2) / 2 }
    const da = { x: vx + vw / 2 - (vh * forma) / 2, y: vy, w: vh * forma, h: vh }
    const a = inquadra(svg, da, { x: centro.x - (h * forma) / 2, y: centro.y - h / 2, w: h * forma, h })
    return () => a?.cancel()
  }, [muscolo, vista])
  return (
    <Corpo ref={ref} vista={vista} className={className}>
      {pannelliFermi(vista, idsEvidenziati(muscolo))}
    </Corpo>
  )
}

// Classe e misura del nome gigante: una parola riempie la riga, i nomi lunghi vanno a capo.
export function misuraNome(nome) {
  return { className: nome.length > 14 ? 'lungo' : undefined, style: { '--n': Math.max(nome.length, 6) } }
}

const contaEsercizi = (id) => new Set(tipi.flatMap((x) => eserciziPer(id, x.id).map((e) => e.id))).size

function Figura({ vista, accesi, onScegli }) {
  const svg = useRef(null)
  const cerchio = useRef(null)
  useEffect(() => {
    const a = accendiPannelli(svg.current)
    return () => a?.revert()
  }, [])
  const tocca = (id, e) => {
    onScegli(id)
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
    onda(cerchio.current, p.x, p.y)
  }
  return (
    <Corpo ref={svg} vista={vista} className="sagoma-svg" label={t('sagoma.corpo', { vista: t(vista === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro').toLowerCase() })}>
      {pannelliPer(vista).map((p) =>
        p.m ? (
          <Pannello
            key={p.id}
            p={p}
            className={accesi.has(p.m) ? 'pannello toccabile acceso' : 'pannello toccabile'}
            role="button"
            tabIndex={0}
            aria-label={nomeMuscolo(perId[p.m])}
            onClick={(e) => tocca(p.m, e)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onScegli(p.m)
              }
            }}
          />
        ) : (
          <Pannello key={p.id} p={p} className="pannello neutro" />
        ),
      )}
      <circle ref={cerchio} className="onda" r="0" opacity="0" />
    </Corpo>
  )
}

export default function Sagoma() {
  const [vista, setVista] = useState(vistaSalvata)
  const [scelto, setScelto] = useState(sceltoSalvato)
  const muscolo = scelto && perId[scelto]
  const accesi = muscolo ? idsEvidenziati(muscolo) : new Set()
  const nome = muscolo ? nomeMuscolo(muscolo) : t('corpo.titolo')

  const scegli = (id) => {
    sceltoSalvato = id
    setScelto(id)
  }
  const cambiaVista = (v) => {
    vistaSalvata = v
    setVista(v)
  }

  return (
    <>
      <section className="campo campo-home">
        <div className="poster">
          <div className="poster-nome" aria-live="polite">
            <motion.h1 key={nome} {...misuraNome(nome)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
              {nome}
            </motion.h1>
          </div>
          {/* si gira anche strisciando il dito di lato */}
          <motion.div
            className="poster-figura"
            onPanEnd={(_, { offset }) => Math.abs(offset.x) > 60 && Math.abs(offset.x) > Math.abs(offset.y) * 1.5 && cambiaVista(vista === 'fronte' ? 'retro' : 'fronte')}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={vista} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.15, ease: 'easeInOut' }}>
                <Figura vista={vista} accesi={accesi} onScegli={scegli} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <Segmenti
            voci={['fronte', 'retro']}
            valore={vista}
            onScegli={cambiaVista}
            nome={(v) => t(v === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}
            etichetta={t('sagoma.vista')}
          />
        </div>
        <AnimatePresence>
          {muscolo && (
            <motion.div className="azione-fissa" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
              <button type="button" className="bottone apri" onClick={() => vai(`muscolo/${muscolo.id}`)}>
                <span>
                  <strong>{nome}</strong>
                  <small>{t('sagoma.esercizi', { n: contaEsercizi(muscolo.id) })}</small>
                </span>
                <IconaFreccia />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="colonna colonna-larga">
        <h2 className="etichetta">{t('sagoma.gruppi')}</h2>
        <ul className="lista gruppi">
          {gruppiPerVista(vista).map((m) => (
            <li key={m.id}>
              <button type="button" className="voce" onClick={() => vai(`muscolo/${m.id}`)}>
                <strong>{nomeMuscolo(m)}</strong>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
