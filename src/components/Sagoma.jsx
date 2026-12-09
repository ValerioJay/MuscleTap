import { useState } from 'react'
import { muscoli } from '../data/muscoli.js'
import { contorno, SPECCHIO, VIEWBOX, zonePer } from '../data/sagoma.js'

const perId = Object.fromEntries(muscoli.map((m) => [m.id, m]))

function Zona({ zona, muscolo, onTocco }) {
  const attiva = Boolean(muscolo)
  const tocca = () => onTocco(zona, muscolo)
  return (
    <g
      className={attiva ? 'zona-svg attiva' : 'zona-svg spenta'}
      role="button"
      tabIndex={0}
      aria-label={attiva ? zona.nome : `${zona.nome} (non ancora disponibile)`}
      aria-disabled={!attiva}
      onClick={tocca}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          tocca()
        }
      }}
    >
      <path d={zona.d} />
      {zona.simmetrica && <path d={zona.d} transform={SPECCHIO} />}
      {/* area di tocco più larga per le dita */}
      <path className="tocco" d={zona.d} />
      {zona.simmetrica && <path className="tocco" d={zona.d} transform={SPECCHIO} />}
    </g>
  )
}

export default function Sagoma({ vista, onVista, onScegli }) {
  const [avviso, setAvviso] = useState('')

  const onTocco = (zona, muscolo) => {
    if (muscolo) onScegli(muscolo)
    else setAvviso(`${zona.nome}: in arrivo.`)
  }

  const cambiaVista = (v) => {
    onVista(v)
    setAvviso('')
  }

  return (
    <section className="sagoma">
      <div className="obiettivi" role="group" aria-label="Vista">
        {['fronte', 'retro'].map((v) => (
          <button key={v} type="button" aria-pressed={vista === v} onClick={() => cambiaVista(v)}>
            {v === 'fronte' ? 'Fronte' : 'Retro'}
          </button>
        ))}
      </div>

      <svg viewBox={VIEWBOX} className="sagoma-svg" aria-label={`Corpo, vista ${vista}`}>
        <g className="contorno">
          {Object.entries(contorno).map(([k, d]) => (
            <g key={k}>
              <path d={d} />
              <path d={d} transform={SPECCHIO} />
            </g>
          ))}
        </g>
        {zonePer(vista).map((z) => (
          <Zona key={z.id} zona={z} muscolo={perId[z.muscoloId]} onTocco={onTocco} />
        ))}
      </svg>

      <p className="aiuto-sagoma" aria-live="polite">
        {avviso || 'Tocca un muscolo colorato. Quelli grigi arriveranno presto.'}
      </p>
    </section>
  )
}
