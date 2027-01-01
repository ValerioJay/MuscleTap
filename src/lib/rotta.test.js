import { describe, expect, it } from 'vitest'
import { analizza } from './rotta.js'

describe('analizza', () => {
  it('riconosce le pagine', () => {
    expect(analizza('')).toEqual({ pagina: 'corpo' })
    expect(analizza('cerca')).toEqual({ pagina: 'cerca' })
    expect(analizza('muscolo/bicipite')).toEqual({ pagina: 'muscolo', id: 'bicipite', tipo: null })
    expect(analizza('muscolo/bicipite/allenamento')).toEqual({ pagina: 'muscolo', id: 'bicipite', tipo: 'allenamento' })
    expect(analizza('esercizio/squat-bilanciere')).toEqual({ pagina: 'esercizio', id: 'squat-bilanciere' })
    expect(analizza('attrezzi')).toEqual({ pagina: 'attrezzi' })
    expect(analizza('attrezzo/sbarra')).toEqual({ pagina: 'attrezzo', id: 'sbarra', gruppo: null })
    expect(analizza('attrezzo/sbarra/dorsali')).toEqual({ pagina: 'attrezzo', id: 'sbarra', gruppo: 'dorsali' })
    expect(analizza('esercizio')).toEqual({ pagina: 'corpo' })
    expect(analizza('boh')).toEqual({ pagina: 'corpo' })
  })
})
