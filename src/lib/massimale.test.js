import { describe, expect, it } from 'vitest'
import { arrotonda, caricoKg, caricoPeso, converti, formattaIntervallo, formattaKg, formattaPeso, stimaMassimale } from './massimale.js'

describe('stimaMassimale (Epley)', () => {
  it('100 kg × 10 ripetizioni ≈ 133,3 kg', () => {
    expect(stimaMassimale(100, 10)).toBeCloseTo(133.33, 1)
  })
  it('con 1 ripetizione restituisce il peso', () => {
    expect(stimaMassimale(80, 1)).toBe(80)
  })
  it('accetta stringhe numeriche', () => {
    expect(stimaMassimale('60', '5')).toBeCloseTo(70, 5)
  })
  it('restituisce null per valori non validi', () => {
    expect(stimaMassimale('', 5)).toBeNull()
    expect(stimaMassimale(0, 5)).toBeNull()
    expect(stimaMassimale(50, 0)).toBeNull()
    expect(stimaMassimale(50, 2.5)).toBeNull()
  })
})

describe('caricoKg', () => {
  it('calcola e arrotonda al mezzo chilo', () => {
    expect(caricoKg(133.33, [80, 90])).toEqual([106.5, 120])
    expect(arrotonda(52.26)).toBe(52.5)
  })
  it('formatta con la virgola', () => {
    expect(formattaKg(52.5)).toBe('52,5 kg')
  })
})

describe('unità kg/lb', () => {
  it('arrotonda le libbre all’unità', () => {
    expect(caricoPeso(225, [80, 90], 'lb')).toEqual([180, 203])
    expect(caricoPeso(133.33, [80, 90], 'kg')).toEqual([106.5, 120])
  })
  it('converte kg e lb', () => {
    expect(converti(100, 'kg', 'lb')).toBeCloseTo(220.46, 1)
    expect(converti(220.46, 'lb', 'kg')).toBeCloseTo(100, 1)
    expect(converti(50, 'kg', 'kg')).toBe(50)
  })
  it('formatta nella lingua scelta', () => {
    expect(formattaPeso(52.5, 'kg', 'it')).toBe('52,5 kg')
    expect(formattaPeso(52.5, 'lb', 'en')).toBe('52.5 lb')
    expect(formattaIntervallo([100, 110], 'lb', 'en')).toBe('100-110 lb')
    expect(formattaIntervallo([60, 60], 'kg', 'it')).toBe('60 kg')
  })
})
