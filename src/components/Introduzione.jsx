// Introduzione al primo avvio: 3 schermate e la scelta del livello.
import { useState } from 'react'
import { perId } from '../data/muscoli.js'
import { tipi } from '../data/prescrizioni.js'
import { t } from '../i18n/index.js'
import { NOMI_LINGUE } from '../i18n/testi.js'
import { LINGUE, LIVELLI, imposta, useImpostazioni } from '../lib/impostazioni.js'
import { SagomaMini } from './Sagoma.jsx'

const ICONE_TIPO = {
  riscaldamento: '🔥',
  'stretching-dinamico': '🔄',
  allenamento: '🏋️',
  'stretching-statico': '🧘',
}
const ICONE_LIVELLO = { principiante: '🌱', esperto: '🔥' }

function Schermata1() {
  return (
    <>
      <div className="intro-figura intro-sagome" aria-hidden="true">
        <SagomaMini muscolo={perId.pettorale} />
        <SagomaMini muscolo={perId.dorsale} />
      </div>
      <h1>{t('intro.1.titolo')}</h1>
      <p>{t('intro.1.testo')}</p>
    </>
  )
}

function Schermata2() {
  return (
    <>
      <ol className="intro-figura intro-passi">
        {tipi.map((x, i) => (
          <li key={x.id} className={`tipo-${x.id}`} style={{ '--i': i }}>
            <span className="intro-passo-icona" aria-hidden="true">{ICONE_TIPO[x.id]}</span>
            <span>
              <small>{i + 1}</small> {t(`tipo.${x.id}`)}
            </span>
          </li>
        ))}
      </ol>
      <h1>{t('intro.2.titolo')}</h1>
      <p>{t('intro.2.testo')}</p>
    </>
  )
}

function Schermata3({ livello }) {
  return (
    <>
      <h1>{t('intro.3.titolo')}</h1>
      <p>{t('intro.3.testo')}</p>
      <div className="livelli" role="radiogroup" aria-label={t('imp.livello')}>
        {LIVELLI.map((l) => (
          <button key={l} type="button" role="radio" aria-checked={livello === l} className="livello" onClick={() => imposta('livello', l)}>
            <span className="livello-icona" aria-hidden="true">{ICONE_LIVELLO[l]}</span>
            <span className="livello-testo">
              <strong>{t(`livello.${l}.nome`)}</strong>
              <small>{t(`livello.${l}.info`)}</small>
            </span>
          </button>
        ))}
      </div>
    </>
  )
}

export default function Introduzione() {
  const { livello, lingua } = useImpostazioni()
  const [passo, setPasso] = useState(0)
  const fine = () => {
    imposta('introVista', true)
    window.scrollTo(0, 0)
  }
  const ultima = passo === 2

  return (
    <div className="intro">
      <div className="intro-alto">
        <div className="intro-lingua" role="radiogroup" aria-label={t('imp.lingua')}>
          {LINGUE.map((l) => (
            <button key={l} type="button" role="radio" aria-checked={lingua === l} onClick={() => imposta('lingua', l)} title={NOMI_LINGUE[l]}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        {!ultima && (
          <button type="button" className="link" onClick={() => setPasso(2)}>
            {t('intro.salta')}
          </button>
        )}
      </div>

      <div className="intro-corpo" key={passo}>
        {passo === 0 && <Schermata1 />}
        {passo === 1 && <Schermata2 />}
        {passo === 2 && <Schermata3 livello={livello} />}
      </div>

      <div className="intro-basso">
        <div className="punti" aria-label={t('intro.passo', { n: passo + 1 })}>
          {[0, 1, 2].map((i) => (
            <i key={i} className={i === passo ? 'attivo' : undefined} />
          ))}
        </div>
        <div className="intro-bottoni">
          {passo > 0 && (
            <button type="button" className="bottone secondario" onClick={() => setPasso(passo - 1)}>
              {t('indietro')}
            </button>
          )}
          <button type="button" className="bottone" onClick={ultima ? fine : () => setPasso(passo + 1)}>
            {t(ultima ? 'intro.inizia' : 'intro.avanti')}
          </button>
        </div>
      </div>
    </div>
  )
}
