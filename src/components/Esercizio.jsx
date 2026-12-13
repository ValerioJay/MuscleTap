import { perId } from '../data/muscoli.js'
import { alternaEsercizio, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import CalcoloCarico from './CalcoloCarico.jsx'
import { IconaStella } from './Icone.jsx'

export default function Esercizio({ esercizio: e, numero, prescrizione, daNascondere = [] }) {
  const { esercizi } = useArchivio()
  const preferito = esercizi.includes(e.id)
  const altri = e.muscoli.filter((id) => perId[id] && !daNascondere.includes(id))

  return (
    <li className={`esercizio tipo-${e.tipo}`}>
      <div className="esercizio-testa">
        {numero && <span className="numero" aria-hidden="true">{numero}</span>}
        <h3>{e.nome}</h3>
        <button
          type="button"
          className={preferito ? 'stella attiva' : 'stella'}
          aria-pressed={preferito}
          aria-label={preferito ? `Togli ${e.nome} dai preferiti` : `Salva ${e.nome} nei preferiti`}
          onClick={() => alternaEsercizio(e.id)}
        >
          <IconaStella piena={preferito} />
        </button>
      </div>
      <p>{e.istruzioni}</p>
      <div className="esercizio-info">
        <span className="pillola">🧰 {e.attrezzatura}</span>
        {e.livello && <span className="pillola">📶 {e.livello}</span>}
      </div>
      {altri.length > 0 && (
        <div className="lavora-anche">
          <small>{daNascondere.length ? 'Lavora anche:' : 'Muscoli:'}</small>
          {altri.map((id) => (
            <button key={id} type="button" className="link-muscolo" onClick={() => vai(`muscolo/${id}`)}>
              {perId[id].nome}
            </button>
          ))}
        </div>
      )}
      {prescrizione && <CalcoloCarico idEsercizio={e.id} prescrizione={prescrizione} />}
    </li>
  )
}
