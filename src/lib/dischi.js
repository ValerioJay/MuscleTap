// Dischi da mettere su ogni lato del bilanciere per arrivare a un carico.
// Colori dei dischi da gara (kg: 25 rosso, 20 blu, 15 giallo, 10 verde, 5 bianco…).
export const DISCHI = {
  kg: {
    barra: 20,
    pesi: [25, 20, 15, 10, 5, 2.5, 1.25],
    colori: { 25: 'rosso', 20: 'blu', 15: 'giallo', 10: 'verde', 5: 'bianco', 2.5: 'rosso', 1.25: 'acciaio' },
  },
  lb: {
    barra: 45,
    pesi: [55, 45, 35, 25, 10, 5, 2.5],
    colori: { 55: 'rosso', 45: 'blu', 35: 'giallo', 25: 'verde', 10: 'bianco', 5: 'rosso', 2.5: 'acciaio' },
  },
}

// Dal disco più pesante al più leggero, senza mai superare il carico chiesto.
// null se il carico è più leggero del bilanciere vuoto.
export function dischiPerLato(carico, unita = 'kg') {
  const { barra, pesi } = DISCHI[unita]
  if (!Number.isFinite(carico) || carico < barra) return null
  let resto = (carico - barra) / 2
  const dischi = []
  for (const p of pesi) {
    while (resto >= p) {
      dischi.push(p)
      resto -= p
    }
  }
  return { dischi, totale: barra + 2 * dischi.reduce((s, p) => s + p, 0) }
}
