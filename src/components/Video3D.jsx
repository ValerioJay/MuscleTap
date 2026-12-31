import { useState } from 'react'
import { nomeEsercizio, t } from '../i18n/index.js'
import { videoDi } from '../lib/video.js'
import { IconaVideo } from './Icone.jsx'

// Video nostro: si apre nella scheda al tocco (niente dati consumati prima).
// Altrimenti collegamento alla pagina ufficiale dell'esercizio.
export default function Video3D({ esercizio: e }) {
  const [aperto, setAperto] = useState(false)
  const v = videoDi(e)
  if (!v) return null
  if (!v.clip) {
    return (
      <a className="video-3d-link" href={v.pagina} target="_blank" rel="noreferrer">
        <IconaVideo /> {t('es.videoSu')}
      </a>
    )
  }
  if (!aperto) {
    return (
      <button type="button" className="video-3d" aria-label={t('es.videoDi', { nome: nomeEsercizio(e) })} onClick={() => setAperto(true)}>
        <img src={v.poster} alt="" loading="lazy" />
        <span className="video-3d-play"><IconaVideo /> {t('es.video')}</span>
      </button>
    )
  }
  return (
    <video className="video-3d" src={v.clip} poster={v.poster} aria-label={t('es.videoDi', { nome: nomeEsercizio(e) })}
      autoPlay loop muted playsInline controls controlsList="nodownload" />
  )
}
