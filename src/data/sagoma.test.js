import { describe, expect, it } from 'vitest'
import { muscoli, perId } from './muscoli.js'
import { idsEvidenziati, muscoliDisegnati, pannelli, sagome } from './sagoma.js'

describe('sagoma', () => {
  it('ogni pannello toccabile porta a un muscolo del DB', () => {
    for (const id of muscoliDisegnati) expect(perId[id], id).toBeTruthy()
  })
  it('ogni muscolo del DB si può evidenziare sulla sagoma', () => {
    for (const m of muscoli) {
      const ids = idsEvidenziati(m)
      expect(pannelli.some((p) => ids.has(p.m)), m.id).toBe(true)
    }
  })
  it('ha la sagoma di fronte e di retro', () => {
    expect(sagome.fronte.paths.length).toBeGreaterThan(0)
    expect(sagome.retro.paths.length).toBeGreaterThan(0)
  })
})
