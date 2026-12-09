import { describe, expect, it } from 'vitest'
import { muscoli } from './muscoli.js'
import { zone } from './sagoma.js'

describe('sagoma', () => {
  it('ogni muscolo del DB ha la sua zona nella vista giusta', () => {
    for (const m of muscoli) {
      const z = zone.find((z) => z.id === m.idZonaSagoma && z.vista === m.zona)
      expect(z, m.id).toBeTruthy()
      expect(z.muscoloId).toBe(m.id)
    }
  })
  it('nessuna zona doppia nella stessa vista', () => {
    const chiavi = zone.map((z) => `${z.vista}/${z.id}`)
    expect(new Set(chiavi).size).toBe(chiavi.length)
  })
})
