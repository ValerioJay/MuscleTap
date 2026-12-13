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
  {
    id: 'tricipite-capo-mediale',
    nome: 'Capo mediale del tricipite',
    zona: 'retro',
    idZonaSagoma: 'zona-tricipite',
    gruppoPadre: 'tricipite',
    descrizione:
      'Il capo più profondo, vicino al gomito: lavora in ogni estensione, anche leggera.',
    sinonimi: [
      'capo mediale',
      'tricipite profondo',
    ],
  },
  {
    id: 'coracobrachiale',
    nome: 'Coracobrachiale',
    zona: 'fronte',
    idZonaSagoma: 'zona-bicipite',
    gruppoPadre: 'bicipite',
    descrizione:
      'Piccolo muscolo nella parte alta e interna del braccio: porta il braccio avanti e verso il petto.',
    sinonimi: [
      'coraco brachiale',
      'interno braccio alto',
    ],
  },
  {
    id: 'brachioradiale',
    nome: 'Brachioradiale',
    zona: 'fronte',
    idZonaSagoma: 'zona-avambraccio',
    gruppoPadre: 'avambraccio',
    descrizione:
      'Il muscolo grosso sopra l’avambraccio, lato pollice: piega il gomito nella presa a martello.',
    sinonimi: [
      'brachio radiale',
      'supinatore lungo',
      'avambraccio esterno',
      'muscolo del martello',
    ],
  },
  {
    id: 'vasto-intermedio',
    nome: 'Vasto intermedio',
    zona: 'fronte',
    idZonaSagoma: 'zona-quadricipite',
    gruppoPadre: 'quadricipite',
    descrizione:
      'Sta sotto il retto femorale, al centro della coscia: distende il ginocchio.',
    sinonimi: [
      'vasto intermedio',
      'crurale',
      'quadricipite profondo',
    ],
  },
  {
    id: 'piccolo-pettorale',
    nome: 'Piccolo pettorale',
    zona: 'fronte',
    idZonaSagoma: 'zona-pettorale',
    gruppoPadre: 'pettorale',
    descrizione:
      'Sotto il grande pettorale: tira la scapola in avanti. Se è rigido le spalle vanno in avanti.',
    sinonimi: [
      'pettorale minore',
      'piccolo pettorale',
    ],
  },
  {
    id: 'dentato-anteriore',
    nome: 'Dentato anteriore',
    zona: 'fronte',
    idZonaSagoma: 'zona-pettorale',
    gruppoPadre: 'pettorale',
    descrizione:
      'Sul fianco, sopra le coste sotto l’ascella: tiene la scapola attaccata al torace nelle spinte.',
    sinonimi: [
      'serrato anteriore',
      'gran dentato',
      'serratus',
      'dentato',
      'costole laterali',
    ],
  },
  {
    id: 'sovraspinato',
    nome: 'Sovraspinato',
    zona: 'retro',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Muscolo della cuffia dei rotatori sopra la scapola: avvia l’alzata laterale del braccio.',
    sinonimi: [
      'sopraspinato',
      'cuffia dei rotatori',
      'cuffia rotatori',
    ],
  },
  {
    id: 'sottospinato',
    nome: 'Sottospinato',
    zona: 'retro',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Cuffia dei rotatori, sulla scapola: ruota il braccio verso l’esterno e protegge la spalla.',
    sinonimi: [
      'infraspinato',
      'cuffia dei rotatori',
      'extrarotatori',
      'rotatori esterni',
    ],
  },
  {
    id: 'piccolo-rotondo',
    nome: 'Piccolo rotondo',
    zona: 'retro',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Cuffia dei rotatori, sul bordo della scapola: aiuta il sottospinato a ruotare in fuori il braccio.',
    sinonimi: [
      'teres minor',
      'cuffia dei rotatori',
      'extrarotatori',
    ],
  },
  {
    id: 'sottoscapolare',
    nome: 'Sottoscapolare',
    zona: 'fronte',
    idZonaSagoma: 'zona-deltoide',
    gruppoPadre: 'deltoide',
    descrizione:
      'Cuffia dei rotatori, sotto la scapola: ruota il braccio verso l’interno.',
    sinonimi: [
      'subscapolare',
      'cuffia dei rotatori',
      'intrarotatori',
      'rotatori interni',
    ],
  },
  {
    id: 'retto-addominale',
    nome: 'Retto addominale',
    zona: 'fronte',
    idZonaSagoma: 'zona-addominali',
    gruppoPadre: 'addominali',
    descrizione:
      'La “tartaruga”: dal pube allo sterno, piega il busto in avanti.',
    sinonimi: [
      'retto dell’addome',
      'tartaruga',
      'six pack',
      'addominali alti',
      'addominali bassi',
    ],
  },
  {
    id: 'obliquo-esterno',
    nome: 'Obliquo esterno',
    zona: 'fronte',
    idZonaSagoma: 'zona-obliqui',
    gruppoPadre: 'obliqui',
    descrizione:
      'Lo strato esterno del fianco: ruota il busto e lo piega di lato.',
    sinonimi: [
      'obliquo esterno',
      'fianco esterno',
    ],
  },
  {
    id: 'obliquo-interno',
    nome: 'Obliquo interno',
    zona: 'fronte',
    idZonaSagoma: 'zona-obliqui',
    gruppoPadre: 'obliqui',
    descrizione:
      'Sotto l’obliquo esterno: lavora con lui in rotazioni e piegamenti laterali.',
    sinonimi: [
      'obliquo interno',
      'fianco interno',
    ],
  },
  {
    id: 'ileopsoas',
    nome: 'Ileopsoas',
    zona: 'fronte',
    idZonaSagoma: 'zona-flessori-anca',
    gruppoPadre: 'flessori-anca',
    descrizione:
      'Il flessore dell’anca più forte: dalla colonna lombare al femore. Si accorcia stando seduti a lungo.',
    sinonimi: [
      'psoas',
      'iliaco',
      'ileo psoas',
      'psoas iliaco',
    ],
  },
  {
    id: 'sartorio',
    nome: 'Sartorio',
    zona: 'fronte',
    idZonaSagoma: 'zona-flessori-anca',
    gruppoPadre: 'flessori-anca',
    descrizione:
      'Il muscolo più lungo del corpo: attraversa la coscia in diagonale, dall’anca all’interno del ginocchio.',
    sinonimi: [
      'sartorio',
      'muscolo del sarto',
    ],
  },
  {
    id: 'tensore-fascia-lata',
    nome: 'Tensore della fascia lata',
    zona: 'fronte',
    idZonaSagoma: 'zona-flessori-anca',
    gruppoPadre: 'flessori-anca',
    descrizione:
      'Piccolo muscolo sul lato dell’anca, collegato alla bandelletta ileotibiale.',
    sinonimi: [
      'tfl',
      'tensore',
      'fascia lata',
      'bandelletta ileotibiale',
    ],
  },
  {
    id: 'adduttore-lungo',
    nome: 'Adduttore lungo',
    zona: 'fronte',
    idZonaSagoma: 'zona-adduttori',
    gruppoPadre: 'adduttori',
    descrizione:
      'L’adduttore più in vista, nella parte alta e interna della coscia.',
    sinonimi: [
      'adduttore lungo',
      'inguine',
    ],
  },
  {
    id: 'grande-adduttore',
    nome: 'Grande adduttore',
    zona: 'fronte',
    idZonaSagoma: 'zona-adduttori',
    gruppoPadre: 'adduttori',
    descrizione:
      'Il più grande degli adduttori: avvicina la coscia e aiuta ad alzarsi dallo squat.',
    sinonimi: [
      'adduttore magno',
      'grande adduttore',
    ],
  },
  {
    id: 'gracile',
    nome: 'Gracile',
    zona: 'fronte',
    idZonaSagoma: 'zona-adduttori',
    gruppoPadre: 'adduttori',
    descrizione:
      'Sottile e lungo, all’interno della coscia: avvicina la gamba e piega il ginocchio.',
    sinonimi: [
      'gracile',
      'retto interno',
    ],
  },
  {
    id: 'piccolo-gluteo',
    nome: 'Piccolo gluteo',
    zona: 'retro',
    idZonaSagoma: 'zona-glutei',
    gruppoPadre: 'glutei',
    descrizione:
      'Il gluteo più profondo, sotto il medio: stabilizza l’anca quando cammini.',
    sinonimi: [
      'gluteo minimo',
      'piccolo gluteo',
    ],
  },
  {
    id: 'piriforme',
    nome: 'Piriforme',
    zona: 'retro',
    idZonaSagoma: 'zona-glutei',
    gruppoPadre: 'glutei',
    descrizione:
      'Muscolo profondo del gluteo: ruota la coscia in fuori. Se è rigido può irritare lo sciatico.',
    sinonimi: [
      'piriformis',
      'piramidale',
      'rotatori anca',
      'sciatico',
    ],
  },
  {
    id: 'semimembranoso',
    nome: 'Semimembranoso',
    zona: 'retro',
    idZonaSagoma: 'zona-femorali',
    gruppoPadre: 'femorali',
    descrizione:
      'Il femorale più interno e profondo, sotto il semitendinoso.',
    sinonimi: [
      'semimembranoso',
      'femorale interno',
    ],
  },
  {
    id: 'peronei',
    nome: 'Peronei',
    zona: 'fronte',
    idZonaSagoma: 'zona-tibiale',
    gruppoPadre: 'tibiale',
    descrizione:
      'Sul lato esterno della gamba: girano la pianta del piede in fuori e proteggono dalle distorsioni.',
    sinonimi: [
      'peroneo lungo',
      'peroneo breve',
      'fibulari',
      'esterno gamba',
      'caviglia',
    ],
  },
  {
    id: 'sternocleidomastoideo',
    nome: 'Sternocleidomastoideo',
    zona: 'fronte',
    idZonaSagoma: 'zona-collo',
    gruppoPadre: 'collo',
    descrizione:
      'Il muscolo che si vede di lato al collo quando giri la testa.',
    sinonimi: [
      'scm',
      'sternocleido',
      'collo davanti',
    ],
  },
  {
    id: 'splenio',
    nome: 'Splenio',
    zona: 'retro',
    idZonaSagoma: 'zona-collo',
    gruppoPadre: 'collo',
    descrizione:
      'Dietro il collo, sotto il trapezio: estende e gira la testa.',
    sinonimi: [
      'splenio della testa',
      'collo dietro',
      'nuca',
    ],
  },
  {
    id: 'elevatore-scapola',
    nome: 'Elevatore della scapola',
    zona: 'retro',
    idZonaSagoma: 'zona-collo',
    gruppoPadre: 'collo',
    descrizione:
      'Dal collo all’angolo alto della scapola: spesso rigido in chi sta molto al computer.',
    sinonimi: [
      'elevatore della scapola',
      'angolare',
      'torcicollo',
    ],
  },
]

export const perId = Object.fromEntries(muscoli.map((m) => [m.id, m]))
export const gruppi = muscoli.filter((m) => !m.gruppoPadre)
export const sottoMuscoli = (id) => muscoli.filter((m) => m.gruppoPadre === id)
export const gruppoDi = (m) => (m.gruppoPadre ? perId[m.gruppoPadre] : m)
