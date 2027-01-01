import { useState } from 'react'
import { perId } from '../data/muscoli.js'
import { alternaEsercizio, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import CalcoloCarico from './CalcoloCarico.jsx'
import { IconaFreccia, IconaStella } from './Icone.jsx'
import Passi from './Passi.jsx'
import Video3D from './Video3D.jsx'
import { attrezzaturaEsercizio, istruzioniEsercizio, livelloEsercizio, nomeEsercizio, nomeMuscolo, t } from '../i18n/index.js'

// Negli elenchi la scheda mostra solo nome e attrezzo e si apre al tocco.
// Con `fissa` (pagina del singolo esercizio) è sempre aperta.
export default function Esercizio({ esercizio: e, numero, prescrizione, daNascondere = [], fissa = false }) {
  const [toccata, setToccata] = useState(false)
  const aperta = fissa || toccata
  const nome = nomeEsercizio(e)
  const { esercizi } = useArchivio()
  const preferito = esercizi.includes(e.id)
  const altri = e.muscoli.filter((id) => perId[id] && !daNascondere.includes(id))

  const titolo = (
    <>
      {numero && <span className="numero" aria-hidden="true">{numero}</span>}
      <span className="esercizio-nome">
        {nome} <small>{attrezzaturaEsercizio(e)}</small>
      </span>
    </>
  )

  return (
    <li className={`esercizio tipo-${e.tipo}`}>
      <div className="esercizio-testa">
        <h3>
          {fissa ? titolo : (
            <button type="button" className="esercizio-apri" aria-expanded={aperta} onClick={() => setToccata(!toccata)}>
              {titolo}
              <IconaFreccia />
            </button>
          )}
        </h3>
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
      {aperta && (
        <div className="esercizio-corpo">
          <Video3D esercizio={e} />
          <p>{istruzioniEsercizio(e)}</p>
          {e.fonte === 'movekit' && <Passi id={e.id} />}
          {e.livello && <span className="pillola">📶 {livelloEsercizio(e)}</span>}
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
        </div>
      )}
    </li>
  )
}
