// Sagoma del corpo: pannelli SVG da Open-Muscle-Map (MIT, © 2026 PerspicaciousGuy),
// convertiti da scripts/importa-sagoma.mjs. Ogni pannello ha `m` = id del muscolo nel DB
// (null per tendini e articolazioni, solo decorativi).
import mappa from './mappa-corpo.json'
import { muscoli, perId, sottoMuscoli } from './muscoli.js'

export const VISTE = ['fronte', 'retro']
export const viewBox = mappa.viewBox
export const sagome = mappa.sagome
export const pannelli = mappa.pannelli

export const pannelliPer = (vista) => pannelli.filter((p) => p.v === vista)

// Id dei muscoli da evidenziare per un muscolo: lui e le sue parti.
// Se non è disegnato (es. romboidi, sotto il trapezio) si usa il gruppo.
export function idsEvidenziati(muscolo) {
  const ids = new Set([muscolo.id, ...sottoMuscoli(muscolo.id).map((m) => m.id)])
  if (!pannelli.some((p) => ids.has(p.m)) && muscolo.gruppoPadre) {
    return idsEvidenziati(perId[muscolo.gruppoPadre])
  }
  return ids
}

// Vista in cui il muscolo si vede di più (a parità vale `zona` del DB).
export function vistaMigliore(muscolo) {
  const ids = idsEvidenziati(muscolo)
  const conta = (v) => pannelli.filter((p) => p.v === v && ids.has(p.m)).length
  const [f, r] = [conta('fronte'), conta('retro')]
  if (f === r) return muscolo.zona
  return f > r ? 'fronte' : 'retro'
}

// Muscoli disegnati sulla sagoma (per i test e per la lista sotto la mappa).
export const muscoliDisegnati = [...new Set(pannelli.map((p) => p.m).filter(Boolean))]
export const gruppiPerVista = (vista) =>
  muscoli.filter((m) => !m.gruppoPadre && m.zona === vista)
