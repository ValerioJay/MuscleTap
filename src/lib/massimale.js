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
