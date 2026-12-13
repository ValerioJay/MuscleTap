// Impostazioni dell'app (tema e lingua), salvate sul telefono.
import { useSyncExternalStore } from 'react'

const CHIAVE = 'musclebignami:impostazioni'
export const TEMI = ['auto', 'chiaro', 'scuro', 'oceano', 'foresta', 'tramonto', 'notte']
export const LINGUE = ['it', 'en']
const PREDEFINITE = { tema: 'auto', lingua: 'it' }
const ascoltatori = new Set()

function carica() {
  try {
    const s = { ...PREDEFINITE, ...JSON.parse(localStorage.getItem(CHIAVE)) }
    if (!TEMI.includes(s.tema)) s.tema = 'auto'
    if (!LINGUE.includes(s.lingua)) s.lingua = 'it'
    return s
  } catch {
    return PREDEFINITE
  }
}
let stato = carica()

export const impostazioni = () => stato

export function imposta(chiave, valore) {
  stato = { ...stato, [chiave]: valore }
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(stato))
  } catch {
    // archiviazione non disponibile: vale solo per questa sessione
  }
  applica()
  ascoltatori.forEach((a) => a())
}

export function useImpostazioni() {
  return useSyncExternalStore(
    (f) => (ascoltatori.add(f), () => ascoltatori.delete(f)),
    () => stato,
  )
}

// Applica tema e lingua alla pagina.
export function applica() {
  if (typeof document === 'undefined') return
  const r = document.documentElement
  r.dataset.tema = stato.tema
  r.lang = stato.lingua
  const sfondo = getComputedStyle(r).getPropertyValue('--bg').trim()
  if (sfondo) {
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.removeAttribute('media')
      m.content = sfondo
    })
  }
}
