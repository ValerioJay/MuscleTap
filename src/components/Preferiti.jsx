import { esercizioPerId } from '../data/esercizi.js'
import { perId } from '../data/muscoli.js'
import { alternaMuscolo, useArchivio } from '../lib/archivio.js'
import { vai } from '../lib/rotta.js'
import Esercizio from './Esercizio.jsx'
import { IconaStella } from './Icone.jsx'
import { nomeMuscolo, t } from '../i18n/index.js'

export default function Preferiti() {
  const { muscoli, esercizi } = useArchivio()
  const m = muscoli.map((id) => perId[id]).filter(Boolean)
  const e = esercizi.map(esercizioPerId).filter(Boolean)

  return (
    <>
      <h1 className="titolo">{t('pref.titolo')}</h1>
      {m.length === 0 && e.length === 0 && (
        <>
          <p className="vuoto">{t('pref.vuoto')}</p>
          <button type="button" className="bottone" onClick={() => vai('')}>
            {t('pref.scegli')}
          </button>
        </>
      )}
      {m.length > 0 && (
        <section>
          <h2 className="etichetta">{t('pref.muscoli')}</h2>
          <ul className="lista">
            {m.map((x) => (
              <li key={x.id}>
                <button type="button" className="voce" onClick={() => vai(`muscolo/${x.id}`)}>
                  <strong>{nomeMuscolo(x)}</strong>
                </button>
                <button type="button" className="stella attiva" aria-label={t('pref.togli', { nome: nomeMuscolo(x) })} onClick={() => alternaMuscolo(x.id)}>
                  <IconaStella piena />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {e.length > 0 && (
        <section>
          <h2 className="etichetta">{t('pref.esercizi')}</h2>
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
