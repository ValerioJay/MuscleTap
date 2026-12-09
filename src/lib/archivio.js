// Preferiti e muscoli visti di recente, salvati sul telefono (localStorage).
import { useSyncExternalStore } from 'react'

const CHIAVE = 'musclebignami:archivio'
const VUOTO = { muscoli: [], esercizi: [], recenti: [] }
const ascoltatori = new Set()

function carica() {
  try {
    return { ...VUOTO, ...JSON.parse(localStorage.getItem(CHIAVE)) }
  } catch {
    return VUOTO
  }
}
let stato = carica()

function aggiorna(f) {
  stato = f(stato)
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(stato))
  } catch {
    // archiviazione non disponibile: resta solo per questa sessione
  }
  ascoltatori.forEach((a) => a())
}

export function useArchivio() {
  return useSyncExternalStore(
    (f) => (ascoltatori.add(f), () => ascoltatori.delete(f)),
    () => stato,
  )
}

const alterna = (lista, id) => (lista.includes(id) ? lista.filter((x) => x !== id) : [id, ...lista])
export const alternaMuscolo = (id) => aggiorna((s) => ({ ...s, muscoli: alterna(s.muscoli, id) }))
export const alternaEsercizio = (id) => aggiorna((s) => ({ ...s, esercizi: alterna(s.esercizi, id) }))
export const segnaVisto = (id) =>
  aggiorna((s) => (s.recenti[0] === id ? s : { ...s, recenti: [id, ...s.recenti.filter((x) => x !== id)].slice(0, 6) }))
