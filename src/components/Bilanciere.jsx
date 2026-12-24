import { useLayoutEffect, useRef } from 'react'
import { DISCHI, dischiPerLato } from '../lib/dischi.js'
import { formattaPeso } from '../lib/massimale.js'
import { infilaDischi } from '../lib/movimento.js'
import { t } from '../i18n/index.js'

// I dischi grandi hanno lo stesso diametro, quelli piccoli scalano.
const ALTEZZE = [120, 120, 120, 120, 78, 62, 50]
const LARGHEZZE = [26, 24, 22, 20, 16, 13, 11]
const CENTRO = 180

// Il bilanciere caricato con i dischi da mettere, disegnato di fronte.
export default function Bilanciere({ carico, unita, lingua }) {
  const ref = useRef(null)
  const { barra, pesi, colori } = DISCHI[unita]
  const conto = dischiPerLato(carico, unita)
  const chiave = conto?.dischi.join('-')

  useLayoutEffect(() => {
    if (!ref.current) return
    const a = infilaDischi(ref.current)
    return () => a?.forEach((x) => x.revert())
  }, [chiave, unita])

  if (!conto) return <p className="bilanciere-testo">{t('bil.leggero', { p: formattaPeso(barra, unita, lingua) })}</p>

  let x = 78 // distanza dal centro del primo disco
  const messi = conto.dischi.map((p) => {
    const i = pesi.indexOf(p)
    const d = { p, x, l: LARGHEZZE[i], h: ALTEZZE[i], colore: colori[p] }
    x += d.l + 2
    return d
  })
  const testo = conto.dischi.length
    ? t('bil.perLato', { d: conto.dischi.map((p) => formattaPeso(p, unita, lingua).split(' ')[0]).join(' + '), p: formattaPeso(barra, unita, lingua), tot: formattaPeso(conto.totale, unita, lingua) })
    : t('bil.vuoto', { p: formattaPeso(barra, unita, lingua) })

  // con molti dischi il disegno si allarga e resta tutto visibile
  const mezza = Math.max(CENTRO, x + 24)
  return (
    <>
      <svg ref={ref} key={chiave} className="bilanciere" viewBox={`${-mezza} -64 ${mezza * 2} 128`} aria-hidden="true">
        <rect x={-mezza + 4} y="-6" width={mezza * 2 - 8} height="12" rx="3" fill="var(--acciaio)" />
        <rect x="-68" y="-4" width="136" height="8" fill="var(--text)" />
        <rect x="-76" y="-14" width="9" height="28" rx="2" fill="var(--text)" />
        <rect x="67" y="-14" width="9" height="28" rx="2" fill="var(--text)" />
        {[-1, 1].map((lato) =>
          messi.map((d, i) => (
            <g key={`${lato}-${i}`} className={lato < 0 ? 'sinistra' : 'destra'}>
              <rect x={lato < 0 ? -d.x - d.l : d.x} y={-d.h / 2} width={d.l} height={d.h} rx="4" fill={`var(--${d.colore})`} stroke="var(--text)" strokeWidth="1.5" />
            </g>
          )),
        )}
      </svg>
      <p className="bilanciere-testo">{testo}</p>
    </>
  )
}
