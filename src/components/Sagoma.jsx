import { useState } from 'react'
import { perId } from '../data/muscoli.js'
import { gruppiPerVista, idsEvidenziati, pannelliPer, sagome, viewBox, vistaMigliore } from '../data/sagoma.js'
import { vai } from '../lib/rotta.js'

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

export default function Sagoma() {
  const [vista, setVista] = useState(vistaSalvata)
  const [scelto, setScelto] = useState(sceltoSalvato)
  const muscolo = scelto && perId[scelto]
  const accesi = muscolo ? idsEvidenziati(muscolo) : new Set()
  const padre = muscolo?.gruppoPadre && perId[muscolo.gruppoPadre]

  const scegli = (id) => {
    sceltoSalvato = id
    setScelto(id)
  }
  const cambiaVista = (v) => {
    vistaSalvata = v
    setVista(v)
  }

  return (
    <section className="sagoma">
      <div className="segmenti" role="group" aria-label="Vista">
        {['fronte', 'retro'].map((v) => (
          <button key={v} type="button" aria-pressed={vista === v} onClick={() => cambiaVista(v)}>
            {v === 'fronte' ? 'Davanti' : 'Dietro'}
          </button>
        ))}
      </div>

      <div className="sagoma-tela">
        <Corpo vista={vista} className="sagoma-svg" label={`Corpo, vista ${vista === 'fronte' ? 'davanti' : 'dietro'}`}>
          {pannelliPer(vista).map((p) =>
            p.m ? (
              <Pannello
                key={p.id}
                p={p}
                className={accesi.has(p.m) ? 'pannello toccabile acceso' : 'pannello toccabile'}
                role="button"
                tabIndex={0}
                aria-label={perId[p.m].nome}
                onClick={() => scegli(p.m)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    scegli(p.m)
                  }
                }}
              />
            ) : (
              <Pannello key={p.id} p={p} className="pannello neutro" />
            ),
          )}
        </Corpo>

        <div className="sagoma-scheda" aria-live="polite">
          {muscolo ? (
            <button type="button" className="sagoma-apri" onClick={() => vai(`muscolo/${muscolo.id}`)}>
              <span>
                {padre && <small>{padre.nome}</small>}
                <strong>{muscolo.nome}</strong>
              </span>
              <span className="sagoma-vai" aria-hidden="true">Apri ›</span>
            </button>
          ) : (
            <p className="aiuto-sagoma">Tocca un muscolo per sceglierlo</p>
          )}
        </div>
      </div>

      <h2 className="etichetta">Oppure scegli un gruppo</h2>
      <ul className="chip-lista" aria-label={`Gruppi, vista ${vista}`}>
        {gruppiPerVista(vista).map((m) => (
          <li key={m.id}>
            <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
              {m.nome}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
