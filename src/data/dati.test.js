import { describe, expect, it } from 'vitest'
import { muscoli } from './muscoli.js'
import { anatomia } from './anatomia.js'
import { categoriaAttrezzo, esercizi, eserciziPer, eserciziSpecifici, ordinaPerLivello } from './esercizi.js'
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
  it('ogni sotto-muscolo ha un gruppo padre esistente', () => {
    for (const m of muscoli.filter((x) => x.gruppoPadre)) {
      expect(muscoli.find((g) => g.id === m.gruppoPadre && !g.gruppoPadre), m.id).toBeTruthy()
    }
  })
  it('ogni sotto-muscolo ha almeno un esercizio di allenamento suo', () => {
    for (const m of muscoli.filter((x) => x.gruppoPadre)) {
      expect(eserciziSpecifici(m.id, 'allenamento').length, m.id).toBeGreaterThan(0)
    }
  })
  it('ogni gruppo ha almeno tre esercizi di allenamento', () => {
    for (const m of muscoli.filter((x) => !x.gruppoPadre)) expect(eserciziPer(m.id, 'allenamento').length, m.id).toBeGreaterThanOrEqual(3)
  })
  it('id degli esercizi unici', () => {
    expect(new Set(esercizi.map((e) => e.id)).size).toBe(esercizi.length)
  })
})

describe('esercizi importati', () => {
  it('ogni esercizio ha nome e istruzioni in italiano', () => {
    for (const e of esercizi) {
      expect(e.nome.length, e.id).toBeGreaterThan(3)
      expect(e.istruzioni.length, e.id).toBeGreaterThan(20)
    }
  })
  it('mette prima gli esercizi in cui il muscolo è il principale', () => {
    const [primo] = eserciziSpecifici('deltoide', 'allenamento')
    expect(primo.muscoli[0].startsWith('deltoide')).toBe(true)
  })
  it('classifica l’attrezzatura', () => {
    expect(categoriaAttrezzo({ attrezzatura: 'corpo libero' })).toBe('corpo')
    expect(categoriaAttrezzo({ attrezzatura: 'sbarra' })).toBe('corpo')
    expect(categoriaAttrezzo({ attrezzatura: 'manubri, panca' })).toBe('manubri')
    expect(categoriaAttrezzo({ attrezzatura: 'bilanciere o manubri' })).toBe('bilanciere')
    expect(categoriaAttrezzo({ attrezzatura: 'bilanciere EZ, panca' })).toBe('bilanciere')
    expect(categoriaAttrezzo({ attrezzatura: 'cavo alto con barra' })).toBe('macchine')
    expect(categoriaAttrezzo({ attrezzatura: 'leg press' })).toBe('macchine')
  })
  it('ogni muscolo ha la scheda anatomica', () => {
    for (const m of muscoli) expect(anatomia[m.id], m.id).toBeTruthy()
  })
})

describe('ordinaPerLivello', () => {
  const lista = [{ id: 'a', livello: 'esperto' }, { id: 'b' }, { id: 'c', livello: 'intermedio' }, { id: 'd', livello: 'principiante' }]
  it('per chi inizia mette prima gli esercizi semplici', () => {
    expect(ordinaPerLivello(lista, 'principiante').map((e) => e.id)).toEqual(['b', 'd', 'c', 'a'])
  })
  it('per gli esperti lascia l’ordine originale', () => {
    expect(ordinaPerLivello(lista, 'esperto')).toBe(lista)
  })
})
