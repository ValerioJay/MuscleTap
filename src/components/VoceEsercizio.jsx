import { perId } from '../data/muscoli.js'
import { nomeEsercizio, nomeMuscolo, t } from '../i18n/index.js'
import { vai } from '../lib/rotta.js'
import { IconaFreccia } from './Icone.jsx'

// Riga che apre la pagina dell'esercizio (ricerca e attrezzi).
export default function VoceEsercizio({ esercizio: e }) {
  return (
    <li>
      <button type="button" className="voce" onClick={() => vai(`esercizio/${e.id}`)}>
        <span className="voce-testo">
          <strong>{nomeEsercizio(e)}</strong>
          <small>{nomeMuscolo(perId[e.muscoli[0]])} · {t(`tipo.${e.tipo}`)}</small>
        </span>
        <IconaFreccia />
      </button>
    </li>
  )
}
