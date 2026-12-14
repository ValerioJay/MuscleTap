// Stima del massimale (1RM) con la formula di Epley: 1RM = peso × (1 + rip / 30).
// Con 1 ripetizione il massimale è il peso stesso.

export const RIP_MAX_AFFIDABILI = 12

export function stimaMassimale(peso, ripetizioni) {
  const p = Number(peso)
  const r = Number(ripetizioni)
  if (!Number.isFinite(p) || !Number.isFinite(r) || p <= 0 || r < 1 || !Number.isInteger(r)) {
    return null
  }
  if (r === 1) return p
  return p * (1 + r / 30)
}

// Arrotonda al mezzo chilo.
export const arrotonda = (kg) => Math.round(kg * 2) / 2

// Intervallo di carico in kg da un intervallo in % del massimale.
export function caricoKg(massimale, [minPct, maxPct]) {
  return [arrotonda((massimale * minPct) / 100), arrotonda((massimale * maxPct) / 100)]
}

export const formattaKg = (kg) => `${String(kg).replace('.', ',')} kg`

// Unità a scelta (kg o lb). I chili si arrotondano al mezzo chilo, le libbre all'unità.
export const KG_PER_LB = 0.45359237
export const arrotondaPeso = (v, unita = 'kg') => (unita === 'lb' ? Math.round(v) : arrotonda(v))
export function caricoPeso(massimale, [minPct, maxPct], unita = 'kg') {
  return [arrotondaPeso((massimale * minPct) / 100, unita), arrotondaPeso((massimale * maxPct) / 100, unita)]
}
// Converte un peso da un'unità all'altra.
export function converti(v, da, a) {
  if (da === a) return v
  return da === 'kg' ? v / KG_PER_LB : v * KG_PER_LB
}
const numero = (v, lingua) => (lingua === 'en' ? String(v) : String(v).replace('.', ','))
export const formattaPeso = (v, unita = 'kg', lingua = 'it') => `${numero(v, lingua)} ${unita}`
export function formattaIntervallo([min, max], unita = 'kg', lingua = 'it') {
  return min === max ? formattaPeso(min, unita, lingua) : `${numero(min, lingua)}-${formattaPeso(max, unita, lingua)}`
}
