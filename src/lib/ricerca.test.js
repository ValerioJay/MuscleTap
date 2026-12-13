import { describe, expect, it } from 'vitest'
import { muscoli } from '../data/muscoli.js'
import { cercaMuscoli, normalizza } from './ricerca.js'

const ids = (q) => cercaMuscoli(q, muscoli).map((r) => r.muscolo.id)

describe('cercaMuscoli', () => {
  it('query vuota restituisce tutti i muscoli', () => {
    expect(ids('')).toHaveLength(muscoli.length)
  })
  it('trova per nome, anche parziale e senza maiuscole', () => {
    expect(ids('Tricip')[0]).toBe('tricipite')
    expect(ids('Tricip')).toContain('tricipite-capo-lungo')
    expect(ids('QUADRICIPITE')[0]).toBe('quadricipite')
  })
  it('trova per sinonimo', () => {
    expect(ids('dietro braccio')).toEqual(['tricipite'])
    expect(ids('retro braccio')).toEqual(['tricipite'])
    expect(ids('sopra il gomito dietro')).toEqual(['tricipite'])
    expect(ids('coscia')[0]).toBe('quadricipite')
    expect(ids('dietro coscia')[0]).toBe('femorali')
    expect(ids('schiena bassa')).toEqual(['lombari'])
    expect(ids('sedere')).toEqual(['glutei'])
  })
  it('trova con parole in ordine diverso', () => {
    expect(ids('braccio dietro')).toEqual(['tricipite'])
    expect(ids('gomito dietro')).toEqual(['tricipite'])
  })
  it('"braccio" trova i muscoli del braccio', () => {
    expect(ids('braccio')).toEqual(expect.arrayContaining(['avambraccio', 'bicipite', 'tricipite']))
  })
  it('restituisce il sinonimo corrispondente', () => {
    expect(cercaMuscoli('retro braccio', muscoli)[0].corrispondenza).toBe('retro braccio')
  })
  it('nessun risultato per testo sconosciuto', () => {
    expect(ids('orecchio')).toEqual([])
  })
  it('trova i nuovi gruppi', () => {
    expect(ids('polpaccio')[0]).toBe('polpacci')
    expect(ids('psoas')).toEqual(['flessori-anca', 'ileopsoas'])
    expect(ids('goccia')).toEqual(['vasto-mediale'])
    expect(ids('petto')[0]).toBe('pettorale')
  })
})

describe('normalizza', () => {
  it('toglie accenti e punteggiatura', () => {
    expect(normalizza('  Più   giù, là! ')).toBe('piu giu la')
  })
})
