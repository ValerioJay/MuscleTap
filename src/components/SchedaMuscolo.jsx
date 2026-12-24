import { motion } from 'motion/react'
import { useState } from 'react'
import { FONTE_ANATOMIA } from '../data/anatomia.js'
import { ATTREZZATURE, categoriaAttrezzo, eserciziPer, eserciziSpecifici, ordinaPerLivello } from '../data/esercizi.js'
import { perId, sottoMuscoli } from '../data/muscoli.js'
import { formattaRecupero, prescrizioni, tipi } from '../data/prescrizioni.js'
import { imposta, useImpostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import Esercizio from './Esercizio.jsx'
import { IconaFreccia } from './Icone.jsx'
import { SagomaZoom, misuraNome } from './Sagoma.jsx'
import Segmenti from './Segmenti.jsx'
import { anatomiaDi, descrizioneMuscolo, nomeMuscolo, t as tr } from '../i18n/index.js'

const intervallo = ([a, b], piu = false) => `${a}-${b}${piu ? '+' : ''}`

function Prescrizione({ p }) {
  const [tempo, unita] = formattaRecupero(p.recuperoSec).split(' ')
  return (
    <dl className="prescrizione">
      <div><dt>{tr('presc.serie')}</dt><dd>{intervallo(p.serie)}</dd></div>
      <div><dt>{tr('presc.ripetizioni')}</dt><dd>{intervallo(p.ripetizioni, p.ripetizioniPiu)}</dd></div>
      <div><dt>{tr('presc.carico')}</dt><dd>{intervallo(p.percentuale1RM)}<small>%</small></dd></div>
      <div><dt>{tr('presc.recupero')}</dt><dd>{tempo} <small>{unita}</small></dd></div>
    </dl>
  )
}

let obiettivoSalvato = null
const PRIMI = 6

function Anatomia({ muscolo }) {
  const a = anatomiaDi(muscolo.id)
  if (!a) return null
  return (
    <details className="anatomia">
      <summary>{tr('anat.titolo')} <IconaFreccia /></summary>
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
  const [tutti, setTutti] = useState(false)
  const elenco = ordinaPerLivello(base, livello)
  const conta = Object.fromEntries(ATTREZZATURE.map((a) => [a, a === 'tutti' ? elenco.length : elenco.filter((e) => categoriaAttrezzo(e) === a).length]))
  const filtrati = attrezzo === 'tutti' ? elenco : elenco.filter((e) => categoriaAttrezzo(e) === attrezzo)
  const visibili = tutti ? filtrati : filtrati.slice(0, PRIMI)
  const categorie = ATTREZZATURE.filter((a) => a !== 'tutti' && conta[a] > 0).length
  const scegli = (id) => {
    imposta('attrezzo', id)
    setTutti(false)
  }
  return (
    <>
      {(categorie > 1 || attrezzo !== 'tutti') && (
        <div className="scorri" role="group" aria-label={tr('lista.attrezzatura')}>
          {ATTREZZATURE.filter((a) => conta[a] > 0 || a === attrezzo).map((a) => (
            <button key={a} type="button" className="chip" aria-pressed={attrezzo === a} onClick={() => scegli(a)}>
              {tr(`attrezzo.${a}`)}<span>{conta[a]}</span>
            </button>
          ))}
        </div>
      )}
      {filtrati.length === 0 && <p className="nota">{tr('lista.nessuno')}</p>}
      <ul className="esercizi">
        {visibili.map((e) => (
          <Esercizio key={e.id} esercizio={e} prescrizione={prescrizione} daNascondere={daNascondere} />
        ))}
      </ul>
      {!tutti && filtrati.length > PRIMI && (
        <button type="button" className="bottone secondario" onClick={() => setTutti(true)}>
          {tr('lista.altri', { n: filtrati.length - PRIMI })}
        </button>
      )}
    </>
  )
}

export default function SchedaMuscolo({ muscolo, tipo }) {
  const { livello } = useImpostazioni()
  // chi inizia parte da Resistenza (carichi più leggeri), l'esperto da Forza
  const [obiettivo, setObiettivo] = useState(obiettivoSalvato ?? (livello === 'principiante' ? 'resistenza' : 'forza'))
  const padre = muscolo.gruppoPadre && perId[muscolo.gruppoPadre]
  const parti = padre ? sottoMuscoli(padre.id).filter((m) => m.id !== muscolo.id) : sottoMuscoli(muscolo.id)
  const nome = nomeMuscolo(muscolo)
  // senza tipo nell'indirizzo si parte dal primo passo della seduta
  const t = tipi.find((x) => x.id === tipo) ?? tipi[0]
  const elenco = eserciziPer(muscolo.id, t.id)
  const diGruppo = padre && eserciziSpecifici(muscolo.id, t.id).length === 0
  const prescrizione = t.id === 'allenamento' ? prescrizioni[obiettivo] : null
  const dopo = tipi[tipi.indexOf(t) + 1]

  const scegliTipo = (id) => {
    // cambiare tipo non riempie la cronologia: "indietro" torna alla pagina prima
    vai(`muscolo/${muscolo.id}/${id}`, { sostituisci: true })
    requestAnimationFrame(() => document.getElementById('esercizi')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  const scegliObiettivo = (id) => {
    obiettivoSalvato = id
    setObiettivo(id)
  }

  return (
    <div className="scheda">
      <section className="campo eroe">
        <div className="eroe-dentro">
          <h1 {...misuraNome(nome)}>{nome}</h1>
          {padre && (
            <button type="button" className="eroe-padre" onClick={() => vai(`muscolo/${padre.id}`)}>
              {tr('scheda.parteDi', { nome: nomeMuscolo(padre) })}
            </button>
          )}
        </div>
        <SagomaZoom muscolo={muscolo} className="eroe-zoom" />
      </section>

      <div className="colonna">
        <p className="eroe-descrizione">{descrizioneMuscolo(muscolo)}</p>
        <Anatomia muscolo={muscolo} />

        {parti.length > 0 && (
          <section>
            <h2 className="etichetta">{tr(padre ? 'scheda.altreParti' : 'scheda.parti')}</h2>
            <ul className="scorri">
              {parti.map((m) => (
                <li key={m.id}>
                  <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>{nomeMuscolo(m)}</button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="seduta">
          <div className="dischi" role="group" aria-label={tr('scheda.tipo')}>
            {tipi.map((x, i) => (
              <button key={x.id} type="button" className={`tipo-${x.id}`} aria-pressed={t === x} aria-label={tr(`tipo.${x.id}`)} onClick={() => scegliTipo(x.id)}>
                <span>
                  <motion.i initial={false} animate={{ scaleY: t === x ? 1 : 0.6 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
                    <motion.b initial={false} animate={{ scaleY: t === x ? 1 : 1 / 0.6 }} transition={{ duration: 0.2, ease: 'easeOut' }}>{i + 1}</motion.b>
                  </motion.i>
                </span>
                {tr(`tipo.${x.id}.breve`)}
              </button>
            ))}
          </div>
        </div>

        <section className="sezione" id="esercizi">
          <h2>{tr(`tipo.${t.id}`)}</h2>
          {prescrizione ? (
            <>
              <Segmenti voci={Object.keys(prescrizioni)} valore={obiettivo} onScegli={scegliObiettivo} nome={(id) => tr(`obiettivo.${id}`)} etichetta={tr('scheda.obiettivo')} />
              <Prescrizione p={prescrizione} />
              <p>{tr(`consiglio.${livello}.${obiettivo}`)}</p>
            </>
          ) : (
            <p>{tr(`tipo.${t.id}.dose`)}</p>
          )}
          {diGruppo && <p>{tr('scheda.diGruppo', { nome: nomeMuscolo(padre) })}</p>}
          <ListaEsercizi key={t.id} elenco={elenco} prescrizione={prescrizione} daNascondere={[muscolo.id, muscolo.gruppoPadre]} />
          {dopo ? (
            <button type="button" className="bottone avanti" onClick={() => scegliTipo(dopo.id)}>
              {tr('scheda.poi', { nome: tr(`tipo.${dopo.id}`) })} <IconaFreccia />
            </button>
          ) : (
            <p className="fine">{tr('scheda.fine')}</p>
          )}
        </section>
      </div>
    </div>
  )
}
