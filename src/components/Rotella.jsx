// Rotella 3D per scegliere un numero, adattata da "Wheel Picker" di Kokonut UI
// (MIT, © 2025 kokonutUI, https://github.com/kokonut-labs/kokonutui): qui senza
// Tailwind, una colonna sola e senza giro continuo.
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const ALTEZZA = 44
const ANGOLO = 22
const RAGGIO = Math.round((ALTEZZA / 2 / Math.tan((ANGOLO / 2) * (Math.PI / 180))) * 100) / 100
const VISIBILI = Math.ceil(90 / ANGOLO)
const VISTA = 190
const FINESTRA_MS = 80
const INERZIA = 0.32 // secondi di corsa dopo il lancio

const smorza = (d, max) => max * (1 - Math.exp(-d / max))

function Tamburo({ giro, righe, voci, nitido }) {
  return (
    <div className={nitido ? 'tamburo nitido' : 'tamburo'} aria-hidden="true">
      <motion.div style={{ transform: giro }}>
        {righe.map((i) => (
          <div key={i} style={{ transform: `rotateX(${-i * ANGOLO}deg) translateZ(${RAGGIO}px)` }}>
            {voci[i].testo}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

// voci: [{ valore, testo }]
export default function Rotella({ etichetta, voci, valore, onCambia }) {
  const ultimo = voci.length - 1
  const scelto = Math.max(voci.findIndex((v) => v.valore === valore), 0)
  const fermo = useReducedMotion()
  const posizione = useMotionValue(scelto)
  const [centro, setCentro] = useState(scelto)
  const animazione = useRef(null)
  const presa = useRef(null)
  const nodo = useRef(null)
  const giro = useTransform(posizione, (p) => `translateZ(${-RAGGIO}px) rotateX(${p * ANGOLO}deg)`)
  const limita = (i) => Math.min(Math.max(i, 0), ultimo)

  useMotionValueEvent(posizione, 'change', (p) => setCentro(limita(Math.round(p))))
  useEffect(() => () => animazione.current?.stop(), [])

  const assesta = () => {
    animazione.current = null
    onCambia(voci[limita(Math.round(posizione.get()))].valore)
  }
  const vaiA = (meta, opzioni = { type: 'spring', duration: 0.35, bounce: 0 }) => {
    animazione.current?.stop()
    if (fermo) {
      posizione.jump(meta)
      assesta()
      return
    }
    animazione.current = animate(posizione, meta, { ...opzioni, restDelta: 0.005, onComplete: assesta })
  }

  const giu = (e) => {
    if (presa.current || (e.pointerType === 'mouse' && e.button !== 0)) return
    animazione.current?.stop()
    e.currentTarget.setPointerCapture(e.pointerId)
    presa.current = { id: e.pointerId, y: e.clientY, da: posizione.get(), mosso: false, campioni: [{ t: e.timeStamp, v: posizione.get() }] }
  }
  const muovi = (e) => {
    const c = presa.current
    if (!c || c.id !== e.pointerId) return
    const dy = e.clientY - c.y
    if (!c.mosso && Math.abs(dy) < 4) return
    c.mosso = true
    const p = c.da - dy / ALTEZZA
    // oltre le estremità la rotella segue il dito sempre meno
    posizione.set(p < 0 ? -smorza(-p, 1.2) : p > ultimo ? ultimo + smorza(p - ultimo, 1.2) : p)
    c.campioni.push({ t: e.timeStamp, v: p })
    while (c.campioni.length > 2 && e.timeStamp - c.campioni[0].t > FINESTRA_MS) c.campioni.shift()
  }
  const su = (e) => {
    const c = presa.current
    if (!c || c.id !== e.pointerId) return
    presa.current = null
    const p = posizione.get()
    if (!c.mosso) {
      // tocco: gira fino alla riga sotto il dito
      const r = e.currentTarget.getBoundingClientRect()
      const dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / RAGGIO))
      const righe = e.type === 'pointerup' ? Math.round((Math.asin(dy) * 180) / Math.PI / ANGOLO) : 0
      vaiA(limita(Math.round(p) + righe))
      return
    }
    const [primo, fine] = [c.campioni[0], c.campioni.at(-1)]
    const sec = (fine.t - primo.t) / 1000
    const velocita = sec > 0 && e.timeStamp - fine.t <= FINESTRA_MS ? (fine.v - primo.v) / sec : 0
    if (Math.abs(velocita) < 2 || p < 0 || p > ultimo) vaiA(limita(Math.round(p)))
    else vaiA(limita(Math.round(p + velocita * INERZIA)), { type: 'spring', velocity: velocita, stiffness: 140, damping: 24 })
  }

  const tasto = (e) => {
    const i = Math.round(posizione.get())
    const mete = { ArrowUp: i + 1, ArrowDown: i - 1, PageUp: i + 5, PageDown: i - 5, Home: 0, End: ultimo }
    if (!(e.key in mete)) return
    e.preventDefault()
    animazione.current?.stop()
    posizione.jump(limita(mete[e.key]))
    assesta()
  }

  // Rotellina del mouse: l'ascoltatore non può essere passivo, quindi non passa da React.
  const ultimi = useRef(null)
  useEffect(() => {
    ultimi.current = { vaiA, limita }
  })
  useEffect(() => {
    const n = nodo.current
    let timer
    const gira = (e) => {
      e.preventDefault()
      animazione.current?.stop()
      posizione.set(ultimi.current.limita(posizione.get() + (e.deltaY / ALTEZZA) * 0.4))
      clearTimeout(timer)
      timer = setTimeout(() => ultimi.current.vaiA(ultimi.current.limita(Math.round(posizione.get()))), 120)
    }
    n.addEventListener('wheel', gira, { passive: false })
    return () => {
      n.removeEventListener('wheel', gira)
      clearTimeout(timer)
    }
  }, [posizione])

  const righe = []
  for (let i = centro - VISIBILI; i <= centro + VISIBILI; i++) if (i >= 0 && i <= ultimo) righe.push(i)

  return (
    <div>
      <p className="rotella-nome" aria-hidden="true">{etichetta}</p>
      <div
        ref={nodo}
        className="rotella"
        style={{ height: VISTA }}
        role="spinbutton"
        tabIndex={0}
        aria-label={etichetta}
        aria-valuemin={0}
        aria-valuemax={ultimo}
        aria-valuenow={scelto}
        aria-valuetext={voci[scelto].testo}
        onPointerDown={giu}
        onPointerMove={muovi}
        onPointerUp={su}
        onPointerCancel={su}
        onLostPointerCapture={su}
        onKeyDown={tasto}
      >
        <div className="rotella-velo">
          <Tamburo giro={giro} righe={righe} voci={voci} />
          <Tamburo giro={giro} righe={righe} voci={voci} nitido />
        </div>
      </div>
    </div>
  )
}
