import { useEffect, useState } from 'react'
import {
  RIP_MAX_AFFIDABILI,
  caricoKg,
  formattaKg,
  stimaMassimale,
  arrotonda,
} from '../lib/massimale.js'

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
      <p className="calcolo-titolo">Quanto hai sollevato l’ultima volta?</p>
      <div className="campi">
        <label>
          <span>Peso (kg)</span>
          <input
            inputMode="decimal"
            value={valori.peso}
            onChange={aggiorna('peso')}
            placeholder="es. 40"
          />
        </label>
        <label>
          <span>Ripetizioni</span>
          <input
            inputMode="numeric"
            value={valori.rip}
            onChange={aggiorna('rip')}
            placeholder="es. 8"
          />
        </label>
      </div>
      {massimale ? (
        <div className="risultato">
          <div>
            <small>Massimale stimato</small>
            <strong>{formattaKg(arrotonda(massimale))}</strong>
          </div>
          <div>
            <small>Carico {prescrizione.nome.toLowerCase()}</small>
            <strong>
              {min === max ? formattaKg(min) : `${String(min).replace('.', ',')}-${formattaKg(max)}`}
            </strong>
          </div>
          {Number(valori.rip) > RIP_MAX_AFFIDABILI && (
            <p className="avviso">
              Oltre {RIP_MAX_AFFIDABILI} ripetizioni la stima è meno precisa: prova con un peso
              più alto.
            </p>
          )}
        </div>
      ) : (
        <p className="aiuto">Inserisci peso e ripetizioni per vedere il carico in kg.</p>
      )}
    </div>
  )
}
