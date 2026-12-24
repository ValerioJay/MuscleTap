import { MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { IconaCerca, IconaCorpo, IconaImpostazioni, IconaIndietro, IconaStella } from './components/Icone.jsx'
import Introduzione from './components/Introduzione.jsx'
import Impostazioni from './components/Impostazioni.jsx'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Preferiti from './components/Preferiti.jsx'
import Sagoma, { SagomaMini } from './components/Sagoma.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import { perId } from './data/muscoli.js'
import { nomeMuscolo, t } from './i18n/index.js'
import { alternaMuscolo, segnaVisto, useArchivio } from './lib/archivio.js'
import { useImpostazioni } from './lib/impostazioni.js'
import { indietro, useRotta, vai } from './lib/rotta.js'
import { NOME_APP } from './nome-app.js'
import './App.css'

// Un disco visto di fronte: il foro al centro è il punto da toccare.
function Logo() {
  return (
    <svg viewBox="0 0 24 24" className="logo" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="7" />
      <circle cx="12" cy="12" r="3" fill="var(--acceso)" />
    </svg>
  )
}

const VOCI = [
  { pagina: 'corpo', percorso: '', Icona: IconaCorpo },
  { pagina: 'cerca', percorso: 'cerca', Icona: IconaCerca },
  { pagina: 'preferiti', percorso: 'preferiti', Icona: IconaStella },
  { pagina: 'impostazioni', percorso: 'impostazioni', Icona: IconaImpostazioni },
]

// Una fila di muscoli che scorre in orizzontale (preferiti e recenti in home).
function Fila({ titolo, muscoli, azione }) {
  if (muscoli.length === 0) return null
  return (
    <section>
      <div className="testa-riga">
        <h2 className="etichetta">{titolo}</h2>
        {azione}
      </div>
      <ul className="scorri">
        {muscoli.map((m) => (
          <li key={m.id}>
            <button type="button" className="mini" onClick={() => vai(`muscolo/${m.id}`)}>
              <SagomaMini muscolo={m} />
              <span>{nomeMuscolo(m)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Corpo() {
  const { recenti, muscoli: preferiti } = useArchivio()
  const pref = preferiti.map((id) => perId[id]).filter(Boolean)
  const visti = recenti.map((id) => perId[id]).filter((m) => m && !preferiti.includes(m.id))
  return (
    <>
      <Sagoma />
      <div className="colonna colonna-larga">
        <Fila
          titolo={t('corpo.preferiti')}
          muscoli={pref}
          azione={<button type="button" className="link" onClick={() => vai('preferiti')}>{t('corpo.tutti')}</button>}
        />
        <Fila titolo={t('corpo.recenti')} muscoli={visti} />
        <p className="crediti">
          {t('crediti.sagoma')}: <a href="https://github.com/PerspicaciousGuy/Open-Muscle-Map" target="_blank" rel="noreferrer">Open-Muscle-Map</a> (MIT).
          {' '}{t('crediti.esercizi')}: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">free-exercise-db</a>.
          {' '}{t('crediti.anatomia')}: <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction" target="_blank" rel="noreferrer">OpenStax</a> (CC BY 4.0).
        </p>
      </div>
    </>
  )
}

export default function App() {
  const rotta = useRotta()
  // ridisegna tutta l'app quando cambiano lingua o tema
  const { introVista } = useImpostazioni()
  const { muscoli: preferiti } = useArchivio()
  const muscolo = rotta.pagina === 'muscolo' ? perId[rotta.id] : null

  useEffect(() => {
    if (muscolo) segnaVisto(muscolo.id)
  }, [muscolo])

  if (!introVista) return <MotionConfig reducedMotion="user"><Introduzione /></MotionConfig>

  const suCampo = rotta.pagina === 'corpo' || muscolo
  const preferito = muscolo && preferiti.includes(muscolo.id)
  return (
    <MotionConfig reducedMotion="user">
      <div className={[suCampo && 'su-campo', muscolo && 'in-scheda'].filter(Boolean).join(' ')}>
        <header className="testata">
          <div className="testata-dentro">
            {muscolo ? (
              <>
                <button type="button" className="indietro" onClick={indietro} aria-label={t('indietro')}>
                  <IconaIndietro />
                </button>
                <button
                  type="button"
                  className="stella stella-testata"
                  aria-pressed={preferito}
                  aria-label={t(preferito ? 'scheda.togliPref' : 'scheda.salvaPref')}
                  onClick={() => alternaMuscolo(muscolo.id)}
                >
                  <IconaStella piena={preferito} />
                </button>
              </>
            ) : (
              <span className="marchio"><Logo /> {NOME_APP}</span>
            )}
          </div>
        </header>

        <motion.main
          className="app"
          key={muscolo ? `m-${rotta.id}` : rotta.pagina}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          {muscolo && <SchedaMuscolo muscolo={muscolo} tipo={rotta.tipo} />}
          {rotta.pagina === 'corpo' && <Corpo />}
          {!suCampo && (
            <div className="foglio-pagina">
              {rotta.pagina === 'muscolo' && <p className="vuoto">{t('muscolo.nonTrovato')}</p>}
              {rotta.pagina === 'cerca' && <ListaMuscoli />}
              {rotta.pagina === 'preferiti' && <Preferiti />}
              {rotta.pagina === 'impostazioni' && <Impostazioni />}
            </div>
          )}
        </motion.main>

        <nav className="barra" aria-label={t('nav.sezioni')}>
          {VOCI.map(({ pagina, percorso, Icona }) => {
            const attiva = rotta.pagina === pagina
            return (
              <button key={pagina} type="button" aria-current={attiva ? 'page' : undefined} onClick={() => vai(percorso)}>
                {attiva && <motion.i className="barra-segno" layoutId="barra-segno" transition={{ duration: 0.22, ease: 'easeOut' }} />}
                <Icona />
                <span>{t(`nav.${pagina}`)}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </MotionConfig>
  )
}
