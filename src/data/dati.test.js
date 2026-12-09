import { describe, expect, it } from 'vitest'
import { muscoli } from './muscoli.js'
import { esercizi, eserciziPer } from './esercizi.js'
import { formattaRecupero, prescrizioni, tipi } from './prescrizioni.js'

describe('database', () => {
  it('ogni muscolo ha almeno un esercizio per ogni tipo', () => {
    for (const m of muscoli) for (const t of tipi) {
      expect(eserciziPer(m.id, t.id).length, `${m.id} / ${t.id}`).toBeGreaterThan(0)
    }
  })
  it('ogni esercizio usa un tipo e muscoli esistenti', () => {
    const idTipi = tipi.map((t) => t.id)
    const idMuscoli = muscoli.map((m) => m.id)
    for (const e of esercizi) {
      expect(idTipi).toContain(e.tipo)
      for (const m of e.muscoli) expect(idMuscoli).toContain(m)
    }
  })
  it('formatta il recupero', () => {
    expect(formattaRecupero(prescrizioni.forza.recuperoSec)).toBe('2-5 min')
    expect(formattaRecupero(prescrizioni.resistenza.recuperoSec)).toBe('30-90 s')
  })
})

describe('database completo', () => {
  it('ogni muscolo ha almeno due esercizi di allenamento', () => {
    for (const m of muscoli) expect(eserciziPer(m.id, 'allenamento').length, m.id).toBeGreaterThanOrEqual(2)
  })
  it('id degli esercizi unici', () => {
    expect(new Set(esercizi.map((e) => e.id)).size).toBe(esercizi.length)
  })
})
