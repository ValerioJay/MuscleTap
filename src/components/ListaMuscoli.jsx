import { useMemo } from 'react'
import { muscoli } from '../data/muscoli.js'
import { cercaMuscoli } from '../lib/ricerca.js'

export default function ListaMuscoli({ query, onQuery, onScegli }) {
  const risultati = useMemo(() => cercaMuscoli(query, muscoli), [query])

  return (
    <>
      <label className="ricerca">
        <span>Cerca un muscolo</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="es. dietro braccio, coscia, bicipite…"
        />
      </label>

      {risultati.length === 0 ? (
        <p className="vuoto">Nessun muscolo trovato per “{query}”.</p>
      ) : (
        <ul className="lista">
          {risultati.map(({ muscolo, corrispondenza }) => (
            <li key={muscolo.id}>
              <button type="button" className="voce" onClick={() => onScegli(muscolo)}>
                <strong>{muscolo.nome}</strong>
                <span className="zona">{muscolo.zona}</span>
                {corrispondenza && (
                  <small className="match">trovato con “{corrispondenza}”</small>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
