import { useState } from 'react'
import { formattaRecupero, prescrizioni } from '../data/prescrizioni.js'
import { useImpostazioni } from '../lib/impostazioni.js'
import { t } from '../i18n/index.js'

const intervallo = ([a, b], piu = false) => `${a}-${b}${piu ? '+' : ''}`

// La scelta resta valida passando da un muscolo o esercizio all'altro.
let obiettivoSalvato = null

export function useObiettivo() {
  const { livello } = useImpostazioni()
  // chi inizia parte da Resistenza (carichi più leggeri), l'esperto da Forza
  const [obiettivo, setObiettivo] = useState(obiettivoSalvato ?? (livello === 'principiante' ? 'resistenza' : 'forza'))
  const scegli = (id) => {
    obiettivoSalvato = id
    setObiettivo(id)
  }
  return [obiettivo, scegli]
}

// Forza o resistenza, con serie, ripetizioni, carico e recupero.
export default function Obiettivo({ obiettivo, onScegli }) {
  const { livello } = useImpostazioni()
  const p = prescrizioni[obiettivo]
  return (
    <>
      <div className="segmenti" role="group" aria-label={t('scheda.obiettivo')}>
        {Object.keys(prescrizioni).map((id) => (
          <button key={id} type="button" aria-pressed={obiettivo === id} onClick={() => onScegli(id)}>
            {t(`obiettivo.${id}`)}
          </button>
        ))}
      </div>
      <dl className="prescrizione">
        <div><dt>{t('presc.serie')}</dt><dd>{intervallo(p.serie)}</dd></div>
        <div><dt>{t('presc.ripetizioni')}</dt><dd>{intervallo(p.ripetizioni, p.ripetizioniPiu)}</dd></div>
        <div><dt>{t('presc.carico')}</dt><dd>{intervallo(p.percentuale1RM)}% 1RM</dd></div>
        <div><dt>{t('presc.recupero')}</dt><dd>{formattaRecupero(p.recuperoSec)}</dd></div>
      </dl>
      <p className="consiglio">
        <span aria-hidden="true">💡</span> {t(`consiglio.${livello}.${obiettivo}`)}
      </p>
    </>
  )
}
