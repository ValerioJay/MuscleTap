// Sagoma del corpo: zone SVG per muscolo (viewBox 0 0 200 420, centro x = 100).
// I path sono disegnati sul lato sinistro; `simmetrica: true` li specchia
// anche a destra. `muscoloId` collega la zona al database: se il muscolo
// non è ancora nel DB la zona resta visibile ma disattivata.

export const VIEWBOX = '0 0 200 420'

// Contorno del corpo (lato sinistro, specchiato), uguale per fronte e retro.
export const contorno = {
  testa: 'M100,8 C88,8 82,18 82,32 C82,46 90,56 100,56 Z',
  collo: 'M100,50 L92,50 L91,64 L100,66 Z',
  busto:
    'M100,56 L91,56 L90,64 Q84,70 72,71 Q60,73 58,84 L66,104 L72,150 L72,196 L66,228 L70,244 L100,248 Z',
  braccio:
    'M58,74 Q49,77 49,92 L46,125 L44,160 L39,200 L37,236 Q33,252 39,264 Q47,268 50,256 L52,238 L57,200 L60,166 L63,128 L66,100 Z',
  gamba:
    'M66,224 Q63,270 68,318 L72,332 L73,392 L70,408 Q82,414 96,410 L96,392 L98,332 L99,300 L100,250 L100,232 Z',
}

const zona = (id, nome, vista, d, simmetrica = true) => ({
  id: `zona-${id}`,
  muscoloId: id,
  nome,
  vista,
  d,
  simmetrica,
})

const DELTOIDE = 'M58,78 Q50,80 50,94 L51,110 Q60,104 66,96 Q66,84 58,78 Z'
const BRACCIO_SUP = 'M51,116 Q48,136 49,158 Q54,163 59,158 Q63,134 62,110 Q56,108 51,116 Z'
const AVAMBRACCIO = 'M45,170 L40,214 Q45,222 50,214 L57,172 Q51,165 45,170 Z'

export const zone = [
  // Fronte
  zona('collo', 'Collo', 'fronte', 'M92,52 Q95,58 100,64 L100,67 Q93,66 90,63 Z'),
  zona('deltoide', 'Deltoide', 'fronte', DELTOIDE),
  zona('pettorale', 'Pettorale', 'fronte', 'M99,78 L74,78 Q64,84 66,98 Q72,114 99,112 Z'),
  zona('bicipite', 'Bicipite', 'fronte', BRACCIO_SUP),
  zona('avambraccio', 'Avambraccio', 'fronte', AVAMBRACCIO),
  zona('addominali', 'Addominali', 'fronte', 'M87,118 L113,118 L113,196 Q100,204 87,196 Z', false),
  zona('obliqui', 'Obliqui', 'fronte', 'M74,120 L84,122 L84,196 L76,200 L72,160 Z'),
  zona('flessori-anca', 'Flessori dell’anca', 'fronte', 'M77,206 L86,204 L93,244 Q84,242 74,244 Z'),
  zona('quadricipite', 'Quadricipite', 'fronte', 'M70,250 Q67,286 76,318 Q84,324 92,316 L91,256 Q80,246 70,250 Z'),
  zona('adduttori', 'Adduttori', 'fronte', 'M93,256 L99,254 L99,290 Q96,300 93,296 Z'),
  zona('tibiale', 'Tibiale anteriore', 'fronte', 'M76,338 Q74,365 78,392 L85,392 Q85,362 83,338 Z'),
  // Retro
  zona('trapezio', 'Trapezio', 'retro', 'M89,58 L111,58 L126,72 L110,84 L100,122 L90,84 L74,72 Z', false),
  zona('deltoide', 'Deltoide', 'retro', DELTOIDE),
  zona('tricipite', 'Tricipite', 'retro', BRACCIO_SUP),
  zona('avambraccio', 'Avambraccio', 'retro', AVAMBRACCIO),
  zona('dorsale', 'Gran dorsale', 'retro', 'M72,90 L87,90 L96,130 L94,168 L80,180 L72,150 L68,108 Z'),
  zona('lombari', 'Lombari', 'retro', 'M88,174 L112,174 L114,208 L86,208 Z', false),
  zona('glutei', 'Glutei', 'retro', 'M70,214 Q66,236 72,252 Q86,262 99,254 L99,216 Q84,208 70,214 Z'),
  zona('femorali', 'Femorali', 'retro', 'M71,264 Q70,292 76,318 L92,318 Q98,290 97,264 Q84,270 71,264 Z'),
  zona('polpacci', 'Polpacci', 'retro', 'M75,338 Q70,360 78,382 L94,382 Q98,360 95,338 Q85,332 75,338 Z'),
]

export const zonePer = (vista) => zone.filter((z) => z.vista === vista)

// Specchia un path sul lato destro (x -> 200 - x).
export const SPECCHIO = 'translate(200 0) scale(-1 1)'
