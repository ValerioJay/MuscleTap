import { t } from '../i18n/index.js'
import { NOMI_LINGUE } from '../i18n/testi.js'
import { LINGUE, LIVELLI, TEMI, UNITA, imposta, useImpostazioni } from '../lib/impostazioni.js'
import Segmenti from './Segmenti.jsx'

export default function Impostazioni() {
  const { tema, lingua, unita, livello } = useImpostazioni()
  return (
    <>
      <h1 className="titolo">{t('imp.titolo')}</h1>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.lingua')}</h2>
        <Segmenti voci={LINGUE} valore={lingua} onScegli={(v) => imposta('lingua', v)} nome={(l) => NOMI_LINGUE[l]} etichetta={t('imp.lingua')} />
      </section>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.unita')}</h2>
        <Segmenti voci={UNITA} valore={unita} onScegli={(v) => imposta('unita', v)} nome={(u) => t(`unita.${u}`)} etichetta={t('imp.unita')} />
      </section>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.livello')}</h2>
        <Segmenti voci={LIVELLI} valore={livello} onScegli={(v) => imposta('livello', v)} nome={(l) => t(`livello.${l}.nome`)} etichetta={t('imp.livello')} />
      </section>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.tema')}</h2>
        <ul className="temi" role="radiogroup" aria-label={t('imp.tema')}>
          {TEMI.map((id) => (
            <li key={id}>
              <button type="button" role="radio" aria-checked={tema === id} className="tema" onClick={() => imposta('tema', id)}>
                <span className="tema-anteprima" data-anteprima={id} aria-hidden="true">
                  <i />
                </span>
                {t(`tema.${id}`)}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="impostazioni-fine">
        <button type="button" className="bottone secondario" onClick={() => imposta('introVista', false)}>
          {t('imp.intro')}
        </button>
        <p className="nota">{t('imp.info')}</p>
      </div>
    </>
  )
}
