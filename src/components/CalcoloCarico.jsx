import { useEffect, useState } from 'react'
import {
  RIP_MAX_AFFIDABILI,
  caricoKg,
  formattaKg,
  stimaMassimale,
  arrotonda,
} from '../lib/massimale.js'
import { t } from '../i18n/index.js'

const CHIAVE = 'musclebignami:massimali'

function leggi() {
  try {
    return JSON.parse(localStorage.getItem(CHIAVE)) || {}
  } catch {
    return {}
  }
}

function salva(idEsercizio, valori) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify({ ...leggi(), [idEsercizio]: valori }))
  } catch {
    // archiviazione non disponibile: i valori restano solo in questa sessione
  }
}

export default function CalcoloCarico({ idEsercizio, prescrizione }) {
  const [valori, setValori] = useState(() => leggi()[idEsercizio] || { peso: '', rip: '' })
  useEffect(() => salva(idEsercizio, valori), [idEsercizio, valori])

  const massimale = stimaMassimale(valori.peso.replace(',', '.'), valori.rip)
  const aggiorna = (campo) => (e) => setValori((v) => ({ ...v, [campo]: e.target.value }))
  const [min, max] = massimale ? caricoKg(massimale, prescrizione.percentuale1RM) : []

  return (
    <div className="calcolo">
      <p className="calcolo-titolo">{t('calc.domanda')}</p>
      <div className="campi">
        <label>
          <span>{t('calc.peso')}</span>
          <input
            inputMode="decimal"
            value={valori.peso}
            onChange={aggiorna('peso')}
            placeholder={t('calc.es', { n: 40 })}
          />
        </label>
        <label>
          <span>{t('calc.rip')}</span>
          <input
            inputMode="numeric"
            value={valori.rip}
            onChange={aggiorna('rip')}
            placeholder={t('calc.es', { n: 8 })}
          />
        </label>
      </div>
      {massimale ? (
        <div className="risultato">
          <div>
            <small>{t('calc.massimale')}</small>
            <strong>{formattaKg(arrotonda(massimale))}</strong>
          </div>
          <div>
            <small>{t('calc.carico', { obiettivo: t(`obiettivo.${prescrizione.id}`) })}</small>
            <strong>
              {min === max ? formattaKg(min) : `${String(min).replace('.', ',')}-${formattaKg(max)}`}
            </strong>
          </div>
          {Number(valori.rip) > RIP_MAX_AFFIDABILI && (
            <p className="avviso">
              {t('calc.avviso', { n: RIP_MAX_AFFIDABILI })}
            </p>
          )}
        </div>
      ) : (
        <p className="aiuto">{t('calc.aiuto')}</p>
      )}
    </div>
  )
}
