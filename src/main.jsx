import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { applica } from './lib/impostazioni.js'
import { registerSW } from 'virtual:pwa-register'

applica()

// App installata: quando esce una nuova versione si aggiorna e ricarica da sola.
// Controlla all'apertura, quando torni sull'app e ogni ora.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registrazione) {
    if (!registrazione) return
    const controlla = () => registrazione.update().catch(() => {})
    setInterval(controlla, 60 * 60 * 1000)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') controlla()
    })
  },
})

// Niente zoom: blocca il pizzico su iOS (che ignora user-scalable=no)
// e il doppio tocco; gli input hanno già font 16px per non zoomare.
for (const evento of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(evento, (e) => e.preventDefault(), { passive: false })
}
document.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length > 1) e.preventDefault()
  },
  { passive: false },
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
