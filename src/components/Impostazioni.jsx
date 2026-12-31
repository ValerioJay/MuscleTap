import { t } from '../i18n/index.js'
import { NOMI_LINGUE } from '../i18n/testi.js'
import { LINGUE, LIVELLI, TEMI, UNITA, imposta, useImpostazioni } from '../lib/impostazioni.js'
import { IconaSpunta } from './Icone.jsx'

export default function Impostazioni() {
  const { tema, lingua, unita, livello } = useImpostazioni()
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
        <h2 className="etichetta">{t('imp.unita')}</h2>
        <div className="segmenti" role="radiogroup" aria-label={t('imp.unita')}>
          {UNITA.map((u) => (
            <button key={u} type="button" role="radio" aria-checked={unita === u} aria-pressed={unita === u} onClick={() => imposta('unita', u)}>
              {t(`unita.${u}`)}
            </button>
          ))}
        </div>
      </section>

      <section className="impostazione">
        <h2 className="etichetta">{t('imp.livello')}</h2>
        <div className="segmenti" role="radiogroup" aria-label={t('imp.livello')}>
          {LIVELLI.map((l) => (
            <button key={l} type="button" role="radio" aria-checked={livello === l} aria-pressed={livello === l} onClick={() => imposta('livello', l)}>
              {t(`livello.${l}.nome`)}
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
      <button type="button" className="bottone secondario" onClick={() => imposta('introVista', false)}>
        {t('imp.intro')}
      </button>
      <p className="nota">{t('imp.info')}</p>
      <p className="crediti">
        {t('imp.fonti')}: {t('imp.fontiMk')}{' '}
        <a href="https://movekit.com" target="_blank" rel="noreferrer">movekit.com</a>{' · '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      </p>
    </>
  )
}
