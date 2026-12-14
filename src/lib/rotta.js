// Navigazione con l'hash dell'URL (#/cerca, #/muscolo/bicipite/allenamento),
// così il tasto indietro del telefono funziona e ogni schermata ha un link.
import { useSyncExternalStore } from 'react'

let interni = 0 // quante pagine abbiamo aperto noi: serve per "indietro"

const leggi = () => window.location.hash.replace(/^#\/?/, '')
const iscrivi = (f) => {
  window.addEventListener('hashchange', f)
  return () => window.removeEventListener('hashchange', f)
}

export function analizza(hash) {
  const [pagina = '', id, tipo] = hash.split('/').filter(Boolean).map(decodeURIComponent)
  if (pagina === 'muscolo' && id) return { pagina: 'muscolo', id, tipo: tipo || null }
  if (pagina === 'anatomia') {
    if ((id === 'muscolo' || id === 'osso') && tipo) return { pagina: 'anatomia', sotto: id, id: tipo }
    return { pagina: 'anatomia', sotto: id === 'ossa' ? 'ossa' : 'muscoli' }
  }
  if (['cerca', 'preferiti', 'impostazioni'].includes(pagina)) return { pagina }
  return { pagina: 'corpo' }
}

export function useRotta() {
  return analizza(useSyncExternalStore(iscrivi, leggi, () => ''))
}

export function vai(percorso, { sostituisci = false } = {}) {
  const h = `#/${percorso}`
  if (window.location.hash === h) return
  if (sostituisci) {
    window.history.replaceState(null, '', h)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    interni++
    window.location.hash = h
    window.scrollTo(0, 0)
  }
}

export function indietro() {
  if (interni > 0) {
    interni--
    window.history.back()
  } else vai('', { sostituisci: true })
}
