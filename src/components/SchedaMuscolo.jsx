import { useState } from 'react'
import { eserciziPer } from '../data/esercizi.js'
import CalcoloCarico from './CalcoloCarico.jsx'
import { SagomaMini } from './Sagoma.jsx'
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
      {elenco.map((e, i) => (
        <li key={e.id}>
          <div className="esercizio-testa">
            <span className="numero" aria-hidden="true">{i + 1}</span>
            <h3>{e.nome}</h3>
          </div>
          <p>{e.istruzioni}</p>
          <span className="pillola">{e.attrezzatura}</span>
          {prescrizione && <CalcoloCarico idEsercizio={e.id} prescrizione={prescrizione} />}
        </li>
      ))}
    </ul>
  )
}

const ICONE = {
  riscaldamento: '🔥',
  'stretching-dinamico': '🔄',
  'stretching-statico': '🧘',
  allenamento: '🏋️',
}

export default function SchedaMuscolo({ muscolo }) {
  const [tipo, setTipo] = useState(null)
  const [obiettivo, setObiettivo] = useState('forza')
  const t = tipi.find((x) => x.id === tipo)
  const scegliTipo = (id) => {
    setTipo(id)
    // porta in vista gli esercizi sul telefono
    requestAnimationFrame(() =>
      document.getElementById('esercizi')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  return (
    <>
      <section className="eroe">
        <SagomaMini muscolo={muscolo} />
        <div>
          <p className="eroe-zona">{muscolo.zona === 'fronte' ? 'Vista frontale' : 'Vista posteriore'}</p>
          <h1>{muscolo.nome}</h1>
          <p className="eroe-sinonimi">Detto anche: {muscolo.sinonimi.slice(0, 3).join(', ')}</p>
        </div>
      </section>

      <h2 className="domanda">Cosa vuoi fare?</h2>

      <div className="scelte" role="group" aria-label="Tipo di esercizio">
        {tipi.map((x) => (
          <button
            key={x.id}
            type="button"
            className="scelta"
            aria-pressed={tipo === x.id}
            onClick={() => scegliTipo(x.id)}
          >
            <span className="icona" aria-hidden="true">{ICONE[x.id]}</span>
            <strong>{x.nome}</strong>
            <small>{x.descrizione}</small>
          </button>
        ))}
      </div>

      {t && t.id !== 'allenamento' && (
        <section className="sezione" id="esercizi">
          <p className="dose">{t.dose}</p>
          <ListaEsercizi elenco={eserciziPer(muscolo.id, t.id)} />
        </section>
      )}

      {t && t.id === 'allenamento' && (
        <section className="sezione" id="esercizi">
          <div className="segmenti" role="group" aria-label="Obiettivo">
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
