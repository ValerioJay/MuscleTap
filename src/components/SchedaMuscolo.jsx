import { useState } from 'react'
import { FONTE_ANATOMIA } from '../data/anatomia.js'
import { ATTREZZATURE, categoriaAttrezzo, eserciziPer, eserciziSpecifici, ordinaPerLivello } from '../data/esercizi.js'
import { perId, sottoMuscoli } from '../data/muscoli.js'
import { formattaRecupero, prescrizioni, tipi } from '../data/prescrizioni.js'
import { alternaMuscolo, useArchivio } from '../lib/archivio.js'
import { imposta, useImpostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import Esercizio from './Esercizio.jsx'
import { IconaBilanciere, IconaCorpoLibero, IconaMacchine, IconaManubri, IconaStella, IconaTutti } from './Icone.jsx'
import { SagomaMini } from './Sagoma.jsx'
import { anatomiaDi, descrizioneMuscolo, nomeMuscolo, t as tr } from '../i18n/index.js'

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
      <div><dt>{tr('presc.serie')}</dt><dd>{intervallo(p.serie)}</dd></div>
      <div><dt>{tr('presc.ripetizioni')}</dt><dd>{intervallo(p.ripetizioni, p.ripetizioniPiu)}</dd></div>
      <div><dt>{tr('presc.carico')}</dt><dd>{intervallo(p.percentuale1RM)}% 1RM</dd></div>
      <div><dt>{tr('presc.recupero')}</dt><dd>{formattaRecupero(p.recuperoSec)}</dd></div>
    </dl>
  )
}

let obiettivoSalvato = null
const PRIMI = 6
const ALTRI = 20 // quanti se ne aggiungono a ogni tocco: alcuni gruppi ne hanno più di 100

function Anatomia({ muscolo }) {
  const a = anatomiaDi(muscolo.id)
  if (!a) return null
  return (
    <details className="anatomia">
      <summary>{tr('anat.titolo')}</summary>
      <dl>
        <div><dt>{tr('anat.azione')}</dt><dd>{a.azione}</dd></div>
        <div><dt>{tr('anat.origine')}</dt><dd>{a.origine}</dd></div>
        <div><dt>{tr('anat.inserzione')}</dt><dd>{a.inserzione}</dd></div>
      </dl>
      <p className="fonte">
        {tr('anat.fonte')} <a href={FONTE_ANATOMIA.url} target="_blank" rel="noreferrer">{FONTE_ANATOMIA.testo}</a>
      </p>
    </details>
  )
}

function ListaEsercizi({ elenco: base, prescrizione, daNascondere }) {
  // filtro e livello sono salvati nelle impostazioni: valgono per tutti i muscoli
  const { attrezzo, livello } = useImpostazioni()
  const [quanti, setQuanti] = useState(PRIMI)
  const elenco = ordinaPerLivello(base, livello)
  const conta = Object.fromEntries(ATTREZZATURE.map((a) => [a, a === 'tutti' ? elenco.length : elenco.filter((e) => categoriaAttrezzo(e) === a).length]))
  const filtrati = attrezzo === 'tutti' ? elenco : elenco.filter((e) => categoriaAttrezzo(e) === attrezzo)
  const visibili = filtrati.slice(0, quanti)
  const restanti = filtrati.length - visibili.length
  const categorie = ATTREZZATURE.filter((a) => a !== 'tutti' && conta[a] > 0).length
  const scegli = (id) => {
    imposta('attrezzo', id)
    setQuanti(PRIMI)
  }
  return (
    <>
      {(categorie > 1 || attrezzo !== 'tutti') && (
        <div className="filtri" role="group" aria-label={tr('lista.attrezzatura')}>
          {ATTREZZATURE.filter((a) => conta[a] > 0 || a === attrezzo).map((a) => {
            const Icona = ICONE_ATTREZZO[a]
            return (
              <button key={a} type="button" className="filtro" aria-pressed={attrezzo === a} onClick={() => scegli(a)}>
                <Icona />
                {tr(`attrezzo.${a}`)} <span className="filtro-conta">{conta[a]}</span>
              </button>
            )
          })}
        </div>
      )}
      {filtrati.length === 0 && <p className="nota">{tr('lista.nessuno')}</p>}
      <ul className="esercizi">
        {visibili.map((e, i) => (
          <Esercizio key={e.id} esercizio={e} numero={i + 1} prescrizione={prescrizione} daNascondere={daNascondere} />
        ))}
      </ul>
      {restanti > 0 && (
        <button type="button" className="bottone secondario" onClick={() => setQuanti(quanti + ALTRI)}>
          {tr('lista.altri', { n: Math.min(ALTRI, restanti) })}
        </button>
      )}
    </>
  )
}

