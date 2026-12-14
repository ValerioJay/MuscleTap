import { useEffect } from 'react'
import Anatomia, { titoloAnatomia } from './components/Anatomia.jsx'
import { IconaCerca, IconaCorpo, IconaImpostazioni, IconaIndietro, IconaOsso, IconaStella } from './components/Icone.jsx'
import Impostazioni from './components/Impostazioni.jsx'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Preferiti from './components/Preferiti.jsx'
import Sagoma from './components/Sagoma.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import { perId } from './data/muscoli.js'
import { nomeMuscolo, t } from './i18n/index.js'
import { segnaVisto, useArchivio } from './lib/archivio.js'
import { useImpostazioni } from './lib/impostazioni.js'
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
  { pagina: 'corpo', percorso: '', Icona: IconaCorpo },
  { pagina: 'cerca', percorso: 'cerca', Icona: IconaCerca },
  { pagina: 'anatomia', percorso: 'anatomia', Icona: IconaOsso },
  { pagina: 'preferiti', percorso: 'preferiti', Icona: IconaStella },
  { pagina: 'impostazioni', percorso: 'impostazioni', Icona: IconaImpostazioni },
]

function Corpo() {
  const { recenti } = useArchivio()
  const visti = recenti.map((id) => perId[id]).filter(Boolean)
  return (
    <>
      <h1 className="titolo">{t('corpo.titolo')}</h1>
      {visti.length > 0 && (
        <section className="recenti">
          <h2 className="etichetta">{t('corpo.recenti')}</h2>
          <ul className="chip-riga">
            {visti.map((m) => (
              <li key={m.id}>
                <button type="button" className="chip" onClick={() => vai(`muscolo/${m.id}`)}>
                  {nomeMuscolo(m)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Sagoma />
      <p className="crediti">
        {t('crediti.sagoma')}: <a href="https://github.com/PerspicaciousGuy/Open-Muscle-Map" target="_blank" rel="noreferrer">Open-Muscle-Map</a> (MIT)
        {' · '}{t('crediti.esercizi')}: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">free-exercise-db</a>
        {' · '}{t('crediti.anatomia')}: <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction" target="_blank" rel="noreferrer">OpenStax</a> (CC BY 4.0)
      </p>
    </>
  )
}

export default function App() {
  const rotta = useRotta()
  // ridisegna tutta l'app quando cambiano lingua o tema
  useImpostazioni()
  const muscolo = rotta.pagina === 'muscolo' ? perId[rotta.id] : null

  useEffect(() => {
    if (muscolo) segnaVisto(muscolo.id)
  }, [muscolo])

  const titolo = muscolo ? nomeMuscolo(muscolo) : rotta.pagina === 'anatomia' ? titoloAnatomia(rotta) : null

  return (
    <>
      <header className="testata">
        <div className="testata-dentro">
          {titolo ? (
            <>
              <button type="button" className="indietro" onClick={indietro} aria-label={t('indietro')}>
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
          <p className="vuoto">{t('muscolo.nonTrovato')}</p>
        )}
        {muscolo && <SchedaMuscolo key={muscolo.id} muscolo={muscolo} tipo={rotta.tipo} />}
        {rotta.pagina === 'corpo' && <Corpo />}
        {rotta.pagina === 'cerca' && <ListaMuscoli />}
        {rotta.pagina === 'preferiti' && <Preferiti />}
        {rotta.pagina === 'impostazioni' && <Impostazioni />}
        {rotta.pagina === 'anatomia' && <Anatomia rotta={rotta} />}
      </main>

      <nav className="barra" aria-label={t('nav.sezioni')}>
        {VOCI.map(({ pagina, percorso, Icona }) => {
          const attiva = rotta.pagina === pagina
          return (
            <button
              key={pagina}
              type="button"
              aria-current={attiva ? 'page' : undefined}
              onClick={() => vai(percorso)}
            >
              <Icona />
              <span>{t(`nav.${pagina}`)}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
