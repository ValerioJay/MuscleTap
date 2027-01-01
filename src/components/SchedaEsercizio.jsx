import { prescrizioni } from '../data/prescrizioni.js'
import { t } from '../i18n/index.js'
import Esercizio from './Esercizio.jsx'
import Obiettivo, { useObiettivo } from './Obiettivo.jsx'

// Pagina di un solo esercizio, aperta dalla ricerca.
export default function SchedaEsercizio({ esercizio: e }) {
  const [obiettivo, scegliObiettivo] = useObiettivo()
  const allenamento = e.tipo === 'allenamento'
  return (
    <section className={`tipo-${e.tipo}`}>
      <h1 className="etichetta">{t(`tipo.${e.tipo}`)}</h1>
      {allenamento ? (
        <Obiettivo obiettivo={obiettivo} onScegli={scegliObiettivo} />
      ) : (
        <p className="dose">{t(`tipo.${e.tipo}.dose`)}</p>
      )}
      <ul className="esercizi">
        <Esercizio fissa esercizio={e} prescrizione={allenamento ? prescrizioni[obiettivo] : null} />
      </ul>
    </section>
  )
}
