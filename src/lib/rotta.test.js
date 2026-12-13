import { describe, expect, it } from 'vitest'
import { analizza } from './rotta.js'

describe('analizza', () => {
  it('riconosce le pagine', () => {
    expect(analizza('')).toEqual({ pagina: 'corpo' })
    expect(analizza('cerca')).toEqual({ pagina: 'cerca' })
    expect(analizza('muscolo/bicipite')).toEqual({ pagina: 'muscolo', id: 'bicipite', tipo: null })
    expect(analizza('muscolo/bicipite/allenamento')).toEqual({ pagina: 'muscolo', id: 'bicipite', tipo: 'allenamento' })
    expect(analizza('boh')).toEqual({ pagina: 'corpo' })
  })
})
