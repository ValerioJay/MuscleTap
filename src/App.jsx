import { useMemo, useState } from 'react'
import { muscoli } from './data/muscoli.js'
import { cercaMuscoli } from './lib/ricerca.js'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const risultati = useMemo(() => cercaMuscoli(query, muscoli), [query])

  return (
    <main className="app">
      <h1>MuscleBignami</h1>
      <label className="ricerca">
        <span>Cerca un muscolo</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="es. dietro braccio, coscia, bicipite…"
          autoFocus
        />
      </label>

      {risultati.length === 0 ? (
        <p className="vuoto">Nessun muscolo trovato per “{query}”.</p>
      ) : (
        <ul className="lista">
          {risultati.map(({ muscolo, corrispondenza }) => (
            <li key={muscolo.id}>
              <button type="button">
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
    </main>
  )
}
