import { motion } from 'motion/react'
import { useId } from 'react'

// Scelta tra poche voci affiancate: l'indicatore scorre da una all'altra.
export default function Segmenti({ voci, valore, onScegli, nome, etichetta }) {
  const id = useId()
  return (
    <div className="segmenti" role="radiogroup" aria-label={etichetta}>
      {voci.map((v) => (
        <button key={v} type="button" role="radio" aria-checked={valore === v} onClick={() => onScegli(v)}>
          {valore === v && <motion.i layoutId={id} transition={{ duration: 0.22, ease: 'easeOut' }} />}
          <span>{nome(v)}</span>
        </button>
      ))}
    </div>
  )
}
