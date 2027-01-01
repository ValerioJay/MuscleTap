import { useState } from 'react'
import { eserciziAttrezzo, filtraPerGruppo, gruppiDi } from '../data/attrezzi.js'
import { perId } from '../data/muscoli.js'
import { nomeAttrezzo, nomeMuscolo, t } from '../i18n/index.js'
import { useImpostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import DisegnoAttrezzo from './DisegnoAttrezzo.jsx'
import VoceEsercizio from './VoceEsercizio.jsx'

const PASSO = 20
// ricordato per ritrovare la stessa lista tornando indietro da un esercizio
let salvato = { chiave: '', quanti: PASSO }

// Tutti gli esercizi di un attrezzo, con filtro per gruppo muscolare.
export default function SchedaAttrezzo({ attrezzo: a, gruppo: richiesto }) {
  const { livello } = useImpostazioni()
  const [, ridisegna] = useState(0)
  const tutti = eserciziAttrezzo(a.id)
  const gruppi = gruppiDi(tutti)
  const gruppo = gruppi.some((g) => g.id === richiesto) ? richiesto : null
  const elenco = filtraPerGruppo(tutti, gruppo, livello)

  const chiave = `${a.id}/${gruppo ?? ''}`
  const quanti = salvato.chiave === chiave ? salvato.quanti : PASSO
  const restanti = elenco.length - quanti
  const mostraAltri = () => {
    salvato = { chiave, quanti: quanti + PASSO }
    ridisegna((n) => n + 1)
  }
  // cambiare filtro non riempie la cronologia
  const filtro = (id, nome, n) => (
    <button
      key={id ?? 'tutti'}
      type="button"
      className="filtro filtro-testo"
      aria-pressed={gruppo === id}
      onClick={() => vai(`attrezzo/${a.id}${id ? `/${id}` : ''}`, { sostituisci: true })}
    >
      {nome} <span className="filtro-conta">{n}</span>
    </button>
  )

  return (
    <>
      <section className="eroe-attrezzo">
        <DisegnoAttrezzo id={a.id} />
        <div>
          <h1 className="titolo">{nomeAttrezzo(a)}</h1>
          <p>{t(tutti.length === 1 ? 'attrezzi.uno' : 'attrezzi.quanti', { n: tutti.length })}</p>
        </div>
      </section>
      {gruppi.length > 1 && (
        <div className="filtri" role="group" aria-label={t('cerca.muscoli')}>
          {filtro(null, t('attrezzo.tutti'), tutti.length)}
          {gruppi.map((g) => filtro(g.id, nomeMuscolo(perId[g.id]), g.quanti))}
        </div>
      )}
      <ul className="lista">
        {elenco.slice(0, quanti).map((e) => <VoceEsercizio key={e.id} esercizio={e} />)}
      </ul>
      {restanti > 0 && (
        <button type="button" className="bottone secondario lista-altri" onClick={mostraAltri}>
          {t('lista.altri', { n: Math.min(PASSO, restanti) })}
        </button>
      )}
    </>
  )
}
