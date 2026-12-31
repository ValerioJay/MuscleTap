import { useState } from 'react'
import { lingua, t } from '../i18n/index.js'

// Istruzioni passo per passo: sono tante, si caricano solo quando servono.
let cache = null
export default function Passi({ id }) {
  const [passi, setPassi] = useState(cache)
  const apri = async (ev) => {
    if (!ev.currentTarget.open || passi) return
    cache = (await import('../data/passi-movekit.js')).default
    setPassi(cache)
  }
  return (
    <details className="passi" onToggle={apri}>
      <summary>{t('es.passi')}</summary>
      {passi && <ol>{passi[id][lingua()].map((p) => <li key={p}>{p}</li>)}</ol>}
    </details>
  )
}
