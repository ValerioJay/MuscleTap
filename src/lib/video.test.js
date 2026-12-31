import { describe, expect, it } from 'vitest'
import { esercizi, esercizioPerId } from '../data/esercizi.js'
import { videoDi } from './video.js'

describe('video 3D', () => {
  it('senza video nostri porta alla pagina MoveKit', () => {
    expect(videoDi(esercizioPerId('mk-kettlebell-swing'), '', '')).toEqual({ pagina: 'https://movekit.com/exercises/kettlebell-swing' })
  })
  it('un esercizio nostro usa il video del gemello MoveKit', () => {
    expect(videoDi(esercizioPerId('hip-thrust'), './v/', 'barbell-hip-thrust').clip).toBe('./v/barbell-hip-thrust.mp4')
    expect(videoDi(esercizioPerId('hip-thrust'), './v/', 'altro').clip).toBeUndefined()
  })
  it('chi non ha un gemello non ha video', () => {
    expect(videoDi(esercizioPerId('stretch-peronei'))).toBeNull()
  })
  it('la maggior parte degli esercizi ha un video', () => {
    expect(esercizi.filter((e) => videoDi(e)).length).toBeGreaterThan(700)
  })
})
