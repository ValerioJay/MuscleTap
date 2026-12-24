import { describe, expect, it } from 'vitest'
import { DISCHI, dischiPerLato } from './dischi.js'

describe('dischi sul bilanciere', () => {
  it('divide il carico sui due lati, dal più pesante', () => {
    expect(dischiPerLato(100)).toEqual({ dischi: [25, 15], totale: 100 })
    expect(dischiPerLato(62.5)).toEqual({ dischi: [20, 1.25], totale: 62.5 })
    expect(dischiPerLato(135, 'lb')).toEqual({ dischi: [45], totale: 135 })
  })
  it('non supera mai il carico chiesto', () => {
    for (let c = 20; c <= 300; c += 0.5) {
      const { totale } = dischiPerLato(c)
      expect(totale).toBeLessThanOrEqual(c)
      expect(c - totale).toBeLessThan(2.5)
    }
  })
  it('bilanciere vuoto e carichi troppo leggeri', () => {
    expect(dischiPerLato(20)).toEqual({ dischi: [], totale: 20 })
    expect(dischiPerLato(15)).toBeNull()
  })
  it('ogni disco ha un colore', () => {
    for (const u of Object.values(DISCHI)) for (const p of u.pesi) expect(u.colori[p], p).toBeTruthy()
  })
})
