import { useEffect } from 'react'
import { IconaCerca, IconaCorpo, IconaIndietro, IconaStella } from './components/Icone.jsx'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Preferiti from './components/Preferiti.jsx'
import Sagoma from './components/Sagoma.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import { perId } from './data/muscoli.js'
import { segnaVisto, useArchivio } from './lib/archivio.js'
import { indietro, useRotta, vai } from './lib/rotta.js'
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

const VOCI = [
  { pagina: 'corpo', percorso: '', nome: 'Corpo', Icona: IconaCorpo },
  { pagina: 'cerca', percorso: 'cerca', nome: 'Cerca', Icona: IconaCerca },
  { pagina: 'preferiti', percorso: 'preferiti', nome: 'Preferiti', Icona: IconaStella },
]

function Corpo() {
  const { recenti } = useArchivio()
  const visti = recenti.map((id) => perId[id]).filter(Boolean)
  return (
    <>
      <h1 className="titolo">Quale muscolo vuoi allenare?</h1>
      {visti.length > 0 && (
        <section className="recenti">
          <h2 className="etichetta">Visti di recente</h2>
          <ul className="chip-riga">
            {visti.map((m) => (
              <li key={m.id}>
                <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
                  {m.nome}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Sagoma />
      <p className="crediti">
        Sagoma: <a href="https://github.com/PerspicaciousGuy/Open-Muscle-Map" target="_blank" rel="noreferrer">Open-Muscle-Map</a> (MIT)
        {' · '}Esercizi: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">free-exercise-db</a>
        {' · '}Anatomia: <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction" target="_blank" rel="noreferrer">OpenStax</a> (CC BY 4.0)
      </p>
    </>
  )
}

export default function App() {
  const rotta = useRotta()
  const muscolo = rotta.pagina === 'muscolo' ? perId[rotta.id] : null

  useEffect(() => {
    if (muscolo) segnaVisto(muscolo.id)
  }, [muscolo])

  const titolo = muscolo ? muscolo.nome : null

  return (
    <>
      <header className="testata">
        <div className="testata-dentro">
          {muscolo ? (
            <>
              <button type="button" className="indietro" onClick={indietro} aria-label="Indietro">
                <IconaIndietro />
              </button>
              <span className="testata-titolo">{titolo}</span>
            </>
          ) : (
            <span className="marchio">
              <Logo /> MuscleBignami
            </span>
          )}
        </div>
      </header>

      <main className="app">
        {rotta.pagina === 'muscolo' && !muscolo && (
          <p className="vuoto">Muscolo non trovato.</p>
        )}
        {muscolo && <SchedaMuscolo key={muscolo.id} muscolo={muscolo} tipo={rotta.tipo} />}
        {rotta.pagina === 'corpo' && <Corpo />}
        {rotta.pagina === 'cerca' && <ListaMuscoli />}
        {rotta.pagina === 'preferiti' && <Preferiti />}
      </main>

      <nav className="barra" aria-label="Sezioni">
        {VOCI.map(({ pagina, percorso, nome, Icona }) => {
          const attiva = rotta.pagina === pagina
          return (
            <button
              key={pagina}
              type="button"
              aria-current={attiva ? 'page' : undefined}
              onClick={() => vai(percorso)}
            >
              <Icona />
              <span>{nome}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
