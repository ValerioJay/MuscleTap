import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { perId } from '../data/muscoli.js'
import { gruppiPerVista, idsEvidenziati, pannelliPer, sagome, viewBox, vistaMigliore } from '../data/sagoma.js'
import { vai } from '../lib/rotta.js'
import { nomeMuscolo, t } from '../i18n/index.js'

// la vista e il muscolo scelti restano quando si torna indietro
let vistaSalvata = 'fronte'
let sceltoSalvato = null // { muscolo, pannello }

function Pannello({ p, className, ...resto }) {
  return (
    <g transform={p.t} className={className} {...resto}>
      {p.paths.map(([d, t], i) => (
        <path key={i} d={d} transform={t || undefined} />
      ))}
    </g>
  )
}

function Corpo({ vista, children, className, label }) {
  return (
    <svg viewBox={viewBox[vista]} className={className} role={label ? 'group' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Pannello p={sagome[vista]} className="silhouette" />
      {children}
    </svg>
  )
}

// Sagoma piccola e non interattiva con il muscolo evidenziato.
export function SagomaMini({ muscolo }) {
  const vista = vistaMigliore(muscolo)
  const ids = idsEvidenziati(muscolo)
  return (
    <Corpo vista={vista} className="sagoma-mini">
      {pannelliPer(vista).map((p) => (
        <Pannello key={p.id} p={p} className={ids.has(p.m) ? 'pannello acceso' : 'pannello'} />
      ))}
    </Corpo>
  )
}

// Mette il fumetto "Apri" attaccato al pannello: sopra, o sotto se in alto non
// c'è posto (collo, testa). Ai bordi si sposta il fumetto, non la freccia.
function ancora(fumetto, pannello) {
  const tela = fumetto.offsetParent
  if (!tela) return
  const t = tela.getBoundingClientRect()
  const p = pannello.getBoundingClientRect()
  const { offsetWidth: w, offsetHeight: h } = fumetto
  const centro = p.left + p.width / 2 - t.left
  const x = Math.max(8, Math.min(centro - w / 2, t.width - w - 8))
  const sopra = p.top - t.top - h - 12
  const sotto = sopra < 8
  fumetto.style.left = `${x}px`
  fumetto.style.top = `${sotto ? p.bottom - t.top + 12 : sopra}px`
  fumetto.style.setProperty('--freccia', `${centro - x}px`)
  fumetto.classList.toggle('sotto-muscolo', sotto)
}

export default function Sagoma() {
  const [vista, setVista] = useState(vistaSalvata)
  const [scelto, setScelto] = useState(sceltoSalvato)
  const muscolo = scelto && perId[scelto.muscolo]
  const accesi = muscolo ? idsEvidenziati(muscolo) : new Set()
  const padre = muscolo?.gruppoPadre && perId[muscolo.gruppoPadre]

  // il pannello toccato o, se si è girata la sagoma, il primo acceso da questo lato
  const visibili = pannelliPer(vista).filter((p) => accesi.has(p.m))
  const pannello = (visibili.find((p) => p.id === scelto?.pannello) ?? visibili[0])?.id
  const tela = useRef(null)
  const fumetto = useRef(null)
  const appenaToccato = useRef(false)

  useLayoutEffect(() => {
    if (!pannello) return
    const posiziona = () => ancora(fumetto.current, tela.current.querySelector(`[data-pannello="${pannello}"]`))
    posiziona()
    window.addEventListener('resize', posiziona)
    return () => window.removeEventListener('resize', posiziona)
  }, [pannello, scelto])

  // se il fumetto cade fuori schermo, la pagina scorre quanto basta per vederlo
  useEffect(() => {
    if (appenaToccato.current) fumetto.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    appenaToccato.current = false
  }, [scelto])

  const scegli = (p) => {
    sceltoSalvato = p && { muscolo: p.m, pannello: p.id }
    appenaToccato.current = Boolean(p)
    setScelto(sceltoSalvato)
  }
  const cambiaVista = (v) => {
    vistaSalvata = v
    setVista(v)
  }

  return (
    <section className="sagoma">
      <div className="segmenti" role="group" aria-label={t('sagoma.vista')}>
        {['fronte', 'retro'].map((v) => (
          <button key={v} type="button" aria-pressed={vista === v} onClick={() => cambiaVista(v)}>
            {t(v === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}
          </button>
        ))}
      </div>

      <div
        className="sagoma-tela"
        ref={tela}
        onClick={(e) => {
          // un tocco fuori dai muscoli chiude il fumetto
          if (!e.target.closest('.toccabile, .sagoma-apri')) scegli(null)
        }}
      >
        <Corpo vista={vista} className="sagoma-svg" label={t('sagoma.corpo', { vista: t(vista === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro').toLowerCase() })}>
          {pannelliPer(vista).map((p) =>
            p.m ? (
              <Pannello
                key={p.id}
                p={p}
                data-pannello={p.id}
                className={accesi.has(p.m) ? 'pannello toccabile acceso' : 'pannello toccabile'}
                role="button"
                tabIndex={0}
                aria-label={nomeMuscolo(perId[p.m])}
                onClick={() => scegli(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    scegli(p)
                  }
                }}
              />
            ) : (
              <Pannello key={p.id} p={p} className="pannello neutro" />
            ),
          )}
        </Corpo>

        <div aria-live="polite">
          {pannello ? (
            <button
              key={`${vista}-${pannello}`}
              ref={fumetto}
              type="button"
              className="sagoma-apri"
              onClick={() => vai(`muscolo/${muscolo.id}`)}
            >
              <span>
                {padre && <small>{nomeMuscolo(padre)}</small>}
                <strong>{nomeMuscolo(muscolo)}</strong>
              </span>
              <span className="sagoma-vai">{t('sagoma.apri')}</span>
            </button>
          ) : (
            <p className="aiuto-sagoma">{t('sagoma.aiuto')}</p>
          )}
        </div>
      </div>

      <h2 className="etichetta">{t('sagoma.gruppi')}</h2>
      <ul className="chip-lista" aria-label={t('sagoma.gruppi')}>
        {gruppiPerVista(vista).map((m) => (
          <li key={m.id}>
            <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
              {nomeMuscolo(m)}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
