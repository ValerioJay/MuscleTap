import { AnimatePresence, motion, useDragControls } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import {
  RIP_MAX_AFFIDABILI,
  arrotondaPeso,
  caricoPeso,
  converti,
  formattaIntervallo,
  formattaPeso,
  stimaMassimale,
} from '../lib/massimale.js'
import { useImpostazioni } from '../lib/impostazioni.js'
import { nomeEsercizio, t } from '../i18n/index.js'
import { categoriaAttrezzo } from '../data/esercizi.js'
import Bilanciere from './Bilanciere.jsx'
import { IconaChiudi, IconaFreccia } from './Icone.jsx'
import Rotella from './Rotella.jsx'

const CHIAVE = 'musclebignami:massimali'

function leggi() {
  try {
    return JSON.parse(localStorage.getItem(CHIAVE)) || {}
  } catch {
    return {}
  }
}

function salva(idEsercizio, valori) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify({ ...leggi(), [idEsercizio]: valori }))
  } catch {
    // archiviazione non disponibile: i valori restano solo in questa sessione
  }
}

const numero = (v) => Number(String(v).replace(',', '.'))

// I valori salvati ricordano la loro unità (i vecchi erano in kg):
// se l'utente cambia unità, il peso viene convertito.
function iniziali(idEsercizio, unita) {
  const v = leggi()[idEsercizio]
  if (!v) return { peso: '', rip: '', unita }
  const da = v.unita || 'kg'
  const n = numero(v.peso)
  if (da === unita || !v.peso || !Number.isFinite(n)) return { ...v, unita }
  return { ...v, peso: String(arrotondaPeso(converti(n, da, unita), unita)), unita }
}

// Pesi della rotella: di uno in uno finché sono leggeri, poi a scatti da disco.
// Un valore già salvato che non c'è viene aggiunto al suo posto.
function pesiRotella(unita, attuale) {
  const [fitti, passo, max] = unita === 'lb' ? [100, 5, 660] : [60, 2.5, 300]
  const pesi = Array.from({ length: fitti }, (_, i) => i + 1)
  for (let p = fitti + passo; p <= max; p += passo) pesi.push(p)
  if (attuale > 0 && !pesi.includes(attuale)) pesi.push(attuale)
  return pesi.sort((a, b) => a - b)
}
const RIPETIZIONI = Array.from({ length: 30 }, (_, i) => ({ valore: i + 1, testo: String(i + 1) }))

function Foglio({ esercizio, valori, onCambia, prescrizione, onChiudi }) {
  const { unita, lingua, livello } = useImpostazioni()
  const ref = useRef(null)
  const trascina = useDragControls()
  useEffect(() => ref.current?.showModal(), [])

  const peso = numero(valori.peso) || (unita === 'lb' ? 90 : 40)
  const rip = Number(valori.rip) || 8
  const massimale = stimaMassimale(peso, rip)
  const carico = massimale ? caricoPeso(massimale, prescrizione.percentuale1RM, unita) : null
  const pesi = pesiRotella(unita, peso).map((p) => ({ valore: p, testo: formattaPeso(p, unita, lingua).split(' ')[0] }))
  const cambia = (nuovi) => onCambia({ peso: String(peso), rip: String(rip), unita, ...nuovi })

  return (
    <motion.dialog
      ref={ref}
      className="foglio"
      aria-label={t('calc.titolo')}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
      drag="y"
      dragListener={false}
      dragControls={trascina}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 1 }}
      onDragEnd={(_, { offset, velocity }) => (offset.y > 110 || velocity.y > 600) && onChiudi()}
      onCancel={(e) => {
        e.preventDefault()
        onChiudi()
      }}
      onClick={(e) => e.target === ref.current && e.clientY < ref.current.getBoundingClientRect().top && onChiudi()}
    >
      <div className="maniglia" onPointerDown={(e) => trascina.start(e)} />
      <div className="foglio-testa">
        <h2>{nomeEsercizio(esercizio)}</h2>
        <button type="button" aria-label={t('chiudi')} onClick={onChiudi}><IconaChiudi /></button>
      </div>
      <p>{t('calc.domanda')}</p>
      <div className="rotelle">
        <Rotella key={unita} etichetta={t('calc.peso', { u: unita })} voci={pesi} valore={peso} onCambia={(v) => cambia({ peso: String(v) })} />
        <Rotella etichetta={t('calc.rip')} voci={RIPETIZIONI} valore={rip} onCambia={(v) => cambia({ rip: String(v) })} />
      </div>
      {carico && (
        <>
          <div className="risultato" aria-live="polite">
            <div className="principale">
              <small>{t('calc.carico', { obiettivo: t(`obiettivo.${prescrizione.id}`).toLowerCase() })}</small>
              <strong>{formattaIntervallo(carico, unita, lingua)}</strong>
            </div>
            <div>
              <small>{t('calc.massimale')}</small>
              <strong>{formattaPeso(arrotondaPeso(massimale, unita), unita, lingua)}</strong>
            </div>
          </div>
          {rip > RIP_MAX_AFFIDABILI && <p className="avviso">{t('calc.avviso', { n: RIP_MAX_AFFIDABILI })}</p>}
          {/* chi inizia parte dal carico più basso, l'esperto dal più alto */}
          {categoriaAttrezzo(esercizio) === 'bilanciere' && (
            <Bilanciere carico={carico[livello === 'esperto' ? 1 : 0]} unita={unita} lingua={lingua} />
          )}
        </>
      )}
    </motion.dialog>
  )
}

export default function CalcoloCarico({ esercizio, prescrizione }) {
  const { unita, lingua } = useImpostazioni()
  const [valori, setValori] = useState(() => iniziali(esercizio.id, unita))
  const [aperto, setAperto] = useState(false)
  if (valori.unita !== unita) setValori(iniziali(esercizio.id, unita))

  const massimale = stimaMassimale(numero(valori.peso), valori.rip)
  const cambia = (v) => {
    setValori(v)
    salva(esercizio.id, v)
  }
  return (
    <>
      <button type="button" className="carica" onClick={() => setAperto(true)}>
        {massimale ? (
          <>
            <span>{t('calc.carico', { obiettivo: t(`obiettivo.${prescrizione.id}`).toLowerCase() })}</span>
            <b>{formattaIntervallo(caricoPeso(massimale, prescrizione.percentuale1RM, unita), unita, lingua)}</b>
          </>
        ) : (
          <>
            <span>{t('calc.titolo')}</span>
            <IconaFreccia />
          </>
        )}
      </button>
      <AnimatePresence>
        {aperto && (
          <Foglio esercizio={esercizio} valori={valori} onCambia={cambia} prescrizione={prescrizione} onChiudi={() => setAperto(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
