import { esercizioPerId } from '../data/esercizi.js'
import { perId } from '../data/muscoli.js'
import { alternaMuscolo, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import Esercizio from './Esercizio.jsx'
import { IconaFreccia, IconaStella } from './Icone.jsx'

export default function Preferiti() {
  const { muscoli, esercizi } = useArchivio()
  const m = muscoli.map((id) => perId[id]).filter(Boolean)
  const e = esercizi.map(esercizioPerId).filter(Boolean)

  return (
    <>
      <h1 className="titolo">I tuoi preferiti</h1>
      {m.length === 0 && e.length === 0 && (
        <div className="vuoto-grande">
          <span className="vuoto-icona"><IconaStella /></span>
          <p>
            Tocca la stellina su un muscolo o su un esercizio per ritrovarlo qui.
          </p>
          <button type="button" className="bottone" onClick={() => vai('')}>
            Scegli un muscolo
          </button>
        </div>
      )}
      {m.length > 0 && (
        <section>
          <h2 className="etichetta">Muscoli</h2>
          <ul className="lista">
            {m.map((x) => (
              <li key={x.id} className="riga-preferito">
                <button type="button" className="voce" onClick={() => vai(`muscolo/${x.id}`)}>
                  <span className="voce-testo"><strong>{x.nome}</strong></span>
                  <IconaFreccia />
                </button>
                <button type="button" className="stella attiva" aria-label={`Togli ${x.nome} dai preferiti`} onClick={() => alternaMuscolo(x.id)}>
                  <IconaStella piena />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {e.length > 0 && (
        <section>
          <h2 className="etichetta">Esercizi</h2>
          <ul className="esercizi">
            {e.map((x) => (
              <Esercizio key={x.id} esercizio={x} />
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
