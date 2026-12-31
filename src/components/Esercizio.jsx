import { perId } from '../data/muscoli.js'
import { alternaEsercizio, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import CalcoloCarico from './CalcoloCarico.jsx'
import { IconaStella } from './Icone.jsx'
import Passi from './Passi.jsx'
import Video3D from './Video3D.jsx'
import { attrezzaturaEsercizio, istruzioniEsercizio, livelloEsercizio, nomeEsercizio, nomeMuscolo, t } from '../i18n/index.js'

export default function Esercizio({ esercizio: e, numero, prescrizione, daNascondere = [] }) {
  const nome = nomeEsercizio(e)
  const { esercizi } = useArchivio()
  const preferito = esercizi.includes(e.id)
  const altri = e.muscoli.filter((id) => perId[id] && !daNascondere.includes(id))

  return (
    <li className={`esercizio tipo-${e.tipo}`}>
      <div className="esercizio-testa">
        {numero && <span className="numero" aria-hidden="true">{numero}</span>}
        <h3>{nome}</h3>
        <button
          type="button"
          className={preferito ? 'stella attiva' : 'stella'}
          aria-pressed={preferito}
          aria-label={t(preferito ? 'es.togli' : 'es.salva', { nome })}
          onClick={() => alternaEsercizio(e.id)}
        >
          <IconaStella piena={preferito} />
        </button>
      </div>
      <Video3D esercizio={e} />
      <p>{istruzioniEsercizio(e)}</p>
      {e.fonte === 'movekit' && <Passi id={e.id} />}
      <div className="esercizio-info">
        <span className="pillola">🧰 {attrezzaturaEsercizio(e)}</span>
        {e.livello && <span className="pillola">📶 {livelloEsercizio(e)}</span>}
      </div>
      {altri.length > 0 && (
        <div className="lavora-anche">
          <small>{t(daNascondere.length ? 'es.lavoraAnche' : 'es.muscoli')}</small>
          {altri.map((id) => (
            <button key={id} type="button" className="link-muscolo" onClick={() => vai(`muscolo/${id}`)}>
              {nomeMuscolo(perId[id])}
            </button>
          ))}
        </div>
      )}
      {prescrizione && <CalcoloCarico idEsercizio={e.id} prescrizione={prescrizione} />}
    </li>
  )
}
