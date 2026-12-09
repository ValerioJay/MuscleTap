import { useState } from 'react'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Sagoma from './components/Sagoma.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import './App.css'

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="logo" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <g fill="#fff">
        <rect x="5" y="11" width="4" height="10" rx="1.5" />
        <rect x="23" y="11" width="4" height="10" rx="1.5" />
        <rect x="9" y="13" width="3" height="6" rx="1" />
        <rect x="20" y="13" width="3" height="6" rx="1" />
        <rect x="12" y="15" width="8" height="2" rx="1" />
      </g>
    </svg>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [muscolo, setMuscolo] = useState(null)
  const [modo, setModo] = useState('sagoma')
  const [vista, setVista] = useState('fronte')

  const vai = (m) => {
    setMuscolo(m)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <header className="testata">
        <div className="testata-dentro">
          {muscolo ? (
            <button type="button" className="indietro" onClick={() => vai(null)}>
              <span aria-hidden="true">‹</span> Muscoli
            </button>
          ) : (
            <span className="marchio">
              <Logo /> MuscleBignami
            </span>
          )}
        </div>
      </header>

      <main className="app">
        {muscolo ? (
          <SchedaMuscolo key={muscolo.id} muscolo={muscolo} />
        ) : (
          <>
            <h1 className="titolo">Quale muscolo vuoi allenare?</h1>
            <div className="schede" role="group" aria-label="Scegli il muscolo da">
              <button type="button" aria-pressed={modo === 'sagoma'} onClick={() => setModo('sagoma')}>
                Sagoma
              </button>
              <button type="button" aria-pressed={modo === 'lista'} onClick={() => setModo('lista')}>
                Cerca
              </button>
            </div>
            {modo === 'sagoma' ? (
              <Sagoma vista={vista} onVista={setVista} onScegli={vai} />
            ) : (
              <ListaMuscoli query={query} onQuery={setQuery} onScegli={vai} />
            )}
          </>
        )}
      </main>
    </>
  )
}
