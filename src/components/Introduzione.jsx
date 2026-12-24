// Introduzione al primo avvio: 3 schermate e la scelta del livello.
import { motion } from 'motion/react'
import { useState } from 'react'
import { perId } from '../data/muscoli.js'
import { tipi } from '../data/prescrizioni.js'
import { t } from '../i18n/index.js'
import { NOMI_LINGUE } from '../i18n/testi.js'
import { LINGUE, LIVELLI, imposta, useImpostazioni } from '../lib/impostazioni.js'
import { SagomaZoom } from './Sagoma.jsx'

function Schermata1() {
  return (
    <>
      <h1>{t('intro.1.titolo')}</h1>
      <p>{t('intro.1.testo')}</p>
      <div className="intro-figura"><SagomaZoom muscolo={perId.pettorale} /></div>
    </>
  )
}

function Schermata2() {
  return (
    <>
      <h1>{t('intro.2.titolo')}</h1>
      <p>{t('intro.2.testo')}</p>
      <ol className="intro-passi">
        {tipi.map((x, i) => (
          <motion.li key={x.id} className={`tipo-${x.id}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07, duration: 0.25, ease: 'easeOut' }}>
            <i>{i + 1}</i> {t(`tipo.${x.id}`)}
          </motion.li>
        ))}
      </ol>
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
            <strong>{t(`livello.${l}.nome`)}</strong>
            {t(`livello.${l}.info`)}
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

      <div className="intro-corpo" key={passo} aria-label={t('intro.passo', { n: passo + 1 })} role="group">
        {passo === 0 && <Schermata1 />}
        {passo === 1 && <Schermata2 />}
        {passo === 2 && <Schermata3 livello={livello} />}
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
  )
}
