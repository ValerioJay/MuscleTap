import { useState } from 'react'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Sagoma from './components/Sagoma.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const [muscolo, setMuscolo] = useState(null)
  const [modo, setModo] = useState('sagoma')
  const [vista, setVista] = useState('fronte')

  const scegli = (m) => {
    setMuscolo(m)
    window.scrollTo(0, 0)
  }

  return (
    <main className="app">
      <h1>MuscleBignami</h1>
      {muscolo ? (
        <SchedaMuscolo key={muscolo.id} muscolo={muscolo} onIndietro={() => setMuscolo(null)} />
      ) : (
        <>
          <div className="modi" role="group" aria-label="Scegli il muscolo da">
            <button type="button" aria-pressed={modo === 'sagoma'} onClick={() => setModo('sagoma')}>
              Sagoma
            </button>
            <button type="button" aria-pressed={modo === 'lista'} onClick={() => setModo('lista')}>
              Cerca
            </button>
          </div>
          {modo === 'sagoma' ? (
            <Sagoma vista={vista} onVista={setVista} onScegli={scegli} />
          ) : (
            <ListaMuscoli query={query} onQuery={setQuery} onScegli={scegli} />
          )}
        </>
      )}
    </main>
  )
}
