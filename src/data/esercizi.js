import { perId, sottoMuscoli } from './muscoli.js'
import importati from './esercizi-importati.js'
import movekit, { gemelli } from './esercizi-movekit.js'

// Esercizi collegati ai muscoli per id (un esercizio può servire più muscoli).
// tipo: 'riscaldamento' | 'stretching-dinamico' | 'stretching-statico' | 'allenamento'
const e = (id, nome, tipo, muscoli, attrezzatura, istruzioni) => ({
  id, nome, tipo, muscoli, attrezzatura, istruzioni,
})

const eserciziBase = [
  // --- Tricipite ---
  {
    id: 'circonduzioni-braccia',
    nome: 'Circonduzioni delle braccia',
    tipo: 'riscaldamento',
    muscoli: ['tricipite', 'bicipite', 'deltoide', 'pettorale'],
    attrezzatura: 'nessuna',
    istruzioni:
      'In piedi, braccia tese ai lati. Disegna cerchi prima piccoli poi più ampi, in avanti e poi all’indietro.',
  },
  {
    id: 'pushdown-leggero',
    nome: 'Push down al cavo leggero',
    tipo: 'riscaldamento',
    muscoli: ['tricipite'],
    attrezzatura: 'cavo alto',
    istruzioni:
      'Come il push down normale ma con un carico molto leggero, movimento fluido e controllato per scaldare il gomito.',
  },
  {
    id: 'slanci-braccia-dietro',
    nome: 'Slanci delle braccia sopra la testa',
    tipo: 'stretching-dinamico',
    muscoli: ['tricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Porta le braccia sopra la testa piegando i gomiti, mani verso le scapole, poi distendi in avanti. Ritmo fluido, senza rimbalzi bruschi.',
  },
  {
    id: 'stretch-tricipite-sopra-testa',
    nome: 'Allungamento tricipite sopra la testa',
    tipo: 'stretching-statico',
    muscoli: ['tricipite', 'tricipite-capo-lungo'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Porta un braccio sopra la testa e piega il gomito, la mano scende dietro la nuca. Con l’altra mano spingi delicatamente il gomito verso il basso e mantieni.',
  },
  {
    id: 'french-press',
    nome: 'French press con bilanciere',
    tipo: 'allenamento',
    muscoli: ['tricipite', 'tricipite-capo-lungo'],
    attrezzatura: 'bilanciere EZ, panca',
    istruzioni:
      'Sdraiato su panca, braccia tese sopra il petto. Piega solo i gomiti portando il bilanciere verso la fronte, poi distendi.',
  },
  {
    id: 'push-down-cavo',
    nome: 'Push down al cavo',
    tipo: 'allenamento',
    muscoli: ['tricipite', 'tricipite-capo-laterale'],
    attrezzatura: 'cavo alto',
    istruzioni:
      'In piedi davanti al cavo, gomiti fermi ai fianchi. Spingi la barra verso il basso fino a distendere le braccia, poi risali controllando.',
  },
  // --- Bicipite ---
  {
    id: 'curl-leggero',
    nome: 'Curl con manubri leggeri',
    tipo: 'riscaldamento',
    muscoli: ['bicipite'],
    attrezzatura: 'manubri leggeri',
    istruzioni:
      'Curl lento con un carico molto leggero, per portare sangue al muscolo e scaldare il gomito.',
  },
  {
    id: 'aperture-braccia-dinamiche',
    nome: 'Aperture delle braccia con rotazione',
    tipo: 'stretching-dinamico',
    muscoli: ['bicipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Braccia tese davanti, porta le braccia indietro aprendole all’altezza delle spalle ruotando i pollici verso il basso, poi torna. Movimento ritmico.',
  },
  {
    id: 'stretch-bicipite-muro',
    nome: 'Allungamento bicipite al muro',
    tipo: 'stretching-statico',
    muscoli: ['bicipite'],
    attrezzatura: 'muro',
    istruzioni:
      'Appoggia il palmo al muro all’altezza della spalla con il braccio teso e il pollice in basso. Ruota lentamente il busto dalla parte opposta e mantieni.',
  },
  {
    id: 'curl-bilanciere',
    nome: 'Curl con bilanciere',
    tipo: 'allenamento',
    muscoli: ['bicipite', 'bicipite-capo-breve'],
    attrezzatura: 'bilanciere',
    istruzioni:
      'In piedi, presa supina larghezza spalle. Fletti i gomiti portando il bilanciere al petto senza dondolare, poi scendi controllando.',
  },
  {
    id: 'curl-manubri-alternato',
    nome: 'Curl alternato con manubri',
    tipo: 'allenamento',
    muscoli: ['bicipite', 'bicipite-capo-lungo'],
    attrezzatura: 'manubri',
    istruzioni:
      'In piedi, un manubrio per mano. Solleva un braccio alla volta ruotando il palmo verso l’alto, gomito fermo al fianco.',
  },
  // --- Quadricipite ---
  {
    id: 'cyclette-leggera',
    nome: 'Cyclette o camminata veloce',
    tipo: 'riscaldamento',
    muscoli: ['quadricipite', 'femorali', 'glutei', 'adduttori', 'polpacci'],
    attrezzatura: 'cyclette (o nessuna)',
    istruzioni:
      'Pedala o cammina a ritmo moderato finché senti le gambe calde e il respiro un po’ più veloce.',
  },
  {
    id: 'squat-corpo-libero',
    nome: 'Squat a corpo libero',
    tipo: 'riscaldamento',
    muscoli: ['quadricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Piedi larghezza spalle, scendi piegando anche e ginocchia con la schiena dritta, poi risali. Ritmo tranquillo.',
  },
  {
    id: 'calciata-dietro',
    nome: 'Calciata dietro (tallone al gluteo)',
    tipo: 'stretching-dinamico',
    muscoli: ['quadricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Camminando o sul posto, porta in modo alternato il tallone verso il gluteo, con ritmo fluido.',
  },
  {
    id: 'affondi-camminati',
    nome: 'Affondi camminati',
    tipo: 'stretching-dinamico',
    muscoli: ['quadricipite', 'flessori-anca', 'grande-gluteo'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Fai un passo lungo in avanti e scendi finché il ginocchio dietro si avvicina al pavimento, poi avanza con l’altra gamba.',
  },
  {
    id: 'stretch-quadricipite-in-piedi',
    nome: 'Allungamento quadricipite in piedi',
    tipo: 'stretching-statico',
    muscoli: ['quadricipite', 'retto-femorale', 'flessori-anca'],
    attrezzatura: 'nessuna (eventuale appoggio)',
    istruzioni:
      'In piedi, afferra la caviglia e porta il tallone verso il gluteo, ginocchia vicine e bacino in avanti. Mantieni.',
  },
  {
    id: 'squat-bilanciere',
    nome: 'Squat con bilanciere',
    tipo: 'allenamento',
    muscoli: ['quadricipite', 'glutei', 'vasto-laterale', 'grande-gluteo'],
    attrezzatura: 'bilanciere, rack',
    istruzioni:
      'Bilanciere sulle spalle, piedi larghezza spalle. Scendi piegando anche e ginocchia con la schiena neutra, poi risali spingendo sui talloni.',
  },
  {
    id: 'leg-extension',
    nome: 'Leg extension',
    tipo: 'allenamento',
    muscoli: ['quadricipite', 'retto-femorale', 'vasto-mediale'],
    attrezzatura: 'macchina leg extension',
    istruzioni:
      'Seduto alla macchina, rullo sopra le caviglie. Distendi le ginocchia fino in alto, poi scendi lentamente.',
  },
  // --- Pettorale ---
  e('push-up-muro', 'Piegamenti al muro', 'riscaldamento', ['pettorale', 'tricipite'], 'muro',
    'Mani al muro all’altezza delle spalle, corpo dritto. Piega i gomiti avvicinando il petto al muro e spingi via. Ritmo tranquillo.'),
  e('abbracci-dinamici', 'Aperture e abbracci', 'stretching-dinamico', ['pettorale'], 'nessuna',
    'Braccia aperte all’altezza delle spalle, portale indietro fino a sentire il petto allungarsi, poi chiudile incrociandole davanti come in un abbraccio.'),
  e('stretch-pettorale-porta', 'Allungamento pettorale allo stipite', 'stretching-statico', ['pettorale', 'deltoide'], 'stipite di una porta',
    'Avambraccio appoggiato allo stipite, gomito all’altezza della spalla. Fai un piccolo passo avanti finché senti il petto allungarsi e mantieni.'),
  e('panca-piana', 'Panca piana con bilanciere', 'allenamento', ['pettorale', 'tricipite', 'pettorale-basso'], 'bilanciere, panca',
    'Sdraiato, scapole strette e piedi a terra. Scendi col bilanciere a metà petto, poi spingi fino a distendere le braccia.'),
  e('croci-manubri', 'Croci con manubri', 'allenamento', ['pettorale', 'pettorale-basso'], 'manubri, panca',
    'Sdraiato, manubri sopra il petto e gomiti appena piegati. Apri le braccia ad arco fino all’altezza del petto, poi richiudi.'),
  // --- Deltoide ---
  e('rotazioni-bastone', 'Passaggi col bastone sopra la testa', 'stretching-dinamico', ['deltoide', 'pettorale'], 'bastone o elastico',
    'Impugna il bastone con presa larga, braccia tese. Portalo da davanti, sopra la testa, fino dietro la schiena e torna, senza piegare i gomiti.'),
  e('stretch-deltoide-incrociato', 'Braccio incrociato al petto', 'stretching-statico', ['deltoide', 'trapezio'], 'nessuna',
    'Porta un braccio teso davanti al petto e con l’altra mano tiralo verso di te sopra il gomito. Spalle basse, mantieni.'),
  e('lento-avanti-manubri', 'Lento avanti con manubri', 'allenamento', ['deltoide', 'tricipite', 'deltoide-anteriore'], 'manubri, panca con schienale',
    'Seduto con schiena appoggiata, manubri all’altezza delle spalle. Spingi verso l’alto fino a braccia tese, poi scendi controllando.'),
  e('alzate-laterali', 'Alzate laterali', 'allenamento', ['deltoide', 'deltoide-laterale'], 'manubri',
    'In piedi, manubri ai fianchi e gomiti appena piegati. Solleva le braccia di lato fino all’altezza delle spalle, poi scendi lentamente.'),
  // --- Avambraccio ---
  e('circonduzioni-polsi', 'Circonduzioni dei polsi', 'riscaldamento', ['avambraccio'], 'nessuna',
    'Dita intrecciate o pugni chiusi, ruota i polsi in un senso e nell’altro per 20-30 secondi.'),
  e('apri-chiudi-mani', 'Apri e chiudi con flessione del polso', 'stretching-dinamico', ['avambraccio'], 'nessuna',
    'Braccia tese davanti, chiudi il pugno piegando il polso in basso, poi apri la mano piegando il polso in alto. Ritmo fluido.'),
  e('stretch-flessori-polso', 'Allungamento dei flessori del polso', 'stretching-statico', ['avambraccio', 'flessori-avambraccio'], 'nessuna',
    'Braccio teso davanti, palmo in fuori e dita in alto. Con l’altra mano tira dolcemente le dita verso di te e mantieni. Poi ripeti con le dita in basso.'),
  e('curl-polso', 'Curl di polso con bilanciere', 'allenamento', ['avambraccio', 'flessori-avambraccio'], 'bilanciere o manubri, panca',
    'Seduto, avambracci appoggiati sulle cosce e polsi oltre le ginocchia, palmi in alto. Fletti solo i polsi sollevando il peso, poi scendi.'),
  e('curl-martello', 'Curl a martello', 'allenamento', ['avambraccio', 'bicipite', 'brachiale'], 'manubri',
    'In piedi, manubri ai fianchi con i palmi che si guardano. Fletti i gomiti mantenendo la presa neutra, poi scendi controllando.'),
  // --- Addominali ---
  e('marcia-ginocchia-alte', 'Marcia a ginocchia alte', 'riscaldamento', ['addominali', 'quadricipite', 'flessori-anca'], 'nessuna',
    'Sul posto, porta in alternanza le ginocchia all’altezza delle anche con il busto dritto e la pancia attiva. 30-60 secondi.'),
  e('gatto-mucca', 'Gatto e mucca', 'stretching-dinamico', ['addominali', 'lombari'], 'tappetino',
    'A quattro zampe. Inarca la schiena guardando in alto, poi arrotondala portando il mento al petto. Segui il respiro.'),
  e('cobra', 'Cobra', 'stretching-statico', ['addominali'], 'tappetino',
    'Prono, mani sotto le spalle. Distendi le braccia sollevando il petto, bacino a terra e spalle basse. Mantieni respirando.'),
  e('crunch-cavo', 'Crunch al cavo in ginocchio', 'allenamento', ['addominali'], 'cavo alto con corda',
    'In ginocchio davanti al cavo, corda ai lati della testa. Arrotola il busto portando i gomiti verso le cosce, poi risali lentamente.'),
  e('crunch-declinata-disco', 'Crunch su panca declinata con disco', 'allenamento', ['addominali'], 'panca declinata, disco',
    'Piedi bloccati, disco al petto. Solleva il busto arrotolando la schiena, poi scendi controllando senza appoggiarti del tutto.'),
  // --- Obliqui ---
  e('torsioni-busto', 'Torsioni del busto', 'riscaldamento', ['obliqui', 'addominali'], 'nessuna',
    'In piedi, piedi larghi e bacino fermo. Ruota il busto a destra e a sinistra lasciando oscillare le braccia.'),
  e('inclinazioni-laterali', 'Inclinazioni laterali con braccio sopra la testa', 'stretching-dinamico', ['obliqui', 'dorsale'], 'nessuna',
    'In piedi, un braccio sopra la testa. Inclinati dal lato opposto e torna al centro, alternando i lati con ritmo.'),
  e('stretch-laterale', 'Allungamento laterale da in piedi', 'stretching-statico', ['obliqui', 'dorsale', 'quadrato-lombi'], 'nessuna',
    'Piedi uniti, braccia sopra la testa con le mani unite. Inclinati da un lato fino a sentire il fianco allungarsi e mantieni.'),
  e('woodchopper-cavo', 'Woodchopper al cavo', 'allenamento', ['obliqui', 'addominali'], 'cavo',
    'Di fianco al cavo alto, impugna con due mani. Tira in diagonale verso il ginocchio opposto ruotando il busto, poi torna controllando.'),
  e('piegamenti-laterali-manubrio', 'Piegamenti laterali con manubrio', 'allenamento', ['obliqui', 'quadrato-lombi'], 'manubrio',
    'In piedi, manubrio in una mano. Inclinati dal lato del peso e risali usando il fianco opposto. Poi cambia lato.'),
  // --- Adduttori ---
  e('jumping-jack', 'Jumping jack', 'riscaldamento', ['adduttori', 'polpacci', 'deltoide'], 'nessuna',
    'Saltella aprendo gambe e braccia, poi richiudi. Ritmo moderato per 30-60 secondi.'),
  e('slanci-laterali', 'Slanci laterali della gamba', 'stretching-dinamico', ['adduttori', 'glutei', 'medio-gluteo'], 'appoggio',
    'Tenendoti a un appoggio, oscilla una gamba tesa da un lato all’altro davanti al corpo, aumentando piano l’ampiezza.'),
  e('farfalla', 'Farfalla', 'stretching-statico', ['adduttori'], 'tappetino',
    'Seduto, piante dei piedi unite e talloni vicini. Con la schiena dritta lascia scendere le ginocchia verso il pavimento e mantieni.'),
  e('adductor-machine', 'Adductor machine', 'allenamento', ['adduttori'], 'macchina adduttori',
    'Seduto alla macchina, cuscinetti all’interno delle ginocchia. Chiudi le gambe, poi riapri lentamente.'),
  e('squat-sumo', 'Squat sumo con manubrio', 'allenamento', ['adduttori', 'glutei', 'quadricipite'], 'manubrio o kettlebell',
    'Piedi molto larghi e punte in fuori, peso tra le gambe. Scendi con il busto dritto e le ginocchia in linea con le punte, poi risali.'),
  // --- Tibiale ---
  e('camminata-talloni', 'Camminata sui talloni', 'riscaldamento', ['tibiale'], 'nessuna',
    'Cammina sui talloni con le punte sollevate per 20-30 passi.'),
  e('punta-tallone', 'Dondolo punta-tallone', 'stretching-dinamico', ['tibiale', 'polpacci'], 'nessuna',
    'In piedi, dondola lentamente dalle punte ai talloni sollevando a turno talloni e punte.'),
  e('stretch-tibiale', 'Seduto sui talloni', 'stretching-statico', ['tibiale', 'quadricipite'], 'tappetino',
    'In ginocchio, dorso dei piedi a terra. Siediti piano sui talloni finché senti allungarsi il davanti della gamba e mantieni.'),
  e('tibialis-raise-manubrio', 'Sollevamento punte con manubrio', 'allenamento', ['tibiale'], 'manubrio, panca',
    'Seduto sul bordo della panca, manubrio tenuto tra i piedi. Solleva le punte verso di te, poi scendi lentamente.'),
  e('tibialis-raise-cavo', 'Flessione del piede al cavo', 'allenamento', ['tibiale'], 'cavo basso con cavigliera',
    'Seduto davanti al cavo, cinghia sul dorso del piede. Porta la punta verso di te, poi rilascia controllando.'),
  // --- Trapezio ---
  e('circonduzioni-spalle', 'Rotazioni delle spalle', 'riscaldamento', ['trapezio', 'deltoide'], 'nessuna',
    'Braccia lungo i fianchi, disegna cerchi con le spalle in avanti e poi indietro, 10-15 per verso.'),
  e('scrollate-dinamiche', 'Scrollate e rilascio', 'stretching-dinamico', ['trapezio'], 'nessuna',
    'Solleva le spalle verso le orecchie, poi lasciale scendere e porta la testa piano da un lato all’altro. Ripeti con calma.'),
  e('stretch-trapezio', 'Allungamento laterale del collo', 'stretching-statico', ['trapezio', 'trapezio-superiore', 'collo'], 'nessuna',
    'Seduto o in piedi, porta l’orecchio verso la spalla. Con la mano dello stesso lato accompagna appena la testa, spalla opposta bassa. Mantieni.'),
  e('scrollate-manubri', 'Scrollate con manubri', 'allenamento', ['trapezio', 'trapezio-superiore'], 'manubri',
    'In piedi, manubri ai fianchi. Solleva le spalle verso le orecchie senza piegare i gomiti, tieni un attimo e scendi.'),
  e('tirate-al-mento', 'Tirate al mento', 'allenamento', ['trapezio', 'deltoide', 'trapezio-superiore', 'deltoide-laterale'], 'bilanciere EZ o cavo',
    'In piedi, presa larga. Tira il peso lungo il corpo fino al petto con i gomiti che salgono di lato, poi scendi.'),
  // --- Gran dorsale ---
  e('lat-machine-leggera', 'Lat machine leggera', 'riscaldamento', ['dorsale', 'bicipite'], 'lat machine',
    'Come la lat machine normale ma con carico molto leggero, 15-20 ripetizioni fluide.'),
  e('rotazioni-toraciche', 'Rotazioni toraciche a quattro zampe', 'stretching-dinamico', ['dorsale', 'obliqui'], 'tappetino',
    'A quattro zampe, una mano dietro la nuca. Porta il gomito verso il braccio a terra, poi aprilo verso il soffitto ruotando il busto.'),
  e('posizione-bambino', 'Posizione del bambino con braccia avanti', 'stretching-statico', ['dorsale', 'lombari'], 'tappetino',
    'In ginocchio, siediti sui talloni e allunga le braccia avanti a terra, petto verso il pavimento. Spingi le mani lontano e mantieni.'),
  e('lat-machine', 'Lat machine', 'allenamento', ['dorsale', 'bicipite', 'grande-rotondo'], 'lat machine',
    'Seduto, presa larga. Tira la barra al petto portando i gomiti in basso e indietro, poi risali controllando.'),
  e('rematore-bilanciere', 'Rematore con bilanciere', 'allenamento', ['dorsale', 'trapezio', 'romboidi', 'trapezio-medio-inferiore'], 'bilanciere',
    'Busto inclinato in avanti con schiena neutra. Tira il bilanciere verso l’ombelico, poi distendi le braccia.'),
  // --- Lombari ---
  e('good-morning-bastone', 'Good morning con bastone', 'riscaldamento', ['lombari', 'femorali', 'erettori-spinali'], 'bastone (o nessuna)',
    'Bastone sulle spalle, ginocchia appena piegate. Piegati in avanti dalle anche con la schiena dritta, poi risali.'),
  e('ginocchia-al-petto', 'Ginocchia al petto', 'stretching-statico', ['lombari', 'glutei'], 'tappetino',
    'Supino, abbraccia le ginocchia portandole al petto. Lascia la schiena appoggiata e mantieni respirando.'),
  e('hyperextension', 'Iperestensioni su panca 45°', 'allenamento', ['lombari', 'glutei', 'erettori-spinali'], 'panca 45°, disco',
    'Bacino sul cuscinetto, disco al petto. Scendi piegandoti dalle anche e risali fino ad allineare busto e gambe, senza inarcare.'),
  e('stacco-rumeno', 'Stacco rumeno', 'allenamento', ['femorali', 'glutei', 'lombari', 'bicipite-femorale', 'semitendinoso'], 'bilanciere o manubri',
    'In piedi, ginocchia appena piegate. Spingi indietro il bacino facendo scendere il peso lungo le gambe con la schiena neutra, poi risali.'),
  // --- Glutei ---
  e('ponte-glutei', 'Ponte a terra', 'riscaldamento', ['glutei', 'femorali'], 'tappetino',
    'Supino, ginocchia piegate. Solleva il bacino stringendo i glutei, tieni un secondo e scendi. 12-15 ripetizioni.'),
  e('slanci-avanti-dietro', 'Slanci della gamba avanti e dietro', 'stretching-dinamico', ['glutei', 'femorali', 'flessori-anca'], 'appoggio',
    'Tenendoti a un appoggio, oscilla una gamba avanti e indietro con ampiezza crescente, busto fermo.'),
  e('stretch-piriforme', 'Allungamento a quattro', 'stretching-statico', ['glutei', 'grande-gluteo', 'medio-gluteo'], 'tappetino',
    'Supino, appoggia una caviglia sul ginocchio opposto. Tira verso di te la coscia della gamba sotto finché senti il gluteo allungarsi.'),
  e('hip-thrust', 'Hip thrust con bilanciere', 'allenamento', ['glutei', 'femorali', 'grande-gluteo'], 'bilanciere, panca',
    'Schiena alta appoggiata alla panca, bilanciere sulle anche. Spingi il bacino in alto fino ad allineare busto e cosce, poi scendi.'),
  // --- Femorali ---
  e('passo-soldatino', 'Passo del soldatino', 'stretching-dinamico', ['femorali'], 'nessuna',
    'Camminando, slancia una gamba tesa in avanti cercando di toccarla con la mano opposta. Alterna le gambe.'),
  e('stretch-femorali-seduto', 'Allungamento femorali da seduto', 'stretching-statico', ['femorali', 'bicipite-femorale', 'semitendinoso'], 'tappetino',
    'Seduto con una gamba tesa e l’altra piegata. Inclinati in avanti dalle anche con la schiena dritta verso il piede e mantieni.'),
  e('leg-curl', 'Leg curl', 'allenamento', ['femorali', 'bicipite-femorale', 'semitendinoso'], 'macchina leg curl',
    'Prono o seduto alla macchina, rullo sopra i talloni. Fletti le ginocchia portando i talloni verso i glutei, poi distendi lentamente.'),
  // --- Polpacci ---
  e('salti-funicella', 'Saltelli con la corda', 'riscaldamento', ['polpacci'], 'corda (o nessuna)',
    'Saltelli leggeri sulle punte, 1-2 minuti a ritmo tranquillo.'),
  e('camminata-punte', 'Camminata sulle punte', 'stretching-dinamico', ['polpacci'], 'nessuna',
    'Cammina sulle punte salendo il più possibile, poi scendi a ogni passo fino ad appoggiare il tallone.'),
  e('stretch-polpaccio-muro', 'Allungamento polpaccio al muro', 'stretching-statico', ['polpacci', 'gastrocnemio'], 'muro',
    'Mani al muro, una gamba indietro tesa con il tallone a terra. Spingi il bacino avanti finché senti il polpaccio allungarsi e mantieni.'),
  e('calf-raise-piedi', 'Calf raise in piedi', 'allenamento', ['polpacci', 'gastrocnemio'], 'macchina o manubri, gradino',
    'Punte su un gradino e talloni liberi. Sali sulle punte il più possibile, poi scendi sotto il livello del gradino.'),
  e('calf-raise-seduto', 'Calf raise da seduto', 'allenamento', ['polpacci', 'soleo'], 'macchina calf seduto o manubri',
    'Seduto, peso sulle ginocchia e punte su un rialzo. Solleva i talloni, poi scendi lentamente.'),
  // --- Collo ---
  e('rotazioni-collo', 'Rotazioni lente del collo', 'riscaldamento', ['collo', 'trapezio-superiore'], 'nessuna',
    'Seduto o in piedi, gira lentamente la testa a destra e a sinistra, poi fai mezzi cerchi davanti, da una spalla all’altra. Mai indietro di scatto.'),
  e('si-no-collo', 'Sì e no lenti', 'stretching-dinamico', ['collo'], 'nessuna',
    'Muovi la testa come per dire sì (su e giù) e poi no (destra e sinistra), con ampiezza crescente e senza forzare.'),
  e('stretch-collo-avanti', 'Mento al petto', 'stretching-statico', ['collo', 'trapezio-superiore'], 'nessuna',
    'Seduto con la schiena dritta, porta il mento verso il petto e appoggia le mani sulla nuca senza tirare. Mantieni respirando.'),
  e('flessione-collo-disco', 'Flessione del collo con disco', 'allenamento', ['collo'], 'panca, disco leggero, asciugamano',
    'Supino con la testa fuori dalla panca, disco avvolto in un asciugamano sulla fronte. Porta il mento al petto e torna lentamente. Carichi bassi.'),
  e('estensione-collo-disco', 'Estensione del collo con disco', 'allenamento', ['collo', 'trapezio-superiore'], 'panca, disco leggero, asciugamano',
    'Prono con la testa fuori dalla panca, disco sulla nuca tenuto con le mani. Solleva la testa guardando avanti e scendi lentamente.'),
  // --- Flessori dell'anca ---
  e('stretch-psoas', 'Affondo in ginocchio', 'stretching-statico', ['flessori-anca', 'retto-femorale'], 'tappetino',
    'Un ginocchio a terra e l’altro piede avanti. Stringi il gluteo della gamba dietro e porta il bacino avanti finché senti allungare l’inguine.'),
  e('ginocchia-al-petto-sbarra', 'Ginocchia al petto alla sbarra', 'allenamento', ['flessori-anca', 'addominali'], 'sbarra o parallele (eventuale zavorra)',
    'Appeso alla sbarra, porta le ginocchia verso il petto senza dondolare, poi scendi lentamente.'),
  e('sollevamento-coscia-cavo', 'Sollevamento della coscia al cavo', 'allenamento', ['flessori-anca'], 'cavo basso con cavigliera',
    'Di spalle al cavo, cavigliera al piede. Porta il ginocchio in alto davanti a te, poi torna controllando.'),
  // --- Tricipite: capi ---
  e('estensioni-sopra-testa', 'Estensioni sopra la testa con manubrio', 'allenamento', ['tricipite-capo-lungo'], 'manubrio',
    'Seduto, manubrio tenuto a due mani sopra la testa. Piega i gomiti facendolo scendere dietro la nuca, poi distendi.'),
  e('dip-parallele', 'Dip alle parallele', 'allenamento', ['tricipite-capo-laterale', 'pettorale-basso'], 'parallele (eventuale zavorra)',
    'Braccia tese alle parallele. Scendi piegando i gomiti con il busto appena inclinato, poi spingi fino a distendere.'),
  e('panca-presa-stretta', 'Panca a presa stretta', 'allenamento', ['tricipite-capo-laterale', 'pettorale-basso'], 'bilanciere, panca',
    'Come la panca piana ma con mani alla larghezza delle spalle e gomiti vicini al corpo.'),
  // --- Bicipite: capi ---
  e('curl-panca-inclinata', 'Curl su panca inclinata', 'allenamento', ['bicipite-capo-lungo'], 'manubri, panca inclinata',
    'Seduto su panca a 45°, braccia lasciate pendere dietro il busto. Fletti i gomiti senza portarli avanti.'),
  e('curl-panca-scott', 'Curl alla panca Scott', 'allenamento', ['bicipite-capo-breve'], 'bilanciere EZ, panca Scott',
    'Braccia appoggiate sul cuscino inclinato. Fletti fino in alto e scendi lentamente senza distendere di scatto.'),
  e('curl-inverso', 'Curl a presa inversa', 'allenamento', ['brachiale', 'estensori-avambraccio'], 'bilanciere EZ',
    'In piedi, presa con i palmi in giù. Fletti i gomiti tenendo i polsi dritti, poi scendi.'),
  // --- Quadricipite: capi ---
  e('pressa-piedi-stretti', 'Pressa a piedi stretti e bassi', 'allenamento', ['vasto-laterale'], 'leg press',
    'Piedi vicini e in basso sulla pedana. Scendi finché le ginocchia arrivano a 90°, poi spingi senza bloccarle.'),
  e('squat-talloni-rialzati', 'Squat con talloni rialzati', 'allenamento', ['vasto-mediale'], 'manubri o bilanciere, rialzo',
    'Talloni su un rialzo basso, busto dritto. Scendi lasciando avanzare le ginocchia oltre le punte, poi risali.'),
  // --- Pettorale: fasci ---
  e('panca-inclinata-manubri', 'Panca inclinata con manubri', 'allenamento', ['pettorale-alto', 'deltoide-anteriore'], 'manubri, panca inclinata',
    'Panca a 30°. Manubri ai lati del petto alto, spingi verso l’alto avvicinandoli, poi scendi controllando.'),
  e('croci-cavo-alto', 'Croci ai cavi dall’alto', 'allenamento', ['pettorale-basso'], 'due cavi alti',
    'In mezzo ai cavi, busto appena in avanti. Porta le mani in basso davanti al bacino ad arco, poi torna aprendo.'),
  // --- Deltoide: fasci ---
  e('alzate-frontali', 'Alzate frontali', 'allenamento', ['deltoide-anteriore'], 'manubri o disco',
    'In piedi, solleva il peso davanti a te fino all’altezza degli occhi a braccia quasi tese, poi scendi lentamente.'),
  e('alzate-laterali-cavo', 'Alzata laterale al cavo', 'allenamento', ['deltoide-laterale'], 'cavo basso',
    'Di fianco al cavo, impugna con la mano lontana. Solleva il braccio di lato fino alla spalla, poi torna.'),
  e('alzate-posteriori', 'Alzate posteriori a busto inclinato', 'allenamento', ['deltoide-posteriore', 'romboidi'], 'manubri',
    'Busto inclinato in avanti quasi parallelo al pavimento. Apri le braccia di lato fino all’altezza delle spalle, poi scendi.'),
  e('face-pull', 'Face pull al cavo', 'allenamento', ['deltoide-posteriore', 'trapezio-medio-inferiore', 'romboidi'], 'cavo alto con corda',
    'Tira la corda verso il viso aprendo le mani ai lati della testa e i gomiti in alto, poi torna controllando.'),
  // --- Avambraccio ---
  e('farmer-walk', 'Camminata del contadino', 'allenamento', ['flessori-avambraccio', 'trapezio-superiore'], 'manubri o kettlebell pesanti',
    'Un peso per mano, spalle basse e busto dritto. Cammina per 20-40 metri a passi corti.'),
  e('curl-polso-inverso', 'Curl di polso inverso', 'allenamento', ['estensori-avambraccio'], 'manubrio o bilanciere, panca',
    'Avambracci sulle cosce, palmi in giù e polsi oltre le ginocchia. Solleva il dorso della mano, poi scendi.'),
  e('stretch-estensori-polso', 'Allungamento degli estensori del polso', 'stretching-statico', ['estensori-avambraccio'], 'nessuna',
    'Braccio teso davanti, palmo in giù. Con l’altra mano piega il polso verso il basso e mantieni.'),
  // --- Addominali: trasverso ---
  e('dead-bug', 'Dead bug', 'riscaldamento', ['trasverso', 'addominali'], 'tappetino',
    'Supino, braccia verso il soffitto e ginocchia a 90°. Distendi braccio e gamba opposti tenendo la schiena appoggiata, poi alterna.'),
  e('plank-zavorrato', 'Plank con disco sulla schiena', 'allenamento', ['trasverso'], 'tappetino, disco',
    'Sugli avambracci, corpo dritto dalla testa ai talloni, disco sulla schiena. Stringi pancia e glutei e mantieni 20-40 s per serie.'),
  e('pallof-press', 'Pallof press', 'allenamento', ['trasverso', 'obliqui'], 'cavo o elastico',
    'Di fianco al cavo, maniglia al petto. Spingi le braccia avanti senza farti ruotare, tieni 2 s e torna.'),
  // --- Lombari ---
  e('stacco-terra', 'Stacco da terra', 'allenamento', ['erettori-spinali', 'grande-gluteo', 'femorali'], 'bilanciere',
    'Bilanciere sopra i piedi, schiena neutra e petto alto. Spingi il pavimento e alza il bilanciere lungo le gambe fino in piedi, poi riappoggialo.'),
  e('suitcase-carry', 'Camminata con un solo peso', 'allenamento', ['quadrato-lombi', 'obliqui'], 'manubrio o kettlebell',
    'Un peso in una mano sola. Cammina 20-30 metri restando dritto senza piegarti dal lato del peso, poi cambia mano.'),
  e('good-morning-bilanciere', 'Good morning con bilanciere', 'allenamento', ['erettori-spinali', 'semitendinoso'], 'bilanciere',
    'Bilanciere sulle spalle, ginocchia morbide. Piegati in avanti dalle anche con la schiena neutra, poi risali.'),
  // --- Schiena ---
  e('y-raise', 'Alzate a Y su panca inclinata', 'allenamento', ['trapezio-medio-inferiore'], 'manubri leggeri, panca inclinata',
    'Prono sulla panca inclinata, braccia giù. Solleva le braccia in avanti a formare una Y con i pollici in su, poi scendi.'),
  e('rematore-cavo-seduto', 'Rematore al cavo da seduto', 'allenamento', ['romboidi', 'dorsale'], 'pulley basso',
    'Seduto, busto dritto. Tira la maniglia verso l’ombelico stringendo le scapole, poi distendi le braccia.'),
  e('pullover-cavo', 'Pullover al cavo', 'allenamento', ['grande-rotondo', 'dorsale'], 'cavo alto con barra',
    'In piedi, braccia tese avanti in alto. Porta la barra verso le cosce ad arco, gomiti quasi tesi, poi risali.'),
  // --- Glutei ---
  e('affondi-bulgari', 'Affondi bulgari', 'allenamento', ['grande-gluteo', 'quadricipite'], 'manubri, panca',
    'Piede dietro appoggiato sulla panca. Scendi con la gamba davanti finché la coscia è parallela al pavimento, poi risali.'),
  e('abductor-machine', 'Abductor machine', 'allenamento', ['medio-gluteo'], 'macchina abduttori',
    'Seduto, cuscinetti all’esterno delle ginocchia. Apri le gambe, tieni un attimo e richiudi lentamente.'),
  e('camminata-elastico', 'Passi laterali con elastico', 'riscaldamento', ['medio-gluteo', 'glutei'], 'mini elastico',
    'Elastico sopra le ginocchia, gambe semipiegate. Fai 10-15 passi di lato per verso senza far chiudere le ginocchia.'),
  // --- Polpacci ---
  e('stretch-soleo', 'Allungamento polpaccio a ginocchio piegato', 'stretching-statico', ['soleo'], 'muro',
    'Come l’allungamento al muro ma piega il ginocchio della gamba dietro, tallone a terra. Lo senti più in basso.'),
  // --- Altri esercizi ---
  e('adduzione-cavo', 'Adduzione al cavo', 'allenamento', ['adduttori'], 'cavo basso con cavigliera',
    'Di fianco al cavo, cavigliera alla gamba vicina. Porta la gamba davanti all’altra incrociando, poi torna lentamente.'),
  e('copenhagen-plank', 'Plank laterale Copenhagen', 'allenamento', ['adduttori', 'obliqui'], 'panca (eventuale disco)',
    'Di fianco, piede di sopra appoggiato sulla panca. Solleva il bacino e tieni il corpo dritto 15-30 s per lato.'),
  e('tibialis-raise-muro', 'Sollevamento punte al muro con zaino', 'allenamento', ['tibiale'], 'muro, zaino o giubbotto zavorrato',
    'Schiena al muro, talloni 30 cm avanti. Solleva le punte il più possibile e scendi lentamente.'),
  e('calf-raise-pressa', 'Calf alla leg press', 'allenamento', ['gastrocnemio'], 'leg press',
    'Avampiedi sul bordo basso della pedana, gambe tese. Spingi con le punte e torna allungando il polpaccio.'),
  e('collo-fascia', 'Flessione laterale del collo con disco', 'allenamento', ['collo'], 'panca, disco leggero, asciugamano',
    'Sdraiato sul fianco con la testa fuori dalla panca, disco sulla tempia. Porta l’orecchio verso la spalla e torna. Carichi bassi.'),
  e('leg-raise-panca', 'Sollevamento gambe su panca con zavorra', 'allenamento', ['flessori-anca', 'addominali'], 'panca, cavigliere zavorrate',
    'Supino con le mani dietro la testa che tengono la panca. Solleva le gambe tese fino in verticale, poi scendi senza inarcare.'),
  // --- Muscoli profondi aggiunti con la mappa dettagliata ---
  e('dip-scapolari', 'Dip scapolari alle parallele', 'allenamento', ['piccolo-pettorale', 'trapezio-medio-inferiore', 'dentato-anteriore'], 'parallele',
    'Sostieniti alle parallele a braccia tese. Senza piegare i gomiti, lascia salire le spalle verso le orecchie e poi spingile in basso, lontano dalle orecchie.'),
  e('stretch-piccolo-pettorale', 'Allungamento piccolo pettorale all’angolo', 'stretching-statico', ['piccolo-pettorale', 'pettorale-alto'], 'muro',
    'Avambraccio contro lo stipite con il gomito più alto della spalla. Fai un passo avanti e ruota il busto in fuori finché senti allungare sotto la clavicola.'),
  e('conchiglia-elastico', 'Conchiglia con elastico', 'allenamento', ['piriforme', 'medio-gluteo', 'piccolo-gluteo'], 'elastico',
    'Sdraiato su un fianco, ginocchia piegate e elastico sopra le ginocchia. Tenendo i piedi uniti, apri il ginocchio di sopra come una conchiglia e richiudi lento.'),
  e('rotazione-esterna-anca-seduto', 'Rotazione esterna dell’anca al cavo', 'allenamento', ['piriforme', 'grande-gluteo'], 'cavo basso',
    'Seduto su una panca alta, cavigliera al cavo dal lato interno. Ruota la tibia verso l’interno così che la coscia ruota in fuori, poi torna lento.'),
  e('stretch-piriforme-figura-4', 'Figura 4 da seduto', 'stretching-statico', ['piriforme', 'medio-gluteo'], 'sedia',
    'Seduto, appoggia la caviglia sul ginocchio opposto. Con la schiena dritta piega il busto in avanti finché senti allungare il gluteo.'),
  e('eversione-elastico', 'Eversione del piede con elastico', 'allenamento', ['peronei'], 'elastico',
    'Seduto con l’elastico attorno all’avampiede, fissato dal lato interno. Ruota la pianta del piede verso l’esterno e torna lento.'),
  e('camminata-bordi-esterni', 'Camminata sui bordi interni del piede', 'riscaldamento', ['peronei', 'tibiale'], 'nessuna',
    'Cammina per 20-30 passi appoggiando solo il bordo interno dei piedi, poi altri 20-30 sul bordo esterno.'),
  e('equilibrio-una-gamba', 'Equilibrio su una gamba', 'allenamento', ['peronei', 'tibiale', 'medio-gluteo'], 'nessuna',
    'Stai su un piede con il ginocchio morbido per 30-45 secondi. Per renderlo più difficile chiudi gli occhi o sali su un cuscino.'),
  e('stretch-peronei', 'Allungamento dei peronei', 'stretching-statico', ['peronei'], 'nessuna',
    'Seduto, accavalla una gamba e con la mano ruota la pianta del piede verso l’interno e verso il basso. Mantieni.'),

]

// Esercizi indicati proprio per quel muscolo. Per un gruppo include anche
// quelli dei suoi sotto-muscoli.
// Esercizi scritti a mano + importati da free-exercise-db (tradotti) + MoveKit.
export const esercizi = [...eserciziBase, ...importati, ...movekit]

// Slug MoveKit dello stesso movimento (serve per il video 3D), se c'è.
export const slugVideo = (e) => (e.fonte === 'movekit' ? e.id.slice(3) : gemelli[e.id])

export function eserciziSpecifici(idMuscolo, tipo) {
  const m = perId[idMuscolo]
  const ids = new Set([idMuscolo])
  if (m && !m.gruppoPadre) for (const s of sottoMuscoli(idMuscolo)) ids.add(s.id)
  // prima gli esercizi in cui il muscolo è il principale (più in alto nella lista muscoli)
  const posizione = (e) => e.muscoli.findIndex((x) => ids.has(x))
  return esercizi
    .filter((e) => e.tipo === tipo && posizione(e) >= 0)
    .map((e, i) => [e, posizione(e) * 1000 + i])
    .sort((a, b) => a[1] - b[1])
    .map(([e]) => e)
}

// Come eserciziSpecifici, ma per un sotto-muscolo senza esercizi propri
// restituisce quelli del gruppo.
export function eserciziPer(idMuscolo, tipo) {
  const specifici = eserciziSpecifici(idMuscolo, tipo)
  const m = perId[idMuscolo]
  if (specifici.length || !m?.gruppoPadre) return specifici
  return eserciziSpecifici(m.gruppoPadre, tipo)
}

export const esercizioPerId = (id) => esercizi.find((e) => e.id === id)

// Filtro per attrezzatura: decide il primo attrezzo indicato.
// Filtro per attrezzatura: si guarda il primo attrezzo indicato.
export const ATTREZZATURE = ['tutti', 'corpo', 'manubri', 'bilanciere', 'macchine']
const MACCHINE = /cav|macchina|lat machine|leg press|pulley|multipower|smith/
const BILANCIERE = /bilanciere|\bbarra\b|disco/
export function categoriaAttrezzo(e) {
  const primo = e.attrezzatura.toLowerCase().split(/,| o /)[0]
  if (MACCHINE.test(primo)) return 'macchine'
  if (/manubr|kettlebell/.test(primo)) return 'manubri'
  if (BILANCIERE.test(primo)) return 'bilanciere'
  return 'corpo'
}

// Per chi inizia: prima gli esercizi semplici (quelli senza livello sono di base).
const GRADO = { principiante: 0, intermedio: 1, esperto: 2 }
export function ordinaPerLivello(elenco, livello) {
  if (livello !== 'principiante') return elenco
  return elenco
    .map((e, i) => [GRADO[e.livello] ?? 0, i, e])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([, , e]) => e)
}
