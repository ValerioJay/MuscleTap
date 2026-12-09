import { describe, expect, it } from 'vitest'
import { muscoli } from '../data/muscoli.js'
import { cercaMuscoli, normalizza } from './ricerca.js'

const ids = (q) => cercaMuscoli(q, muscoli).map((r) => r.muscolo.id)

describe('cercaMuscoli', () => {
  it('query vuota restituisce tutti i muscoli', () => {
    expect(ids('')).toHaveLength(muscoli.length)
  })
  it('trova per nome, anche parziale e senza maiuscole', () => {
    expect(ids('Tricip')).toEqual(['tricipite'])
    expect(ids('QUADRICIPITE')).toEqual(['quadricipite'])
  })
  it('trova per sinonimo', () => {
    expect(ids('dietro braccio')).toEqual(['tricipite'])
    expect(ids('retro braccio')).toEqual(['tricipite'])
    expect(ids('sopra il gomito dietro')).toEqual(['tricipite'])
    expect(ids('coscia')).toEqual(['quadricipite'])
  })
  it('trova con parole in ordine diverso', () => {
    expect(ids('braccio dietro')).toEqual(['tricipite'])
    expect(ids('gomito dietro')).toEqual(['tricipite'])
  })
  it('"braccio" trova sia bicipite sia tricipite', () => {
    expect(ids('braccio').sort()).toEqual(['bicipite', 'tricipite'])
  })
  it('restituisce il sinonimo corrispondente', () => {
    expect(cercaMuscoli('retro braccio', muscoli)[0].corrispondenza).toBe('retro braccio')
  })
  it('nessun risultato per testo sconosciuto', () => {
    expect(ids('polpaccio')).toEqual([])
  })
})

describe('normalizza', () => {
  it('toglie accenti e punteggiatura', () => {
    expect(normalizza('  Più   giù, là! ')).toBe('piu giu la')
  })
})