const ICONE_ATTREZZO = { tutti: IconaTutti, corpo: IconaCorpoLibero, manubri: IconaManubri, bilanciere: IconaBilanciere, macchine: IconaMacchine }

export default function SchedaMuscolo({ muscolo, tipo }) {
  const { livello } = useImpostazioni()
  // chi inizia parte da Resistenza (carichi più leggeri), l'esperto da Forza
  const [obiettivo, setObiettivo] = useState(obiettivoSalvato ?? (livello === 'principiante' ? 'resistenza' : 'forza'))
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
              {tr('scheda.parteDi', { nome: nomeMuscolo(padre) })}
            </button>
          ) : (
            <p className="eroe-zona">{tr(muscolo.zona === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}</p>
          )}
          <h1>{nomeMuscolo(muscolo)}</h1>
          <p className="eroe-descrizione">{descrizioneMuscolo(muscolo)}</p>
        </div>
        <button
          type="button"
          className={preferito ? 'stella attiva eroe-stella' : 'stella eroe-stella'}
          aria-pressed={preferito}
          aria-label={tr(preferito ? 'scheda.togliPref' : 'scheda.salvaPref')}
          onClick={() => alternaMuscolo(muscolo.id)}
        >
          <IconaStella piena={preferito} />
        </button>
      </section>

      <Anatomia muscolo={muscolo} />

      {parti.length > 0 && (
        <section className="parti">
          <h2 className="etichetta">{tr(padre ? 'scheda.altreParti' : 'scheda.parti')}</h2>
          <ul className="chip-riga">
            {parti.map((m) => (
              <li key={m.id}>
                <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
                  {nomeMuscolo(m)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="domanda">{tr('scheda.cosaFare')}</h2>
      <p className="sotto">{tr('scheda.ordine')}</p>
      <div className="scelte" role="group" aria-label={tr('scheda.tipo')}>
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
            <strong>{tr(`tipo.${x.id}`)}</strong>
            <small>{tr(`tipo.${x.id}.descrizione`)}</small>
          </button>
        ))}
      </div>

      {t && (
        <section className={`sezione tipo-${t.id}`} id="esercizi">
          <h2 className="sezione-titolo">
            <span aria-hidden="true">{ICONE[t.id]}</span> {tr(`tipo.${t.id}`)}
          </h2>
          {prescrizione ? (
            <>
              <div className="segmenti" role="group" aria-label={tr('scheda.obiettivo')}>
                {Object.keys(prescrizioni).map((id) => (
                  <button key={id} type="button" aria-pressed={obiettivo === id} onClick={() => scegliObiettivo(id)}>
                    {tr(`obiettivo.${id}`)}
                  </button>
                ))}
              </div>
              <Prescrizione p={prescrizione} />
              <p className="consiglio">
                <span aria-hidden="true">💡</span> {tr(`consiglio.${livello}.${obiettivo}`)}
              </p>
            </>
          ) : (
            <p className="dose">{tr(`tipo.${t.id}.dose`)}</p>
          )}
          {diGruppo && (
            <p className="nota">{tr('scheda.diGruppo', { nome: nomeMuscolo(padre) })}</p>
          )}
          <ListaEsercizi
            key={t.id}
            elenco={elenco}
            prescrizione={prescrizione}
            daNascondere={[muscolo.id, muscolo.gruppoPadre]}
          />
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
  if (!dopo) return <p className="fine">{tr('scheda.fine')}</p>
  return (
    <button type="button" className="bottone avanti" onClick={() => onScegli(dopo.id)}>
      {tr('scheda.poi', { n: i + 2, nome: tr(`tipo.${dopo.id}`) })}
    </button>
  )
}
