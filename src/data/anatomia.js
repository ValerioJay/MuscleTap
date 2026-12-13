// Scheda anatomica dei muscoli: origine, inserzione e azione principale.
// Fonte: OpenStax, Anatomy and Physiology 2e, cap. 11 "The Muscular System"
// (Betts e altri, 2022), licenza CC BY 4.0, riassunto e tradotto in italiano.
// https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction
// Per i gruppi (es. Adduttori) i dati riassumono i muscoli che li compongono.

export const FONTE_ANATOMIA = {
  testo: 'OpenStax, Anatomy and Physiology 2e, cap. 11 (CC BY 4.0)',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction',
}

const a = (origine, inserzione, azione) => ({ origine, inserzione, azione })

export const anatomia = {
  // --- Gruppi ---
  tricipite: a(
    'Capo lungo: tubercolo sotto la glenoide della scapola. Capi laterale e mediale: faccia posteriore dell’omero.',
    'Olecrano dell’ulna (la punta del gomito).',
    'Estende il gomito; il capo lungo aiuta anche a portare il braccio indietro.',
  ),
  bicipite: a(
    'Capo lungo: sopra la glenoide della scapola. Capo breve: processo coracoideo della scapola.',
    'Tuberosità del radio.',
    'Flette il gomito e ruota l’avambraccio a palmo in su (supinazione); aiuta a flettere la spalla.',
  ),
  quadricipite: a(
    'Retto femorale: spina iliaca antero-inferiore. Vasti: parte alta del femore.',
    'Rotula e, tramite il tendine rotuleo, tuberosità della tibia.',
    'Estende il ginocchio; il retto femorale flette anche l’anca.',
  ),
  pettorale: a(
    'Clavicola (metà interna), sterno e cartilagini delle coste.',
    'Solco intertubercolare dell’omero (labbro laterale).',
    'Porta il braccio in avanti e verso il centro (adduzione e flessione) e lo ruota verso l’interno.',
  ),
  deltoide: a(
    'Clavicola (terzo esterno), acromion e spina della scapola.',
    'Tuberosità deltoidea dell’omero.',
    'Solleva il braccio di lato (abduzione); la parte anteriore lo porta avanti, la posteriore indietro.',
  ),
  avambraccio: a(
    'Flessori: epicondilo mediale dell’omero. Estensori: epicondilo laterale dell’omero.',
    'Ossa del carpo, metacarpi e falangi.',
    'Flettono ed estendono polso e dita, chiudono la presa.',
  ),
  addominali: a(
    'Pube (cresta e sinfisi pubica).',
    'Processo xifoideo dello sterno e cartilagini dalla 5ª alla 7ª costa.',
    'Flette il busto in avanti e comprime l’addome; stabilizza il bacino.',
  ),
  obliqui: a(
    'Esterno: coste dalla 5ª alla 12ª. Interno: cresta iliaca e fascia lombare.',
    'Linea alba, cresta iliaca e ultime coste.',
    'Ruotano e piegano il busto di lato; comprimono l’addome.',
  ),
  adduttori: a(
    'Pube e ramo dell’ischio.',
    'Linea aspra del femore (gracile: parte alta della tibia).',
    'Avvicinano la coscia al centro (adduzione) e aiutano a flettere l’anca.',
  ),
  tibiale: a(
    'Condilo laterale e faccia laterale della tibia.',
    'Primo osso cuneiforme e base del primo metatarso.',
    'Porta la punta del piede verso l’alto (flessione dorsale) e ruota la pianta verso l’interno.',
  ),
  trapezio: a(
    'Osso occipitale, legamento nucale e processi spinosi da C7 a T12.',
    'Clavicola (terzo esterno), acromion e spina della scapola.',
    'Solleva, avvicina e abbassa le scapole; ne ruota la punta verso l’alto.',
  ),
  dorsale: a(
    'Processi spinosi da T7 a L5, fascia lombare, cresta iliaca e ultime coste.',
    'Solco intertubercolare dell’omero (fondo).',
    'Porta il braccio in basso e indietro (estensione e adduzione) e lo ruota verso l’interno.',
  ),
  lombari: a(
    'Sacro, cresta iliaca e processi spinosi lombari.',
    'Coste, processi delle vertebre e osso occipitale.',
    'Estendono e raddrizzano la colonna, la piegano di lato; stabilizzano la schiena.',
  ),
  glutei: a(
    'Ileo (faccia posteriore), sacro e coccige.',
    'Tuberosità glutea del femore e benderella ileotibiale.',
    'Estendono l’anca e la ruotano verso l’esterno; il medio e il piccolo la portano di lato.',
  ),
  femorali: a(
    'Tuberosità ischiatica (il bicipite femorale anche dalla linea aspra del femore).',
    'Testa del perone e parte alta della tibia.',
    'Flettono il ginocchio ed estendono l’anca.',
  ),
  polpacci: a(
    'Gastrocnemio: condili del femore. Soleo: parte alta di tibia e perone.',
    'Calcagno, tramite il tendine d’Achille.',
    'Portano la punta del piede verso il basso (flessione plantare), come nel salire sulle punte.',
  ),
  collo: a(
    'Sterno, clavicola, vertebre cervicali e toraciche alte.',
    'Processo mastoideo, osso occipitale e vertebre cervicali.',
    'Flettono, estendono e ruotano la testa; la tengono in equilibrio.',
  ),
  'flessori-anca': a(
    'Vertebre lombari (psoas) e fossa iliaca (iliaco).',
    'Piccolo trocantere del femore.',
    'Portano la coscia in avanti (flessione dell’anca) e flettono il busto sulla coscia.',
  ),

  // --- Sotto-muscoli già presenti ---
  'tricipite-capo-lungo': a(
    'Tubercolo infraglenoideo della scapola.',
    'Olecrano dell’ulna.',
    'Estende il gomito e porta il braccio indietro; lavora di più col braccio sopra la testa.',
  ),
  'tricipite-capo-laterale': a(
    'Faccia posteriore dell’omero, sopra il solco radiale.',
    'Olecrano dell’ulna.',
    'Estende il gomito, soprattutto contro carichi alti.',
  ),
  'bicipite-capo-lungo': a(
    'Tubercolo sopraglenoideo della scapola.',
    'Tuberosità del radio.',
    'Flette il gomito e supina l’avambraccio; stabilizza la spalla.',
  ),
  'bicipite-capo-breve': a(
    'Processo coracoideo della scapola.',
    'Tuberosità del radio.',
    'Flette il gomito e supina l’avambraccio; aiuta a portare il braccio verso il centro.',
  ),
  brachiale: a(
    'Metà inferiore della faccia anteriore dell’omero.',
    'Processo coronoideo e tuberosità dell’ulna.',
    'Flette il gomito in ogni posizione della mano: è il flessore più forte.',
  ),
  'retto-femorale': a(
    'Spina iliaca antero-inferiore e sopra l’acetabolo.',
    'Rotula e tuberosità della tibia.',
    'Estende il ginocchio e flette l’anca.',
  ),
  'vasto-laterale': a(
    'Grande trocantere e linea aspra del femore.',
    'Rotula e tuberosità della tibia.',
    'Estende il ginocchio.',
  ),
  'vasto-mediale': a(
    'Linea aspra del femore (labbro mediale).',
    'Rotula e tuberosità della tibia.',
    'Estende il ginocchio e tiene la rotula in asse.',
  ),
  'pettorale-alto': a(
    'Metà interna della clavicola.',
    'Solco intertubercolare dell’omero.',
    'Porta il braccio in avanti e in alto (flessione della spalla).',
  ),
  'pettorale-basso': a(
    'Sterno e cartilagini delle coste.',
    'Solco intertubercolare dell’omero.',
    'Porta il braccio in basso e verso il centro.',
  ),
  'deltoide-anteriore': a(
    'Terzo esterno della clavicola.',
    'Tuberosità deltoidea dell’omero.',
    'Porta il braccio in avanti e lo ruota verso l’interno.',
  ),
  'deltoide-laterale': a(
    'Acromion.',
    'Tuberosità deltoidea dell’omero.',
    'Solleva il braccio di lato (abduzione).',
  ),
  'deltoide-posteriore': a(
    'Spina della scapola.',
    'Tuberosità deltoidea dell’omero.',
    'Porta il braccio indietro e lo ruota verso l’esterno.',
  ),
  'flessori-avambraccio': a(
    'Epicondilo mediale dell’omero.',
    'Carpo, metacarpi e falangi (lato del palmo).',
    'Flettono polso e dita, chiudono la presa.',
  ),
  'estensori-avambraccio': a(
    'Epicondilo laterale dell’omero.',
    'Metacarpi e falangi (dorso della mano).',
    'Estendono polso e dita.',
  ),
  trasverso: a(
    'Ultime sei coste, fascia lombare e cresta iliaca.',
    'Linea alba e pube.',
    'Stringe l’addome come una cintura e stabilizza la colonna.',
  ),
  'erettori-spinali': a(
    'Sacro, cresta iliaca e processi spinosi lombari.',
    'Coste, vertebre e osso occipitale.',
    'Estendono la colonna e la tengono dritta.',
  ),
  'quadrato-lombi': a(
    'Cresta iliaca (parte posteriore).',
    '12ª costa e processi trasversi delle vertebre lombari.',
    'Piega il busto di lato e stabilizza il bacino.',
  ),
  'trapezio-superiore': a(
    'Osso occipitale e legamento nucale.',
    'Terzo esterno della clavicola.',
    'Solleva le spalle (scrollata) e inclina la testa.',
  ),
  'trapezio-medio-inferiore': a(
    'Processi spinosi da T1 a T12.',
    'Acromion e spina della scapola.',
    'Avvicina le scapole e le porta in basso.',
  ),
  romboidi: a(
    'Processi spinosi da C7 a T5.',
    'Margine interno della scapola.',
    'Avvicinano le scapole alla colonna e le sollevano.',
  ),
  'grande-rotondo': a(
    'Angolo inferiore della scapola.',
    'Solco intertubercolare dell’omero (labbro mediale).',
    'Porta il braccio indietro e verso il basso, lo ruota verso l’interno.',
  ),
  'grande-gluteo': a(
    'Ileo (faccia posteriore), sacro e coccige.',
    'Tuberosità glutea del femore e benderella ileotibiale.',
    'Estende l’anca e la ruota verso l’esterno: è il motore di salite, scatti e stacchi.',
  ),
  'medio-gluteo': a(
    'Faccia esterna dell’ileo.',
    'Grande trocantere del femore.',
    'Porta la coscia di lato e tiene il bacino in piano quando stai su una gamba.',
  ),
  'bicipite-femorale': a(
    'Capo lungo: tuberosità ischiatica. Capo breve: linea aspra del femore.',
    'Testa del perone.',
    'Flette il ginocchio ed estende l’anca; ruota la gamba verso l’esterno.',
  ),
  semitendinoso: a(
    'Tuberosità ischiatica.',
    'Faccia interna della tibia (zampa d’oca).',
    'Flette il ginocchio ed estende l’anca; ruota la gamba verso l’interno.',
  ),
  gastrocnemio: a(
    'Condili mediale e laterale del femore.',
    'Calcagno, tramite il tendine d’Achille.',
    'Porta la punta del piede in basso e aiuta a flettere il ginocchio.',
  ),
  soleo: a(
    'Testa del perone e faccia posteriore della tibia.',
    'Calcagno, tramite il tendine d’Achille.',
    'Porta la punta del piede in basso, soprattutto a ginocchio piegato.',
  ),

  // --- Sotto-muscoli nuovi ---
  'tricipite-capo-mediale': a(
    'Faccia posteriore dell’omero, sotto il solco radiale.',
    'Olecrano dell’ulna.',
    'Estende il gomito; lavora sempre, anche con carichi leggeri.',
  ),
  coracobrachiale: a(
    'Processo coracoideo della scapola.',
    'Metà della faccia interna dell’omero.',
    'Porta il braccio in avanti e verso il centro.',
  ),
  brachioradiale: a(
    'Cresta sopra l’epicondilo laterale dell’omero.',
    'Processo stiloideo del radio (vicino al polso).',
    'Flette il gomito, soprattutto con il pollice in alto (presa a martello).',
  ),
  'vasto-intermedio': a(
    'Faccia anteriore e laterale del femore.',
    'Rotula e tuberosità della tibia.',
    'Estende il ginocchio.',
  ),
  'piccolo-pettorale': a(
    'Coste dalla 3ª alla 5ª.',
    'Processo coracoideo della scapola.',
    'Porta la scapola in avanti e in basso; aiuta a respirare a fondo.',
  ),
  'dentato-anteriore': a(
    'Faccia esterna delle prime 8-9 coste.',
    'Margine interno della scapola (lato verso le coste).',
    'Tiene la scapola contro le coste e la porta in avanti, come in una spinta.',
  ),
  sovraspinato: a(
    'Fossa sopraspinata della scapola.',
    'Grande tubercolo dell’omero (parte alta).',
    'Avvia il sollevamento laterale del braccio e tiene la testa dell’omero nella spalla.',
  ),
  sottospinato: a(
    'Fossa sottospinata della scapola.',
    'Grande tubercolo dell’omero (parte media).',
    'Ruota il braccio verso l’esterno e stabilizza la spalla.',
  ),
  'piccolo-rotondo': a(
    'Margine esterno della scapola.',
    'Grande tubercolo dell’omero (parte bassa).',
    'Ruota il braccio verso l’esterno e stabilizza la spalla.',
  ),
  sottoscapolare: a(
    'Fossa sottoscapolare (faccia della scapola verso le coste).',
    'Piccolo tubercolo dell’omero.',
    'Ruota il braccio verso l’interno e stabilizza la spalla.',
  ),
  'retto-addominale': a(
    'Cresta e sinfisi pubica.',
    'Processo xifoideo e cartilagini dalla 5ª alla 7ª costa.',
    'Flette il busto in avanti (come nel crunch).',
  ),
  'obliquo-esterno': a(
    'Faccia esterna delle coste dalla 5ª alla 12ª.',
    'Linea alba, pube e cresta iliaca.',
    'Ruota il busto verso il lato opposto e lo piega di lato.',
  ),
  'obliquo-interno': a(
    'Fascia lombare, cresta iliaca e legamento inguinale.',
    'Ultime 3-4 coste e linea alba.',
    'Ruota il busto verso lo stesso lato e lo piega di lato.',
  ),
  ileopsoas: a(
    'Psoas: corpi e processi delle vertebre lombari. Iliaco: fossa iliaca.',
    'Piccolo trocantere del femore.',
    'Flette l’anca con forza: porta il ginocchio verso il petto.',
  ),
  sartorio: a(
    'Spina iliaca antero-superiore.',
    'Faccia interna della tibia (zampa d’oca).',
    'Flette anca e ginocchio e ruota la coscia verso l’esterno (come sedersi a gambe incrociate).',
  ),
  'tensore-fascia-lata': a(
    'Spina iliaca antero-superiore e cresta iliaca.',
    'Benderella ileotibiale, fino alla tibia.',
    'Flette e porta di lato l’anca; tende la fascia della coscia.',
  ),
  'adduttore-lungo': a(
    'Pube, vicino alla sinfisi.',
    'Linea aspra del femore (terzo medio).',
    'Avvicina la coscia al centro e aiuta a fletterla.',
  ),
  'grande-adduttore': a(
    'Ramo dell’ischio e tuberosità ischiatica.',
    'Linea aspra del femore e tubercolo dell’adduttore.',
    'Avvicina la coscia al centro; la parte posteriore estende l’anca.',
  ),
  gracile: a(
    'Pube (ramo inferiore).',
    'Faccia interna della tibia (zampa d’oca).',
    'Avvicina la coscia al centro e flette il ginocchio.',
  ),
  'piccolo-gluteo': a(
    'Faccia esterna dell’ileo, sotto il medio gluteo.',
    'Grande trocantere del femore.',
    'Porta la coscia di lato e la ruota verso l’interno; stabilizza il bacino.',
  ),
  piriforme: a(
    'Faccia anteriore del sacro.',
    'Grande trocantere del femore.',
    'Ruota la coscia verso l’esterno e la porta di lato quando l’anca è flessa.',
  ),
  semimembranoso: a(
    'Tuberosità ischiatica.',
    'Condilo mediale della tibia.',
    'Flette il ginocchio ed estende l’anca; ruota la gamba verso l’interno.',
  ),
  peronei: a(
    'Testa e faccia laterale del perone.',
    'Primo metatarso e cuneiforme (lungo), quinto metatarso (breve).',
    'Ruotano la pianta del piede verso l’esterno (eversione) e proteggono la caviglia dalle distorsioni.',
  ),
  sternocleidomastoideo: a(
    'Manubrio dello sterno e terzo interno della clavicola.',
    'Processo mastoideo (dietro l’orecchio).',
    'Insieme flettono la testa; da un lato solo la ruota verso il lato opposto.',
  ),
  splenio: a(
    'Legamento nucale e processi spinosi da C7 a T4.',
    'Processo mastoideo e osso occipitale.',
    'Estende la testa e la ruota verso lo stesso lato.',
  ),
  'elevatore-scapola': a(
    'Processi trasversi delle vertebre da C1 a C4.',
    'Angolo superiore della scapola.',
    'Solleva la scapola e inclina il collo di lato.',
  ),
}
