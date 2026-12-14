import { useEffect, useState } from 'react'
import {
  RIP_MAX_AFFIDABILI,
  arrotondaPeso,
  caricoPeso,
  converti,
  formattaIntervallo,
  formattaPeso,
  stimaMassimale,
} from '../lib/massimale.js'
import { useImpostazioni } from '../lib/impostazioni.js'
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

// I valori salvati ricordano la loro unità (i vecchi erano in kg):
// se l'utente cambia unità, il peso viene convertito.
function iniziali(idEsercizio, unita) {
  const v = leggi()[idEsercizio]
  if (!v) return { peso: '', rip: '', unita }
  const da = v.unita || 'kg'
  const n = Number(String(v.peso).replace(',', '.'))
  if (da === unita || !v.peso || !Number.isFinite(n)) return { ...v, unita }
  return { ...v, peso: String(arrotondaPeso(converti(n, da, unita), unita)), unita }
}

export default function CalcoloCarico({ idEsercizio, prescrizione }) {
  const { unita, lingua } = useImpostazioni()
  const [valori, setValori] = useState(() => iniziali(idEsercizio, unita))
  if (valori.unita !== unita) setValori(iniziali(idEsercizio, unita))
  useEffect(() => salva(idEsercizio, valori), [idEsercizio, valori])

  const massimale = stimaMassimale(String(valori.peso).replace(',', '.'), valori.rip)
  const aggiorna = (campo) => (e) => setValori((v) => ({ ...v, [campo]: e.target.value }))
  const carico = massimale ? caricoPeso(massimale, prescrizione.percentuale1RM, unita) : null

  return (
    <div className="calcolo">
      <p className="calcolo-titolo">{t('calc.domanda')}</p>
      <div className="campi">
        <label>
          <span>{t('calc.peso', { u: unita })}</span>
          <input
            inputMode="decimal"
            value={valori.peso}
            onChange={aggiorna('peso')}
            placeholder={t('calc.es', { n: unita === 'lb' ? 90 : 40 })}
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
            <strong>{formattaPeso(arrotondaPeso(massimale, unita), unita, lingua)}</strong>
          </div>
          <div>
            <small>{t('calc.carico', { obiettivo: t(`obiettivo.${prescrizione.id}`) })}</small>
            <strong>{formattaIntervallo(carico, unita, lingua)}</strong>
          </div>
          {Number(valori.rip) > RIP_MAX_AFFIDABILI && (
            <p className="avviso">
              {t('calc.avviso', { n: RIP_MAX_AFFIDABILI })}
            </p>
          )}
        </div>
      ) : (
        <p className="aiuto">{t('calc.aiuto', { u: unita })}</p>
      )}
    </div>
  )
}
