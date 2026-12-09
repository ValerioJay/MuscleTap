import { useMemo, useState } from 'react'
import { gruppi, muscoli, perId, sottoMuscoli } from '../data/muscoli.js'
import { cercaMuscoli } from '../lib/ricerca.js'
import { vai } from '../lib/rotta.js'
import { IconaFreccia } from './Icone.jsx'

let querySalvata = ''

function Voce({ muscolo, nota }) {
  const padre = muscolo.gruppoPadre && perId[muscolo.gruppoPadre]
  const parti = !muscolo.gruppoPadre ? sottoMuscoli(muscolo.id).length : 0
  return (
    <li>
      <button type="button" className="voce" onClick={() => vai(`muscolo/${muscolo.id}`)}>
        <span className="voce-testo">
          <strong>{muscolo.nome}</strong>
          <small>
            {padre ? `Parte di: ${padre.nome}` : parti ? `${parti} parti` : muscolo.zona === 'fronte' ? 'Davanti' : 'Dietro'}
            {nota && ` · trovato con “${nota}”`}
          </small>
        </span>
        <IconaFreccia />
      </button>
    </li>
  )
}

export default function ListaMuscoli() {
  const [query, setQuery] = useState(querySalvata)
  const risultati = useMemo(() => (query.trim() ? cercaMuscoli(query, muscoli) : null), [query])
  const cambia = (v) => {
    querySalvata = v
    setQuery(v)
  }

  return (
    <>
      <h1 className="titolo">Cerca un muscolo</h1>
      <label className="ricerca">
        <span className="nascosto">Cerca un muscolo</span>
        <input
          type="search"
          value={query}
          onChange={(e) => cambia(e.target.value)}
          placeholder="es. dietro coscia, petto, schiena…"
          enterKeyHint="search"
        />
      </label>

      {risultati === null ? (
        <>
          {['fronte', 'retro'].map((z) => (
            <section key={z}>
              <h2 className="etichetta">{z === 'fronte' ? 'Davanti' : 'Dietro'}</h2>
              <ul className="lista">
                {gruppi
                  .filter((m) => m.zona === z)
                  .sort((a, b) => a.nome.localeCompare(b.nome))
                  .map((m) => (
                    <Voce key={m.id} muscolo={m} />
                  ))}
              </ul>
            </section>
          ))}
        </>
      ) : risultati.length === 0 ? (
        <p className="vuoto">Nessun muscolo trovato per “{query}”. Prova con parole semplici, come “spalla” o “coscia”.</p>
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
