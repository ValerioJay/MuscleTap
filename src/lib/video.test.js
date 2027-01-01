import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { esercizi, esercizioPerId } from '../data/esercizi.js'
import { videoDi, videoOriginali } from './video.js'

describe('video 3D', () => {
  it('senza video nostri porta alla pagina MoveKit', () => {
    expect(videoDi(esercizioPerId('mk-kettlebell-swing'), '', '')).toEqual({ pagina: 'https://movekit.com/exercises/kettlebell-swing' })
  })
  it('un esercizio nostro usa il video del gemello MoveKit', () => {
    expect(videoDi(esercizioPerId('hip-thrust'), './v/', 'barbell-hip-thrust').clip).toBe('./v/barbell-hip-thrust.mp4')
    expect(videoDi(esercizioPerId('hip-thrust'), './v/', 'altro').clip).toBeUndefined()
  })
  it('i video creati da noi esistono e si vedono dentro l’app', () => {
    for (const id of videoOriginali) {
      const v = videoDi(esercizioPerId(id))
      expect(existsSync(v.clip.replace('./', 'public/')), v.clip).toBe(true)
      expect(existsSync(v.poster.replace('./', 'public/')), v.poster).toBe(true)
    }
  })
  it('chi non ha un gemello non ha video', () => {
    expect(videoDi(esercizioPerId('stretch-peronei'))).toBeNull()
  })
  it('la maggior parte degli esercizi ha un video', () => {
    expect(esercizi.filter((e) => videoDi(e)).length).toBeGreaterThan(700)
  })
})
