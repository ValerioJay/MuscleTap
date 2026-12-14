// Impostazioni dell'app (tema, lingua, unità, livello, filtro), salvate sul telefono.
import { useSyncExternalStore } from 'react'

const CHIAVE = 'musclebignami:impostazioni'
export const TEMI = ['auto', 'chiaro', 'scuro', 'oceano', 'foresta', 'tramonto', 'notte']
export const LINGUE = ['it', 'en']
export const UNITA = ['kg', 'lb']
export const LIVELLI = ['principiante', 'esperto']
// introVista: false finché non si completa l'introduzione al primo avvio
const PREDEFINITE = { tema: 'auto', lingua: 'it', unita: 'kg', livello: 'principiante', attrezzo: 'tutti', introVista: false }
const ascoltatori = new Set()

function carica() {
  try {
    const s = { ...PREDEFINITE, ...JSON.parse(localStorage.getItem(CHIAVE)) }
    if (!TEMI.includes(s.tema)) s.tema = 'auto'
    if (!LINGUE.includes(s.lingua)) s.lingua = 'it'
    if (!UNITA.includes(s.unita)) s.unita = 'kg'
    if (!LIVELLI.includes(s.livello)) s.livello = 'principiante'
    return s
  } catch {
    return PREDEFINITE
  }
}
let stato = carica()

export const impostazioni = () => stato

export function imposta(chiave, valore) {
  const nuove = typeof chiave === 'object' ? chiave : { [chiave]: valore }
  stato = { ...stato, ...nuove }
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
