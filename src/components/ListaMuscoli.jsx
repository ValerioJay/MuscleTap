import { useMemo, useState } from 'react'
import { gruppi, muscoli, perId, sottoMuscoli } from '../data/muscoli.js'
import { cercaMuscoli } from '../lib/ricerca.js'
import { useImpostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import { IconaFreccia } from './Icone.jsx'
import { confrontaNomi, nomeMuscolo, sinonimiMuscolo, t } from '../i18n/index.js'

let querySalvata = ''

function Voce({ muscolo, nota }) {
  const padre = muscolo.gruppoPadre && perId[muscolo.gruppoPadre]
  const parti = !muscolo.gruppoPadre ? sottoMuscoli(muscolo.id).length : 0
  return (
    <li>
      <button type="button" className="voce" onClick={() => vai(`muscolo/${muscolo.id}`)}>
        <span className="voce-testo">
          <strong>{nomeMuscolo(muscolo)}</strong>
          <small>
            {padre ? t('scheda.parteDi', { nome: nomeMuscolo(padre) }).replace(' ›', '') : parti ? t('cerca.parti', { n: parti }) : t(muscolo.zona === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}
            {nota && ` · ${t('cerca.trovato', { nota })}`}
          </small>
        </span>
        <IconaFreccia />
      </button>
    </li>
  )
}

export default function ListaMuscoli() {
  const [query, setQuery] = useState(querySalvata)
  const lingua = useImpostazioni().lingua
  const risultati = useMemo(() => {
    if (!query.trim()) return null
    // cerca sui nomi e sinonimi nella lingua scelta, poi torna ai muscoli originali
    const tradotti = muscoli.map((m) => ({ id: m.id, nome: nomeMuscolo(m), sinonimi: sinonimiMuscolo(m) }))
    return cercaMuscoli(query, tradotti).map((r) => ({ ...r, muscolo: perId[r.muscolo.id] }))
  }, [query, lingua])
  const cambia = (v) => {
    querySalvata = v
    setQuery(v)
  }

  return (
    <>
      <h1 className="titolo">{t('cerca.titolo')}</h1>
      <label className="ricerca">
        <span className="nascosto">{t('cerca.titolo')}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => cambia(e.target.value)}
          placeholder={t('cerca.placeholder')}
          enterKeyHint="search"
        />
      </label>

      {risultati === null ? (
        <>
          {['fronte', 'retro'].map((z) => (
            <section key={z}>
              <h2 className="etichetta">{t(z === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}</h2>
              <ul className="lista">
                {gruppi
                  .filter((m) => m.zona === z)
                  .sort(confrontaNomi)
                  .map((m) => (
                    <Voce key={m.id} muscolo={m} />
                  ))}
              </ul>
            </section>
          ))}
        </>
      ) : risultati.length === 0 ? (
        <p className="vuoto">{t('cerca.nessuno', { q: query })}</p>
      ) : (
        <ul className="lista">
          {risultati.map(({ muscolo, corrispondenza }) => (
            <Voce key={muscolo.id} muscolo={muscolo} nota={corrispondenza} />
          ))}
        </ul>
      )}
    </>
  )
}
