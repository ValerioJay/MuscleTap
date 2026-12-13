import { t } from '../i18n/index.js'
import { NOMI_LINGUE } from '../i18n/testi.js'
import { LINGUE, TEMI, imposta, useImpostazioni } from '../lib/impostazioni.js'
import { IconaSpunta } from './Icone.jsx'

export default function Impostazioni() {
  const { tema, lingua } = useImpostazioni()
  return (
    <>
      <h1 className="titolo">{t('imp.titolo')}</h1>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.lingua')}</h2>
        <div className="segmenti" role="radiogroup" aria-label={t('imp.lingua')}>
          {LINGUE.map((l) => (
            <button key={l} type="button" role="radio" aria-checked={lingua === l} aria-pressed={lingua === l} onClick={() => imposta('lingua', l)}>
              {NOMI_LINGUE[l]}
            </button>
          ))}
        </div>
      </section>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.tema')}</h2>
        <ul className="temi" role="radiogroup" aria-label={t('imp.tema')}>
          {TEMI.map((id) => (
            <li key={id}>
              <button type="button" role="radio" aria-checked={tema === id} className="tema" onClick={() => imposta('tema', id)}>
                <span className="tema-anteprima" data-anteprima={id} aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="tema-nome">
                  {t(`tema.${id}`)}
                  {id === 'auto' && <small>{t('tema.auto.info')}</small>}
                </span>
                {tema === id && <span className="tema-spunta"><IconaSpunta /></span>}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <p className="nota">{t('imp.info')}</p>
    </>
  )
}
