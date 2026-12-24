// Animazioni SVG con Anime.js. Le transizioni dei componenti usano invece Motion.
import { animate, stagger } from 'animejs'

export const pocoMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// I pannelli si accendono uno dopo l'altro, dalla testa ai piedi.
export function accendiPannelli(svg) {
  if (pocoMovimento()) return null
  const pannelli = [...svg.querySelectorAll('.pannello')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
  return animate(pannelli, { opacity: [0.1, 1], duration: 260, delay: stagger(5), ease: 'outQuad' })
}

// Un cerchio che si allarga dal punto toccato.
export function onda(cerchio, x, y) {
  if (pocoMovimento()) return
  cerchio.setAttribute('cx', x)
  cerchio.setAttribute('cy', y)
  animate(cerchio, { r: [8, 90], opacity: [1, 0], duration: 480, ease: 'outQuart' })
}

// Sposta l'inquadratura (viewBox) fino al riquadro indicato.
export function inquadra(svg, da, a) {
  const scrivi = (v) => svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`)
  if (pocoMovimento()) {
    scrivi(a)
    return null
  }
  const v = { ...da }
  scrivi(v)
  return animate(v, { ...a, duration: 850, delay: 120, ease: 'inOutCubic', onUpdate: () => scrivi(v) })
}

// I dischi scivolano sul bilanciere da fuori.
export function infilaDischi(svg) {
  if (pocoMovimento()) return null
  return ['sinistra', 'destra'].map((lato) =>
    animate(svg.querySelectorAll(`.${lato}`), {
      translateX: [lato === 'sinistra' ? -70 : 70, 0],
      opacity: [0, 1],
      duration: 320,
      delay: stagger(60),
      ease: 'outCubic',
    }),
  )
}
