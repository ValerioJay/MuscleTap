import { describe, expect, it } from 'vitest'
import { attrezzi, attrezzoPerId, eserciziAttrezzo, filtraPerGruppo, gruppiDi, ID_PRECISATI, usaAttrezzo } from './attrezzi.js'
import { DISEGNATI } from '../components/DisegnoAttrezzo.jsx'
import { esercizi, esercizioPerId } from './esercizi.js'

const ids = (attrezzo) => eserciziAttrezzo(attrezzo).map((e) => e.id)

describe('attrezzi', () => {
  it('ogni esercizio si trova partendo da almeno un attrezzo', () => {
    for (const e of esercizi) expect(attrezzi.some((a) => usaAttrezzo(e, a)), `${e.id}: ${e.attrezzatura}`).toBe(true)
  })
  it('ogni attrezzo ha esercizi e id unico', () => {
    for (const a of attrezzi) expect(eserciziAttrezzo(a.id).length, a.id).toBeGreaterThan(0)
    expect(Object.keys(attrezzoPerId).length).toBe(attrezzi.length)
  })
  it('ogni attrezzo ha il suo disegno', () => {
    expect([...DISEGNATI].sort()).toEqual(attrezzi.map((a) => a.id).sort())
  })
  it('le precisazioni riguardano esercizi esistenti', () => {
    for (const id of ID_PRECISATI) expect(esercizioPerId(id), id).toBeTruthy()
  })
  it('la sbarra comprende le trazioni segnate come corpo libero e non il bilanciere', () => {
    expect(ids('sbarra')).toEqual(expect.arrayContaining(['fedb-pullups', 'fedb-chin-up', 'mk-archer-pull-up', 'ginocchia-al-petto-sbarra']))
    expect(ids('sbarra')).not.toContain('curl-bilanciere')
    expect(ids('corpo-libero')).not.toContain('fedb-pullups')
  })
  it('un esercizio con due attrezzi sta in entrambi', () => {
    expect(ids('manubri')).toContain('croci-manubri')
    expect(ids('panca')).toContain('croci-manubri')
  })
  it('non confonde dischi, corde e cavi', () => {
    expect(ids('disco')).not.toContain('mk-body-saw')
    expect(ids('corda')).toEqual(['salti-funicella'])
  })
  it('filtra per gruppo muscolare con i conteggi giusti', () => {
    const elenco = eserciziAttrezzo('sbarra')
    for (const { id, quanti } of gruppiDi(elenco)) expect(filtraPerGruppo(elenco, id, 'principiante').length, id).toBe(quanti)
    expect(filtraPerGruppo(elenco, null, 'esperto')).toBe(elenco)
  })
})
