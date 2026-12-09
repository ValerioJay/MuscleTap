import { useState } from 'react'
import { eserciziPer } from '../data/esercizi.js'
import CalcoloCarico from './CalcoloCarico.jsx'
import { formattaRecupero, prescrizioni, tipi } from '../data/prescrizioni.js'

const intervallo = ([a, b], piu = false) => `${a}-${b}${piu ? '+' : ''}`

function Prescrizione({ p }) {
  return (
    <dl className="prescrizione">
      <div><dt>Serie</dt><dd>{intervallo(p.serie)}</dd></div>
      <div><dt>Ripetizioni</dt><dd>{intervallo(p.ripetizioni, p.ripetizioniPiu)}</dd></div>
      <div><dt>Carico</dt><dd>{intervallo(p.percentuale1RM)}% 1RM</dd></div>
      <div><dt>Recupero</dt><dd>{formattaRecupero(p.recuperoSec)}</dd></div>
    </dl>
  )
}

function ListaEsercizi({ elenco, prescrizione }) {
  return (
    <ul className="esercizi">
      {elenco.map((e) => (
        <li key={e.id}>
          <h3>{e.nome}</h3>
          <p>{e.istruzioni}</p>
          <small>Attrezzatura: {e.attrezzatura}</small>
          {prescrizione && <CalcoloCarico idEsercizio={e.id} prescrizione={prescrizione} />}
        </li>
      ))}
    </ul>
  )
}

export default function SchedaMuscolo({ muscolo, onIndietro }) {
  const [tipo, setTipo] = useState(null)
  const [obiettivo, setObiettivo] = useState('forza')
  const t = tipi.find((x) => x.id === tipo)

  return (
    <>
      <button type="button" className="indietro" onClick={onIndietro}>
        ← Tutti i muscoli
      </button>
      <h2>{muscolo.nome}</h2>
      <p className="sotto">Cosa vuoi fare?</p>

      <div className="scelte" role="group" aria-label="Tipo di esercizio">
        {tipi.map((x) => (
          <button
            key={x.id}
            type="button"
            className="scelta"
            aria-pressed={tipo === x.id}
            onClick={() => setTipo(x.id)}
          >
            <strong>{x.nome}</strong>
            <small>{x.descrizione}</small>
          </button>
        ))}
      </div>

      {t && t.id !== 'allenamento' && (
        <section className="sezione">
          <p className="dose">{t.dose}</p>
          <ListaEsercizi elenco={eserciziPer(muscolo.id, t.id)} />
        </section>
      )}

      {t && t.id === 'allenamento' && (
        <section className="sezione">
          <div className="obiettivi" role="group" aria-label="Obiettivo">
            {Object.entries(prescrizioni).map(([id, p]) => (
              <button
                key={id}
                type="button"
                aria-pressed={obiettivo === id}
                onClick={() => setObiettivo(id)}
              >
                {p.nome}
              </button>
            ))}
          </div>
          <Prescrizione p={prescrizioni[obiettivo]} />
          <ListaEsercizi
            elenco={eserciziPer(muscolo.id, 'allenamento')}
            prescrizione={prescrizioni[obiettivo]}
          />
        </section>
      )}
    </>
  )
}
