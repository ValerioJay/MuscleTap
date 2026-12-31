import { afterEach, describe, expect, it } from 'vitest'
import { esercizi } from '../data/esercizi.js'
import { muscoli, perId } from '../data/muscoli.js'
import { imposta } from '../lib/impostazioni.js'
import { anatomiaDi, istruzioniEsercizio, nomeEsercizio, nomeMuscolo, t } from './index.js'
import { eserciziEn } from './en/esercizi.js'
import { testi } from './testi.js'

afterEach(() => imposta('lingua', 'it'))

describe('esercizi MoveKit', () => {
  it('ognuno ha i passi in italiano e in inglese', async () => {
    const { default: passi } = await import('../data/passi-movekit.js')
    const mk = esercizi.filter((e) => e.fonte === 'movekit')
    expect(Object.keys(passi).length).toBe(mk.length)
    for (const e of mk) for (const l of ['it', 'en']) expect(passi[e.id][l].length, e.id).toBeGreaterThan(1)
  })
})

describe('traduzioni', () => {
  it('ogni testo italiano ha la versione inglese', () => {
    for (const k of Object.keys(testi.it)) expect(testi.en[k], k).toBeTruthy()
  })
  it('sostituisce le variabili', () => {
    expect(t('lista.altri', { n: 5 })).toBe('Mostra altri 5 esercizi')
  })
  it('in inglese mostra nomi, esercizi e anatomia in inglese', () => {
    imposta('lingua', 'en')
    expect(t('nav.corpo')).toBe('Body')
    expect(nomeMuscolo(perId.quadricipite)).toBe('Quadriceps')
    for (const m of muscoli) expect(anatomiaDi(m.id)?.azione, m.id).toBeTruthy()
    for (const e of esercizi) {
      expect(e.en ?? eserciziEn[e.id], e.id).toBeTruthy()
      expect(nomeEsercizio(e).length, e.id).toBeGreaterThan(2)
      expect(istruzioniEsercizio(e).length, e.id).toBeGreaterThan(10)
    }
  })
})
