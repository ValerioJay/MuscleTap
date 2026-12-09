import { useState } from 'react'
import { perId } from '../data/muscoli.js'
import { contorno, SPECCHIO, VIEWBOX, zonePer } from '../data/sagoma.js'
import { vai } from '../lib/rotta.js'

// la vista scelta resta quando si torna indietro
let vistaSalvata = 'fronte'

function Forma({ zona, className }) {
  return (
    <>
      <path className={className} d={zona.d} />
      {zona.simmetrica && <path className={className} d={zona.d} transform={SPECCHIO} />}
    </>
  )
}

function Contorno() {
  return (
    <g className="contorno">
      {Object.entries(contorno).map(([k, d]) => (
        <g key={k}>
          <path d={d} />
          <path d={d} transform={SPECCHIO} />
        </g>
      ))}
    </g>
  )
}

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
      <Forma zona={zona} />
      {/* area di tocco più larga per le dita */}
      <Forma zona={zona} className="tocco" />
    </g>
  )
}

// Sagoma piccola e non interattiva con un muscolo evidenziato.
export function SagomaMini({ muscolo }) {
  const gruppo = muscolo.gruppoPadre ?? muscolo.id
  return (
    <svg viewBox={VIEWBOX} className="sagoma-mini" aria-hidden="true">
      <Contorno />
      {zonePer(muscolo.zona).map((z) => (
        <g key={z.id} className={z.muscoloId === gruppo ? 'zona-svg evidenziata' : 'zona-svg sfondo'}>
          <Forma zona={z} />
        </g>
      ))}
    </svg>
  )
}

export default function Sagoma() {
  const [vista, setVista] = useState(vistaSalvata)
  const [avviso, setAvviso] = useState('')
  const onScegli = (m) => vai(`muscolo/${m.id}`)
  const zone = zonePer(vista)

  const onTocco = (zona, muscolo) => {
    if (muscolo) onScegli(muscolo)
    else setAvviso(`${zona.nome}: in arrivo.`)
  }

  const cambiaVista = (v) => {
    vistaSalvata = v
    setVista(v)
    setAvviso('')
  }

  return (
    <section className="sagoma">
      <div className="segmenti" role="group" aria-label="Vista">
        {['fronte', 'retro'].map((v) => (
          <button key={v} type="button" aria-pressed={vista === v} onClick={() => cambiaVista(v)}>
            {v === 'fronte' ? 'Fronte' : 'Retro'}
          </button>
        ))}
      </div>

      <div className="sagoma-tela">
        <svg viewBox={VIEWBOX} className="sagoma-svg" aria-label={`Corpo, vista ${vista}`}>
          <Contorno />
          {zone.map((z) => (
            <Zona key={z.id} zona={z} muscolo={perId[z.muscoloId]} onTocco={onTocco} />
          ))}
        </svg>
      </div>

      <p className="aiuto-sagoma" aria-live="polite">
        {avviso || 'Tocca un muscolo sulla sagoma o scegli qui sotto.'}
      </p>

      <ul className="chip-lista" aria-label={`Muscoli, vista ${vista}`}>
        {zone
          .filter((z) => perId[z.muscoloId])
          .map((z) => (
            <li key={z.id}>
              <button type="button" className="chip" onClick={() => onScegli(perId[z.muscoloId])}>
                {z.nome}
              </button>
            </li>
          ))}
      </ul>
    </section>
  )
}
