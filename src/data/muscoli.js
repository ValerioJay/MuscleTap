// Database locale dei muscoli.
// Gruppi principali (gruppoPadre: null) = una zona della sagoma.
// Sotto-muscoli (capi, fasci) hanno gruppoPadre e usano la zona del gruppo.
// idZonaSagoma: id della zona nella sagoma (src/data/sagoma.js).
// zona: vista della sagoma (fronte/retro) in cui si vede meglio.
export const muscoli = [
  {
    id: 'tricipite',
    nome: 'Tricipite',
    zona: 'retro',
    idZonaSagoma: 'zona-tricipite',
    gruppoPadre: null,
    descrizione:
      'Sta dietro il braccio e distende il gomito. Lavora in tutte le spinte (panca, piegamenti, lento).',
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
    descrizione:
      'Sta davanti al braccio: piega il gomito e ruota il palmo verso l’alto.',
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
    descrizione:
      'Davanti alla coscia, distende il ginocchio. È il motore di squat, affondi e salite.',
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
  {
    id: 'pettorale',
    nome: 'Pettorale',
    zona: 'fronte',
    idZonaSagoma: 'zona-pettorale',
    gruppoPadre: null,
    descrizione:
      'Copre il petto e porta il braccio in avanti e verso il centro. Lavora nelle spinte orizzontali.',
    sinonimi: [
      'pettorali',
      'petto',
      'grande pettorale',
      'pecs',
      'torace',
      'davanti petto',
    ],
  },
  {
    id: 'deltoide',
    nome: 'Deltoide',
    zona: 'fronte',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: null,
    descrizione:
      'Avvolge la spalla e solleva il braccio in avanti, di lato e indietro.',
    sinonimi: [
      'deltoidi',
      'spalla',
      'spalle',
      'spalla davanti',
      'spalla dietro',
      'muscolo della spalla',
    ],
  },
  {
    id: 'avambraccio',
    nome: 'Avambraccio',
    zona: 'fronte',
    idZonaSagoma: 'zona-avambraccio',
    gruppoPadre: null,
    descrizione:
      'Muove polso e dita: è la base di una presa forte.',
    sinonimi: [
      'avambracci',
      'polso',
      'presa',
      'flessori del polso',
      'estensori del polso',
      'braccio sotto il gomito',
    ],
  },
  {
    id: 'addominali',
    nome: 'Addominali',
    zona: 'fronte',
    idZonaSagoma: 'zona-addominali',
    gruppoPadre: null,
    descrizione:
      'Il retto addominale flette il busto e stabilizza la colonna in quasi ogni esercizio.',
    sinonimi: [
      'addome',
      'retto addominale',
      'pancia',
      'addominali alti',
      'addominali bassi',
      'tartaruga',
    ],
  },
  {
    id: 'obliqui',
    nome: 'Obliqui',
    zona: 'fronte',
    idZonaSagoma: 'zona-obliqui',
    gruppoPadre: null,
    descrizione:
      'Sui fianchi: ruotano e inclinano il busto e proteggono la schiena dalle torsioni.',
    sinonimi: [
      'obliquo',
      'fianchi',
      'addominali laterali',
      'maniglie dell’amore',
      'lato della pancia',
    ],
  },
  {
    id: 'adduttori',
    nome: 'Adduttori',
    zona: 'fronte',
    idZonaSagoma: 'zona-adduttori',
    gruppoPadre: null,
    descrizione:
      'All’interno della coscia, avvicinano le gambe e stabilizzano il bacino.',
    sinonimi: [
      'adduttore',
      'interno coscia',
      'coscia interna',
      'inguine',
      'parte interna della coscia',
    ],
  },
  {
    id: 'tibiale',
    nome: 'Tibiale anteriore',
    zona: 'fronte',
    idZonaSagoma: 'zona-tibiale',
    gruppoPadre: null,
    descrizione:
      'Davanti allo stinco, solleva la punta del piede. Aiuta a camminare e correre senza dolori.',
    sinonimi: [
      'tibiale',
      'stinco',
      'davanti gamba',
      'parte anteriore della gamba',
      'gamba davanti sotto il ginocchio',
    ],
  },
  {
    id: 'trapezio',
    nome: 'Trapezio',
    zona: 'retro',
    idZonaSagoma: 'zona-trapezio',
    gruppoPadre: null,
    descrizione:
      'Dalla nuca a metà schiena: solleva, avvicina e abbassa le scapole.',
    sinonimi: [
      'trapezi',
      'collo',
      'base del collo',
      'spalle alte',
      'sopra le spalle',
    ],
  },
  {
    id: 'dorsale',
    nome: 'Gran dorsale',
    zona: 'retro',
    idZonaSagoma: 'zona-dorsale',
    gruppoPadre: null,
    descrizione:
      'Il muscolo più largo della schiena: porta il braccio in basso e indietro (trazioni, rematori).',
    sinonimi: [
      'dorsali',
      'dorso',
      'schiena',
      'schiena alta',
      'ali',
      'lat',
      'lati della schiena',
    ],
  },
  {
    id: 'lombari',
    nome: 'Lombari',
    zona: 'retro',
    idZonaSagoma: 'zona-lombari',
    gruppoPadre: null,
    descrizione:
      'Gli erettori della bassa schiena tengono il busto dritto e lo estendono.',
    sinonimi: [
      'lombare',
      'zona lombare',
      'schiena bassa',
      'bassa schiena',
      'erettori spinali',
      'reni',
    ],
  },
  {
    id: 'glutei',
    nome: 'Glutei',
    zona: 'retro',
    idZonaSagoma: 'zona-glutei',
    gruppoPadre: null,
    descrizione:
      'Estendono e aprono l’anca: sono la base di salti, scatti, squat e stacchi.',
    sinonimi: [
      'gluteo',
      'sedere',
      'gluteo grande',
      'natiche',
      'fondoschiena',
    ],
  },
  {
    id: 'femorali',
    nome: 'Femorali',
    zona: 'retro',
    idZonaSagoma: 'zona-femorali',
    gruppoPadre: null,
    descrizione:
      'Dietro la coscia: piegano il ginocchio ed estendono l’anca.',
    sinonimi: [
      'femorale',
      'ischiocrurali',
      'bicipite femorale',
      'dietro coscia',
      'coscia dietro',
      'parte posteriore della coscia',
    ],
  },
  {
    id: 'polpacci',
    nome: 'Polpacci',
    zona: 'retro',
    idZonaSagoma: 'zona-polpacci',
    gruppoPadre: null,
    descrizione:
      'Dietro la gamba: sollevano il tallone, fondamentali per camminare, correre e saltare.',
    sinonimi: [
      'polpaccio',
      'gastrocnemio',
      'soleo',
      'dietro gamba',
      'gamba dietro',
      'sotto il ginocchio dietro',
    ],
  },
  {
    id: 'collo',
    nome: 'Collo',
    zona: 'fronte',
    idZonaSagoma: 'zona-collo',
    gruppoPadre: null,
    descrizione:
      'Lo sternocleidomastoideo e i muscoli profondi girano e piegano la testa e la tengono stabile.',
    sinonimi: [
      'sternocleidomastoideo',
      'nuca',
      'cervicale',
      'muscoli del collo',
      'gola',
    ],
  },
  {
    id: 'flessori-anca',
    nome: 'Flessori dell’anca',
    zona: 'fronte',
    idZonaSagoma: 'zona-flessori-anca',
    gruppoPadre: null,
    descrizione:
      'Ileopsoas e compagni sollevano la coscia verso il busto. Si accorciano se si sta molto seduti.',
    sinonimi: [
      'ileopsoas',
      'psoas',
      'flessore dell’anca',
      'inguine davanti',
      'piega dell’anca',
      'anca davanti',
    ],
  },
  {
    id: 'tricipite-capo-lungo',
    nome: 'Capo lungo del tricipite',
    zona: 'retro',
    idZonaSagoma: 'zona-tricipite',
    gruppoPadre: 'tricipite',
    descrizione:
      'La parte interna e più grande: parte dalla scapola, lavora molto con il braccio sopra la testa.',
    sinonimi: [
      'capo lungo',
      'tricipite interno',
    ],
  },
  {
    id: 'tricipite-capo-laterale',
    nome: 'Capo laterale del tricipite',
    zona: 'retro',
    idZonaSagoma: 'zona-tricipite',
    gruppoPadre: 'tricipite',
    descrizione:
      'La parte esterna, quella che dà la forma a \'ferro di cavallo\'.',
    sinonimi: [
      'capo laterale',
      'tricipite esterno',
      'ferro di cavallo',
    ],
  },
  {
    id: 'bicipite-capo-lungo',
    nome: 'Capo lungo del bicipite',
    zona: 'fronte',
    idZonaSagoma: 'zona-bicipite',
    gruppoPadre: 'bicipite',
    descrizione:
      'La parte esterna del bicipite, dà il \'picco\'. Lavora di più con il braccio dietro il corpo.',
    sinonimi: [
      'capo lungo bicipite',
      'picco del bicipite',
      'bicipite esterno',
    ],
  },
  {
    id: 'bicipite-capo-breve',
    nome: 'Capo breve del bicipite',
    zona: 'fronte',
    idZonaSagoma: 'zona-bicipite',
    gruppoPadre: 'bicipite',
    descrizione:
      'La parte interna del bicipite, lavora di più con il braccio davanti al corpo.',
    sinonimi: [
      'capo breve',
      'bicipite interno',
    ],
  },
  {
    id: 'brachiale',
    nome: 'Brachiale',
    zona: 'fronte',
    idZonaSagoma: 'zona-bicipite',
    gruppoPadre: 'bicipite',
    descrizione:
      'Sta sotto il bicipite e piega il gomito con qualsiasi presa. Si allena bene con la presa a martello.',
    sinonimi: [
      'brachiale anteriore',
      'sotto il bicipite',
    ],
  },
  {
    id: 'retto-femorale',
    nome: 'Retto femorale',
    zona: 'fronte',
    idZonaSagoma: 'zona-quadricipite',
    gruppoPadre: 'quadricipite',
    descrizione:
      'Il capo centrale del quadricipite: distende il ginocchio e aiuta a sollevare la coscia.',
    sinonimi: [
      'retto femorale',
      'centro coscia',
    ],
  },
  {
    id: 'vasto-laterale',
    nome: 'Vasto laterale',
    zona: 'fronte',
    idZonaSagoma: 'zona-quadricipite',
    gruppoPadre: 'quadricipite',
    descrizione:
      'Il capo esterno del quadricipite, il più grande.',
    sinonimi: [
      'vasto esterno',
      'esterno coscia',
      'coscia esterna',
    ],
  },
  {
    id: 'vasto-mediale',
    nome: 'Vasto mediale',
    zona: 'fronte',
    idZonaSagoma: 'zona-quadricipite',
    gruppoPadre: 'quadricipite',
    descrizione:
      'Il capo interno a \'goccia\' sopra il ginocchio, importante per la stabilità della rotula.',
    sinonimi: [
      'goccia',
      'vasto interno',
      'sopra il ginocchio interno',
    ],
  },
  {
    id: 'pettorale-alto',
    nome: 'Pettorale alto (clavicolare)',
    zona: 'fronte',
    idZonaSagoma: 'zona-pettorale',
    gruppoPadre: 'pettorale',
    descrizione:
      'La parte sotto la clavicola, lavora di più nelle spinte inclinate verso l’alto.',
    sinonimi: [
      'petto alto',
      'fascio clavicolare',
      'pettorale superiore',
    ],
  },
  {
    id: 'pettorale-basso',
    nome: 'Pettorale basso (sternale)',
    zona: 'fronte',
    idZonaSagoma: 'zona-pettorale',
    gruppoPadre: 'pettorale',
    descrizione:
      'La parte centrale e bassa, lavora di più nelle spinte piane e declinate.',
    sinonimi: [
      'petto basso',
      'fascio sternale',
      'pettorale inferiore',
    ],
  },
  {
    id: 'deltoide-anteriore',
    nome: 'Deltoide anteriore',
    zona: 'fronte',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Il fascio davanti della spalla: porta il braccio in avanti.',
    sinonimi: [
      'spalla davanti',
      'deltoide frontale',
    ],
  },
  {
    id: 'deltoide-laterale',
    nome: 'Deltoide laterale',
    zona: 'fronte',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Il fascio di lato: apre il braccio e dà larghezza alle spalle.',
    sinonimi: [
      'spalla laterale',
      'deltoide medio',
      'spalla di lato',
    ],
  },
  {
    id: 'deltoide-posteriore',
    nome: 'Deltoide posteriore',
    zona: 'retro',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Il fascio dietro: porta il braccio indietro, utile per la postura.',
    sinonimi: [
      'spalla dietro',
      'deltoide dietro',
    ],
  },
  {
    id: 'flessori-avambraccio',
    nome: 'Flessori dell’avambraccio',
    zona: 'fronte',
    idZonaSagoma: 'zona-avambraccio',
    gruppoPadre: 'avambraccio',
    descrizione:
      'Il lato del palmo: chiudono la mano e piegano il polso. Contano per la presa.',
    sinonimi: [
      'flessori del polso',
      'interno avambraccio',
      'presa',
    ],
  },
  {
    id: 'estensori-avambraccio',
    nome: 'Estensori dell’avambraccio',
    zona: 'retro',
    idZonaSagoma: 'zona-avambraccio',
    gruppoPadre: 'avambraccio',
    descrizione:
      'Il lato del dorso della mano: aprono le dita e sollevano il polso.',
    sinonimi: [
      'estensori del polso',
      'esterno avambraccio',
      'gomito del tennista',
    ],
  },
  {
    id: 'trasverso',
    nome: 'Trasverso dell’addome',
    zona: 'fronte',
    idZonaSagoma: 'zona-addominali',
    gruppoPadre: 'addominali',
    descrizione:
      'Il muscolo profondo a \'cintura\': stringe la pancia e protegge la schiena.',
    sinonimi: [
      'addominale profondo',
      'core',
      'cintura addominale',
    ],
  },
  {
    id: 'erettori-spinali',
    nome: 'Erettori spinali',
    zona: 'retro',
    idZonaSagoma: 'zona-lombari',
    gruppoPadre: 'lombari',
    descrizione:
      'Corrono lungo la colonna e la tengono dritta.',
    sinonimi: [
      'erettori',
      'paravertebrali',
      'muscoli della colonna',
    ],
  },
  {
    id: 'quadrato-lombi',
    nome: 'Quadrato dei lombi',
    zona: 'retro',
    idZonaSagoma: 'zona-lombari',
    gruppoPadre: 'lombari',
    descrizione:
      'Ai lati della bassa schiena: inclina il busto e stabilizza il bacino.',
    sinonimi: [
      'quadrato lombare',
      'fianco schiena',
    ],
  },
  {
    id: 'trapezio-superiore',
    nome: 'Trapezio superiore',
    zona: 'retro',
    idZonaSagoma: 'zona-trapezio',
    gruppoPadre: 'trapezio',
    descrizione:
      'La parte alta verso il collo: solleva le spalle. Spesso è rigida per lo stress.',
    sinonimi: [
      'trapezio alto',
      'collo spalle',
    ],
  },
  {
    id: 'trapezio-medio-inferiore',
    nome: 'Trapezio medio e inferiore',
    zona: 'retro',
    idZonaSagoma: 'zona-trapezio',
    gruppoPadre: 'trapezio',
    descrizione:
      'Tra le scapole e sotto: le avvicina e le abbassa, chiave per una buona postura.',
    sinonimi: [
      'trapezio basso',
      'tra le scapole',
      'trapezio medio',
    ],
  },
  {
    id: 'romboidi',
    nome: 'Romboidi',
    zona: 'retro',
    idZonaSagoma: 'zona-dorsale',
    gruppoPadre: 'dorsale',
    descrizione:
      'Tra le scapole, sotto il trapezio: avvicinano le scapole.',
    sinonimi: [
      'romboide',
      'tra le scapole',
      'scapole',
    ],
  },
  {
    id: 'grande-rotondo',
    nome: 'Grande rotondo',
    zona: 'retro',
    idZonaSagoma: 'zona-dorsale',
    gruppoPadre: 'dorsale',
    descrizione:
      'Piccolo muscolo sotto l’ascella che aiuta il gran dorsale.',
    sinonimi: [
      'rotondo',
      'sotto ascella',
    ],
  },
  {
    id: 'grande-gluteo',
    nome: 'Grande gluteo',
    zona: 'retro',
    idZonaSagoma: 'zona-glutei',
    gruppoPadre: 'glutei',
    descrizione:
      'Il gluteo più grande: estende l’anca, spinge in salita e nei salti.',
    sinonimi: [
      'gluteo massimo',
      'gluteo grande',
    ],
  },
  {
    id: 'medio-gluteo',
    nome: 'Medio gluteo',
    zona: 'retro',
    idZonaSagoma: 'zona-glutei',
    gruppoPadre: 'glutei',
    descrizione:
      'Sul lato alto del bacino: apre la gamba e tiene il bacino dritto quando cammini.',
    sinonimi: [
      'gluteo medio',
      'abduttori',
      'esterno anca',
      'fianco gluteo',
    ],
  },
  {
    id: 'bicipite-femorale',
    nome: 'Bicipite femorale',
    zona: 'retro',
    idZonaSagoma: 'zona-femorali',
    gruppoPadre: 'femorali',
    descrizione:
      'Il femorale esterno, il più coinvolto negli scatti.',
    sinonimi: [
      'femorale esterno',
    ],
  },
  {
    id: 'semitendinoso',
    nome: 'Semitendinoso e semimembranoso',
    zona: 'retro',
    idZonaSagoma: 'zona-femorali',
    gruppoPadre: 'femorali',
    descrizione:
      'I femorali interni: piegano il ginocchio ed estendono l’anca.',
    sinonimi: [
      'femorale interno',
      'semimembranoso',
    ],
  },
  {
    id: 'gastrocnemio',
    nome: 'Gastrocnemio',
    zona: 'retro',
    idZonaSagoma: 'zona-polpacci',
    gruppoPadre: 'polpacci',
    descrizione:
      'Il polpaccio visibile a \'cuore\': lavora di più a gamba tesa.',
    sinonimi: [
      'gemelli',
      'polpaccio esterno',
    ],
  },
  {
    id: 'soleo',
    nome: 'Soleo',
    zona: 'retro',
    idZonaSagoma: 'zona-polpacci',
    gruppoPadre: 'polpacci',
    descrizione:
      'Sotto il gastrocnemio: lavora di più a ginocchio piegato e regge la corsa lunga.',
    sinonimi: [
      'soleo',
      'polpaccio profondo',
    ],
  },
]

export const perId = Object.fromEntries(muscoli.map((m) => [m.id, m]))
export const gruppi = muscoli.filter((m) => !m.gruppoPadre)
export const sottoMuscoli = (id) => muscoli.filter((m) => m.gruppoPadre === id)
export const gruppoDi = (m) => (m.gruppoPadre ? perId[m.gruppoPadre] : m)
