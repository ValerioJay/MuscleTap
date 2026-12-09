import { useState } from 'react'
import { eserciziPer, eserciziSpecifici } from '../data/esercizi.js'
import { perId, sottoMuscoli } from '../data/muscoli.js'
import { formattaRecupero, prescrizioni, tipi } from '../data/prescrizioni.js'
import { alternaMuscolo, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import Esercizio from './Esercizio.jsx'
import { IconaStella } from './Icone.jsx'
import { SagomaMini } from './Sagoma.jsx'

const intervallo = ([a, b], piu = false) => `${a}-${b}${piu ? '+' : ''}`

const ICONE = {
  riscaldamento: '🔥',
  'stretching-dinamico': '🔄',
  allenamento: '🏋️',
  'stretching-statico': '🧘',
}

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

let obiettivoSalvato = 'forza'

export default function SchedaMuscolo({ muscolo, tipo }) {
  const [obiettivo, setObiettivo] = useState(obiettivoSalvato)
  const { muscoli: preferiti } = useArchivio()
  const preferito = preferiti.includes(muscolo.id)
  const padre = muscolo.gruppoPadre && perId[muscolo.gruppoPadre]
  const parti = padre ? sottoMuscoli(padre.id).filter((m) => m.id !== muscolo.id) : sottoMuscoli(muscolo.id)
  const t = tipi.find((x) => x.id === tipo)
  const elenco = t ? eserciziPer(muscolo.id, t.id) : []
  const diGruppo = t && padre && eserciziSpecifici(muscolo.id, t.id).length === 0
  const prescrizione = t?.id === 'allenamento' ? prescrizioni[obiettivo] : null

  const scegliTipo = (id) => {
    // cambiare tipo non riempie la cronologia: "indietro" torna alla pagina prima
    vai(`muscolo/${muscolo.id}/${id}`, { sostituisci: true })
    requestAnimationFrame(() =>
      document.getElementById('esercizi')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }
  const scegliObiettivo = (id) => {
    obiettivoSalvato = id
    setObiettivo(id)
  }

  return (
    <>
      <section className="eroe">
        <SagomaMini muscolo={muscolo} />
        <div className="eroe-testo">
          {padre ? (
            <button type="button" className="eroe-padre" onClick={() => vai(`muscolo/${padre.id}`)}>
              Parte di: {padre.nome} ›
            </button>
          ) : (
            <p className="eroe-zona">{muscolo.zona === 'fronte' ? 'Davanti' : 'Dietro'}</p>
          )}
          <h1>{muscolo.nome}</h1>
          <p className="eroe-descrizione">{muscolo.descrizione}</p>
        </div>
        <button
          type="button"
          className={preferito ? 'stella attiva eroe-stella' : 'stella eroe-stella'}
          aria-pressed={preferito}
          aria-label={preferito ? 'Togli dai preferiti' : 'Salva nei preferiti'}
          onClick={() => alternaMuscolo(muscolo.id)}
        >
          <IconaStella piena={preferito} />
        </button>
      </section>

      {parti.length > 0 && (
        <section className="parti">
          <h2 className="etichetta">{padre ? 'Altre parti' : 'Parti del muscolo'}</h2>
          <ul className="chip-riga">
            {parti.map((m) => (
              <li key={m.id}>
                <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
                  {m.nome}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="domanda">Cosa vuoi fare?</h2>
      <p className="sotto">Segui l’ordine da 1 a 4 per una seduta completa.</p>
      <div className="scelte" role="group" aria-label="Tipo di esercizio">
        {tipi.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className={`scelta tipo-${x.id}`}
            aria-pressed={tipo === x.id}
            onClick={() => scegliTipo(x.id)}
          >
            <span className="scelta-testa">
              <span className="icona" aria-hidden="true">{ICONE[x.id]}</span>
              <span className="passo">{i + 1}</span>
            </span>
            <strong>{x.nome}</strong>
            <small>{x.descrizione}</small>
          </button>
        ))}
      </div>

      {t && (
        <section className={`sezione tipo-${t.id}`} id="esercizi">
          <h2 className="sezione-titolo">
            <span aria-hidden="true">{ICONE[t.id]}</span> {t.nome}
          </h2>
          {prescrizione ? (
            <>
              <div className="segmenti" role="group" aria-label="Obiettivo">
                {Object.entries(prescrizioni).map(([id, p]) => (
                  <button key={id} type="button" aria-pressed={obiettivo === id} onClick={() => scegliObiettivo(id)}>
                    {p.nome}
                  </button>
                ))}
              </div>
              <Prescrizione p={prescrizione} />
            </>
          ) : (
            <p className="dose">{t.dose}</p>
          )}
          {diGruppo && (
            <p className="nota">Esercizi per tutto il {padre.nome.toLowerCase()}: valgono anche per questa parte.</p>
          )}
          <ul className="esercizi">
            {elenco.map((e, i) => (
              <Esercizio
                key={e.id}
                esercizio={e}
                numero={i + 1}
                prescrizione={prescrizione}
                daNascondere={[muscolo.id, muscolo.gruppoPadre]}
              />
            ))}
          </ul>
          <NavTipo tipo={t.id} onScegli={scegliTipo} />
        </section>
      )}
    </>
  )
}

// In fondo alla lista: passa al tipo successivo della seduta.
function NavTipo({ tipo, onScegli }) {
  const i = tipi.findIndex((x) => x.id === tipo)
  const dopo = tipi[i + 1]
  if (!dopo) return <p className="fine">Seduta completa. Ottimo lavoro! 💪</p>
  return (
    <button type="button" className="bottone avanti" onClick={() => onScegli(dopo.id)}>
      Poi: {i + 2}. {dopo.nome} ›
    </button>
  )
}
