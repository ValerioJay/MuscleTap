import { useMemo, useState } from 'react'
import { attrezzi, attrezzoPerId } from '../data/attrezzi.js'
import { esercizi } from '../data/esercizi.js'
import { gruppi, muscoli, perId, sottoMuscoli } from '../data/muscoli.js'
import { cercaEsercizi, cercaMuscoli, voceEsercizio } from '../lib/ricerca.js'
import { useImpostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import { VoceAttrezzo } from './Attrezzi.jsx'
import { IconaFreccia } from './Icone.jsx'
import VoceEsercizio from './VoceEsercizio.jsx'
import { attrezzaturaEsercizio, confrontaNomi, nomeAttrezzo, nomeMuscolo, nomiEsercizio, sinonimiAttrezzo, sinonimiMuscolo, t } from '../i18n/index.js'

// ricordati per ritrovare la stessa lista tornando indietro
let querySalvata = ''
let quantiSalvati = 0
const PASSO = 20

// Le voci si preparano una volta sola per lingua, alla prima ricerca.
let indice = null
function vociEsercizi(lingua) {
  if (indice?.lingua !== lingua) {
    const voci = esercizi.map((e) => {
      const m = perId[e.muscoli[0]]
      return voceEsercizio(e, nomiEsercizio(e), [nomeMuscolo(m), ...sinonimiMuscolo(m), attrezzaturaEsercizio(e)])
    })
    indice = { lingua, voci }
  }
  return indice.voci
}

function Voce({ muscolo, nota }) {
  const padre = muscolo.gruppoPadre && perId[muscolo.gruppoPadre]
  const parti = !muscolo.gruppoPadre ? sottoMuscoli(muscolo.id).length : 0
  return (
    <li>
      <button type="button" className="voce" onClick={() => vai(`muscolo/${muscolo.id}`)}>
        <span className="voce-testo">
          <strong>{nomeMuscolo(muscolo)}</strong>
          <small>
            {padre ? t('scheda.parteDi', { nome: nomeMuscolo(padre) }).replace(' ›', '') : parti ? t('cerca.parti', { n: parti }) : t(muscolo.zona === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}
            {nota && ` · ${t('cerca.trovato', { nota })}`}
          </small>
        </span>
        <IconaFreccia />
      </button>
    </li>
  )
}

export default function ListaMuscoli() {
  const [query, setQuery] = useState(querySalvata)
  const [quanti, setQuanti] = useState(quantiSalvati || PASSO)
  const lingua = useImpostazioni().lingua
  const risultati = useMemo(() => {
    if (!query.trim()) return null
    // cerca sui nomi e sinonimi nella lingua scelta, poi torna ai muscoli originali
    const tradotti = muscoli.map((m) => ({ id: m.id, nome: nomeMuscolo(m), sinonimi: sinonimiMuscolo(m) }))
    return cercaMuscoli(query, tradotti).map((r) => ({ ...r, muscolo: perId[r.muscolo.id] }))
  }, [query, lingua])
  const attrezziTrovati = useMemo(() => {
    if (query.trim().length < 2) return []
    // stessa ricerca dei muscoli: nome e sinonimi
    const voci = attrezzi.map((a) => ({ id: a.id, nome: nomeAttrezzo(a), sinonimi: sinonimiAttrezzo(a) }))
    return cercaMuscoli(query, voci).map((r) => attrezzoPerId[r.muscolo.id])
  }, [query, lingua])
  const trovati = useMemo(() => (query.trim() ? cercaEsercizi(query, vociEsercizi(lingua)) : []), [query, lingua])
  const mostra = (n) => {
    quantiSalvati = n
    setQuanti(n)
  }
  const cambia = (v) => {
    querySalvata = v
    setQuery(v)
    mostra(PASSO)
  }
  const restanti = trovati.length - quanti

  return (
    <>
      <h1 className="titolo">{t('cerca.titolo')}</h1>
      <label className="ricerca">
        <span className="nascosto">{t('cerca.titolo')}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => cambia(e.target.value)}
          placeholder={t('cerca.placeholder')}
          enterKeyHint="search"
        />
      </label>

      {risultati === null ? (
        <>
          {['fronte', 'retro'].map((z) => (
            <section key={z}>
              <h2 className="etichetta">{t(z === 'fronte' ? 'sagoma.davanti' : 'sagoma.dietro')}</h2>
              <ul className="lista">
                {gruppi
                  .filter((m) => m.zona === z)
                  .sort(confrontaNomi)
                  .map((m) => (
                    <Voce key={m.id} muscolo={m} />
                  ))}
              </ul>
            </section>
          ))}
        </>
      ) : risultati.length + attrezziTrovati.length + trovati.length === 0 ? (
        <p className="vuoto">{t('cerca.nessuno', { q: query })}</p>
      ) : (
        <>
          {risultati.length > 0 && (
            <section>
              <h2 className="etichetta">{t('cerca.muscoli')}</h2>
              <ul className="lista">
                {risultati.map(({ muscolo, corrispondenza }) => (
                  <Voce key={muscolo.id} muscolo={muscolo} nota={corrispondenza} />
                ))}
              </ul>
            </section>
          )}
          {attrezziTrovati.length > 0 && (
            <section>
              <h2 className="etichetta">{t('cerca.attrezzi')}</h2>
              <ul className="lista lista-attrezzi">
                {attrezziTrovati.map((a) => <VoceAttrezzo key={a.id} attrezzo={a} />)}
              </ul>
            </section>
          )}
          {trovati.length > 0 && (
            <section>
              <h2 className="etichetta">{t('cerca.esercizi', { n: trovati.length })}</h2>
              <ul className="lista">
                {trovati.slice(0, quanti).map((e) => (
                  <VoceEsercizio key={e.id} esercizio={e} />
                ))}
              </ul>
              {restanti > 0 && (
                <button type="button" className="bottone secondario" onClick={() => mostra(quanti + PASSO)}>
                  {t('lista.altri', { n: Math.min(PASSO, restanti) })}
                </button>
              )}
            </section>
          )}
        </>
      )}
    </>
  )
}
