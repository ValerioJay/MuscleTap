import { useState } from 'react'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const [muscolo, setMuscolo] = useState(null)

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
        <ListaMuscoli query={query} onQuery={setQuery} onScegli={scegli} />
      )}
    </main>
  )
}
