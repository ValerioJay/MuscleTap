// Database locale dei muscoli (v1: gruppi principali).
// gruppoPadre: per ora null; servirà in futuro per i sotto-muscoli
// (es. capo lungo del tricipite -> gruppoPadre: 'tricipite').
// idZonaSagoma: id del path SVG nella sagoma (da disegnare più avanti).
export const muscoli = [
  {
    id: 'tricipite',
    nome: 'Tricipite',
    zona: 'retro',
    idZonaSagoma: 'zona-tricipite',
    gruppoPadre: null,
    sinonimi: [
      'tricipiti',
      'tricipite brachiale',
      'dietro braccio',
      'retro braccio',
      'parte posteriore del braccio',
      'sopra il gomito dietro',
      'braccio dietro',
    ],
  },
  {
    id: 'bicipite',
    nome: 'Bicipite',
    zona: 'fronte',
    idZonaSagoma: 'zona-bicipite',
    gruppoPadre: null,
    sinonimi: [
      'bicipiti',
      'bicipite brachiale',
      'davanti braccio',
      'fronte braccio',
      'parte anteriore del braccio',
      'braccio davanti',
      'muscolo del braccio',
    ],
  },
  {
    id: 'quadricipite',
    nome: 'Quadricipite',
    zona: 'fronte',
    idZonaSagoma: 'zona-quadricipite',
    gruppoPadre: null,
    sinonimi: [
      'quadricipiti',
      'quadricipite femorale',
      'coscia',
      'davanti coscia',
      'coscia davanti',
      'parte anteriore della coscia',
      'sopra il ginocchio',
      'gamba davanti',
    ],
  },
]
