import { attrezzi, eserciziAttrezzo } from '../data/attrezzi.js'
import { nomeAttrezzo, t } from '../i18n/index.js'
import { vai } from '../lib/rotta.js'
import DisegnoAttrezzo from './DisegnoAttrezzo.jsx'

export function VoceAttrezzo({ attrezzo: a }) {
  const n = eserciziAttrezzo(a.id).length
  return (
    <li>
      <button type="button" className="voce voce-attrezzo" onClick={() => vai(`attrezzo/${a.id}`)}>
        <DisegnoAttrezzo id={a.id} />
        <span className="voce-testo">
          <strong>{nomeAttrezzo(a)}</strong>
          <small>{t(n === 1 ? 'attrezzi.uno' : 'attrezzi.quanti', { n })}</small>
        </span>
      </button>
    </li>
  )
}

// Scelta dell'attrezzo da cui partire.
export default function Attrezzi() {
  return (
    <>
      <h1 className="titolo">{t('attrezzi.domanda')}</h1>
      <ul className="lista lista-attrezzi">
        {attrezzi.map((a) => <VoceAttrezzo key={a.id} attrezzo={a} />)}
      </ul>
    </>
  )
}
