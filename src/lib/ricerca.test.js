import { describe, expect, it } from 'vitest'
import { esercizi } from '../data/esercizi.js'
import { nomiEsercizio } from '../i18n/index.js'
import { muscoli, perId } from '../data/muscoli.js'
import { cercaEsercizi, cercaMuscoli, normalizza, voceEsercizio } from './ricerca.js'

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

describe('cercaEsercizi', () => {
  const voci = esercizi.map((e) => {
    const m = perId[e.muscoli[0]]
    return voceEsercizio(e, nomiEsercizio(e), [m.nome, ...m.sinonimi, e.attrezzatura])
  })
  const nomi = (q) => cercaEsercizi(q, voci).map((e) => e.nome)

  it('trova per nome, con il più pertinente in alto', () => {
    expect(nomi('squat')[0]).toMatch(/^Squat/)
    expect(nomi('SQUAT').length).toBeGreaterThan(60)
    expect(nomi('panca piana')[0]).toMatch(/^Panca piana/)
  })
  it('singolare e plurale danno gli stessi esercizi', () => {
    expect(nomi('stacchi')).toContain('Stacco da terra')
    expect(nomi('trazione')).toContain('Trazioni alla sbarra')
  })
  it('ignora ordine e paroline', () => {
    expect(nomi('bilanciere squat')).toContain('Squat con bilanciere')
    expect(nomi('squat bilanciere')).toContain('Squat con bilanciere')
  })
  it('trova anche con il nome inglese', () => {
    expect(nomi('bench press').length).toBeGreaterThan(0)
  })
  it('muscolo e attrezzo restringono, ma da soli non bastano', () => {
    const curl = nomi('curl bicipite')
    expect(curl.length).toBeGreaterThan(0)
    expect(curl.length).toBeLessThan(nomi('curl').length)
    expect(nomi('sedere')).toEqual([])
  })
  it('niente risultati per testo vuoto, troppo corto o sconosciuto', () => {
    for (const q of ['', ' ', 's', 'con', 'xyzxyz']) expect(nomi(q), q).toEqual([])
  })
})

describe('normalizza', () => {
  it('toglie accenti e punteggiatura', () => {
    expect(normalizza('  Più   giù, là! ')).toBe('piu giu la')
  })
})
