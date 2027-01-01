import { useEffect } from 'react'
import { IconaCerca, IconaCorpo, IconaFreccia, IconaImpostazioni, IconaIndietro, IconaOrologio, IconaStella } from './components/Icone.jsx'
import Attrezzi from './components/Attrezzi.jsx'
import DisegnoAttrezzo from './components/DisegnoAttrezzo.jsx'
import Introduzione from './components/Introduzione.jsx'
import Impostazioni from './components/Impostazioni.jsx'
import ListaMuscoli from './components/ListaMuscoli.jsx'
import Preferiti from './components/Preferiti.jsx'
import Sagoma, { SagomaMini } from './components/Sagoma.jsx'
import SchedaAttrezzo from './components/SchedaAttrezzo.jsx'
import SchedaEsercizio from './components/SchedaEsercizio.jsx'
import SchedaMuscolo from './components/SchedaMuscolo.jsx'
import { attrezzoPerId } from './data/attrezzi.js'
import { esercizioPerId } from './data/esercizi.js'
import { perId } from './data/muscoli.js'
import { nomeAttrezzo, nomeEsercizio, nomeMuscolo, t } from './i18n/index.js'
import { segnaVisto, useArchivio } from './lib/archivio.js'
import { useImpostazioni } from './lib/impostazioni.js'
import { indietro, useRotta, vai } from './lib/rotta.js'
import { PARTI_NOME } from './nome-app.js'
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
  { pagina: 'preferiti', percorso: 'preferiti', Icona: IconaStella },
  { pagina: 'impostazioni', percorso: 'impostazioni', Icona: IconaImpostazioni },
]

// Una fila di schede che scorre in orizzontale (preferiti e recenti in home).
function Fila({ titolo, Icona, muscoli, azione }) {
  if (muscoli.length === 0) return null
  return (
    <section className="fila">
      <div className="fila-testa">
        <h2 className="etichetta"><Icona /> {titolo}</h2>
        {azione}
      </div>
      <ul className="fila-lista">
        {muscoli.map((m) => (
          <li key={m.id}>
            <button type="button" className="scheda-mini" onClick={() => vai(`muscolo/${m.id}`)}>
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
      <section className="benvenuto">
        <p className="benvenuto-saluto">{t(saluto())}</p>
        <h1 className="titolo">{t('corpo.titolo')}</h1>
      </section>
      <button type="button" className="voce parti-attrezzo" onClick={() => vai('attrezzi')}>
        <DisegnoAttrezzo id="bilanciere" />
        <span className="voce-testo">
          <strong>{t('attrezzi.parti')}</strong>
          <small>{t('attrezzi.esempi')}</small>
        </span>
        <IconaFreccia />
      </button>
      <Fila
        titolo={t('corpo.preferiti')}
        Icona={IconaStella}
        muscoli={pref}
        azione={<button type="button" className="link" onClick={() => vai('preferiti')}>{t('corpo.tutti')}</button>}
      />
      {visti.length > 0 && (
        <section className="recenti">
          <h2 className="etichetta"><IconaOrologio /> {t('corpo.recenti')}</h2>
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

function saluto() {
  const ora = new Date().getHours()
  return ora < 5 ? 'saluto.sera' : ora < 13 ? 'saluto.mattina' : ora < 18 ? 'saluto.pomeriggio' : 'saluto.sera'
}

export default function App() {
  const rotta = useRotta()
  // ridisegna tutta l'app quando cambiano lingua o tema
  const { introVista } = useImpostazioni()
  const muscolo = rotta.pagina === 'muscolo' ? perId[rotta.id] : null
  const esercizio = rotta.pagina === 'esercizio' ? esercizioPerId(rotta.id) : null
  const attrezzo = rotta.pagina === 'attrezzo' ? attrezzoPerId[rotta.id] : null

  useEffect(() => {
    if (muscolo) segnaVisto(muscolo.id)
  }, [muscolo])

  const titolo = muscolo ? nomeMuscolo(muscolo) : esercizio ? nomeEsercizio(esercizio)
    : attrezzo ? nomeAttrezzo(attrezzo) : rotta.pagina === 'attrezzi' ? t('attrezzi.titolo') : null

  if (!introVista) return <Introduzione />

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
              <Logo /> <span>{PARTI_NOME[0]}<b>{PARTI_NOME[1]}</b></span>
            </span>
          )}
        </div>
      </header>

      <main className="app" key={rotta.id ? `${rotta.pagina}-${rotta.id}` : rotta.pagina}>
        {rotta.pagina === 'muscolo' && !muscolo && (
          <p className="vuoto">{t('muscolo.nonTrovato')}</p>
        )}
        {muscolo && <SchedaMuscolo key={muscolo.id} muscolo={muscolo} tipo={rotta.tipo} />}
        {rotta.pagina === 'esercizio' && !esercizio && <p className="vuoto">{t('esercizio.nonTrovato')}</p>}
        {esercizio && <SchedaEsercizio esercizio={esercizio} />}
        {rotta.pagina === 'attrezzo' && !attrezzo && <p className="vuoto">{t('attrezzi.nonTrovato')}</p>}
        {attrezzo && <SchedaAttrezzo attrezzo={attrezzo} gruppo={rotta.gruppo} />}
        {rotta.pagina === 'attrezzi' && <Attrezzi />}
        {rotta.pagina === 'corpo' && <Corpo />}
        {rotta.pagina === 'cerca' && <ListaMuscoli />}
        {rotta.pagina === 'preferiti' && <Preferiti />}
        {rotta.pagina === 'impostazioni' && <Impostazioni />}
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
