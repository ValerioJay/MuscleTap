// Esercizi collegati ai muscoli per id (un esercizio può servire più muscoli).
// tipo: 'riscaldamento' | 'stretching-dinamico' | 'stretching-statico' | 'allenamento'
const e = (id, nome, tipo, muscoli, attrezzatura, istruzioni) => ({
  id, nome, tipo, muscoli, attrezzatura, istruzioni,
})

export const esercizi = [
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
    muscoli: ['tricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Porta un braccio sopra la testa e piega il gomito, la mano scende dietro la nuca. Con l’altra mano spingi delicatamente il gomito verso il basso e mantieni.',
  },
  {
    id: 'french-press',
    nome: 'French press con bilanciere',
    tipo: 'allenamento',
    muscoli: ['tricipite'],
    attrezzatura: 'bilanciere EZ, panca',
    istruzioni:
      'Sdraiato su panca, braccia tese sopra il petto. Piega solo i gomiti portando il bilanciere verso la fronte, poi distendi.',
  },
  {
    id: 'push-down-cavo',
    nome: 'Push down al cavo',
    tipo: 'allenamento',
    muscoli: ['tricipite'],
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
    muscoli: ['bicipite'],
    attrezzatura: 'bilanciere',
    istruzioni:
      'In piedi, presa supina larghezza spalle. Fletti i gomiti portando il bilanciere al petto senza dondolare, poi scendi controllando.',
  },
  {
    id: 'curl-manubri-alternato',
    nome: 'Curl alternato con manubri',
    tipo: 'allenamento',
    muscoli: ['bicipite'],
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
    muscoli: ['quadricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Fai un passo lungo in avanti e scendi finché il ginocchio dietro si avvicina al pavimento, poi avanza con l’altra gamba.',
  },
  {
    id: 'stretch-quadricipite-in-piedi',
    nome: 'Allungamento quadricipite in piedi',
    tipo: 'stretching-statico',
    muscoli: ['quadricipite'],
    attrezzatura: 'nessuna (eventuale appoggio)',
    istruzioni:
      'In piedi, afferra la caviglia e porta il tallone verso il gluteo, ginocchia vicine e bacino in avanti. Mantieni.',
  },
  {
    id: 'squat-bilanciere',
    nome: 'Squat con bilanciere',
    tipo: 'allenamento',
    muscoli: ['quadricipite', 'glutei'],
    attrezzatura: 'bilanciere, rack',
    istruzioni:
      'Bilanciere sulle spalle, piedi larghezza spalle. Scendi piegando anche e ginocchia con la schiena neutra, poi risali spingendo sui talloni.',
  },
  {
    id: 'leg-extension',
    nome: 'Leg extension',
    tipo: 'allenamento',
    muscoli: ['quadricipite'],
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
  e('panca-piana', 'Panca piana con bilanciere', 'allenamento', ['pettorale', 'tricipite'], 'bilanciere, panca',
    'Sdraiato, scapole strette e piedi a terra. Scendi col bilanciere a metà petto, poi spingi fino a distendere le braccia.'),
  e('croci-manubri', 'Croci con manubri', 'allenamento', ['pettorale'], 'manubri, panca',
    'Sdraiato, manubri sopra il petto e gomiti appena piegati. Apri le braccia ad arco fino all’altezza del petto, poi richiudi.'),
  // --- Deltoide ---
  e('rotazioni-bastone', 'Passaggi col bastone sopra la testa', 'stretching-dinamico', ['deltoide', 'pettorale'], 'bastone o elastico',
    'Impugna il bastone con presa larga, braccia tese. Portalo da davanti, sopra la testa, fino dietro la schiena e torna, senza piegare i gomiti.'),
  e('stretch-deltoide-incrociato', 'Braccio incrociato al petto', 'stretching-statico', ['deltoide', 'trapezio'], 'nessuna',
    'Porta un braccio teso davanti al petto e con l’altra mano tiralo verso di te sopra il gomito. Spalle basse, mantieni.'),
  e('lento-avanti-manubri', 'Lento avanti con manubri', 'allenamento', ['deltoide', 'tricipite'], 'manubri, panca con schienale',
    'Seduto con schiena appoggiata, manubri all’altezza delle spalle. Spingi verso l’alto fino a braccia tese, poi scendi controllando.'),
  e('alzate-laterali', 'Alzate laterali', 'allenamento', ['deltoide'], 'manubri',
    'In piedi, manubri ai fianchi e gomiti appena piegati. Solleva le braccia di lato fino all’altezza delle spalle, poi scendi lentamente.'),
  // --- Avambraccio ---
  e('circonduzioni-polsi', 'Circonduzioni dei polsi', 'riscaldamento', ['avambraccio'], 'nessuna',
    'Dita intrecciate o pugni chiusi, ruota i polsi in un senso e nell’altro per 20-30 secondi.'),
  e('apri-chiudi-mani', 'Apri e chiudi con flessione del polso', 'stretching-dinamico', ['avambraccio'], 'nessuna',
    'Braccia tese davanti, chiudi il pugno piegando il polso in basso, poi apri la mano piegando il polso in alto. Ritmo fluido.'),
  e('stretch-flessori-polso', 'Allungamento dei flessori del polso', 'stretching-statico', ['avambraccio'], 'nessuna',
    'Braccio teso davanti, palmo in fuori e dita in alto. Con l’altra mano tira dolcemente le dita verso di te e mantieni. Poi ripeti con le dita in basso.'),
  e('curl-polso', 'Curl di polso con bilanciere', 'allenamento', ['avambraccio'], 'bilanciere o manubri, panca',
    'Seduto, avambracci appoggiati sulle cosce e polsi oltre le ginocchia, palmi in alto. Fletti solo i polsi sollevando il peso, poi scendi.'),
  e('curl-martello', 'Curl a martello', 'allenamento', ['avambraccio', 'bicipite'], 'manubri',
    'In piedi, manubri ai fianchi con i palmi che si guardano. Fletti i gomiti mantenendo la presa neutra, poi scendi controllando.'),
  // --- Addominali ---
  e('marcia-ginocchia-alte', 'Marcia a ginocchia alte', 'riscaldamento', ['addominali', 'quadricipite'], 'nessuna',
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
  e('stretch-laterale', 'Allungamento laterale da in piedi', 'stretching-statico', ['obliqui', 'dorsale'], 'nessuna',
    'Piedi uniti, braccia sopra la testa con le mani unite. Inclinati da un lato fino a sentire il fianco allungarsi e mantieni.'),
  e('woodchopper-cavo', 'Woodchopper al cavo', 'allenamento', ['obliqui', 'addominali'], 'cavo',
    'Di fianco al cavo alto, impugna con due mani. Tira in diagonale verso il ginocchio opposto ruotando il busto, poi torna controllando.'),
  e('piegamenti-laterali-manubrio', 'Piegamenti laterali con manubrio', 'allenamento', ['obliqui'], 'manubrio',
    'In piedi, manubrio in una mano. Inclinati dal lato del peso e risali usando il fianco opposto. Poi cambia lato.'),
  // --- Adduttori ---
  e('jumping-jack', 'Jumping jack', 'riscaldamento', ['adduttori', 'polpacci', 'deltoide'], 'nessuna',
    'Saltella aprendo gambe e braccia, poi richiudi. Ritmo moderato per 30-60 secondi.'),
  e('slanci-laterali', 'Slanci laterali della gamba', 'stretching-dinamico', ['adduttori', 'glutei'], 'appoggio',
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
  e('stretch-trapezio', 'Allungamento laterale del collo', 'stretching-statico', ['trapezio'], 'nessuna',
    'Seduto o in piedi, porta l’orecchio verso la spalla. Con la mano dello stesso lato accompagna appena la testa, spalla opposta bassa. Mantieni.'),
  e('scrollate-manubri', 'Scrollate con manubri', 'allenamento', ['trapezio'], 'manubri',
    'In piedi, manubri ai fianchi. Solleva le spalle verso le orecchie senza piegare i gomiti, tieni un attimo e scendi.'),
  e('tirate-al-mento', 'Tirate al mento', 'allenamento', ['trapezio', 'deltoide'], 'bilanciere EZ o cavo',
    'In piedi, presa larga. Tira il peso lungo il corpo fino al petto con i gomiti che salgono di lato, poi scendi.'),
  // --- Gran dorsale ---
  e('lat-machine-leggera', 'Lat machine leggera', 'riscaldamento', ['dorsale', 'bicipite'], 'lat machine',
    'Come la lat machine normale ma con carico molto leggero, 15-20 ripetizioni fluide.'),
  e('rotazioni-toraciche', 'Rotazioni toraciche a quattro zampe', 'stretching-dinamico', ['dorsale', 'obliqui'], 'tappetino',
    'A quattro zampe, una mano dietro la nuca. Porta il gomito verso il braccio a terra, poi aprilo verso il soffitto ruotando il busto.'),
  e('posizione-bambino', 'Posizione del bambino con braccia avanti', 'stretching-statico', ['dorsale', 'lombari'], 'tappetino',
    'In ginocchio, siediti sui talloni e allunga le braccia avanti a terra, petto verso il pavimento. Spingi le mani lontano e mantieni.'),
  e('lat-machine', 'Lat machine', 'allenamento', ['dorsale', 'bicipite'], 'lat machine',
    'Seduto, presa larga. Tira la barra al petto portando i gomiti in basso e indietro, poi risali controllando.'),
  e('rematore-bilanciere', 'Rematore con bilanciere', 'allenamento', ['dorsale', 'trapezio'], 'bilanciere',
    'Busto inclinato in avanti con schiena neutra. Tira il bilanciere verso l’ombelico, poi distendi le braccia.'),
  // --- Lombari ---
  e('good-morning-bastone', 'Good morning con bastone', 'riscaldamento', ['lombari', 'femorali'], 'bastone (o nessuna)',
    'Bastone sulle spalle, ginocchia appena piegate. Piegati in avanti dalle anche con la schiena dritta, poi risali.'),
  e('ginocchia-al-petto', 'Ginocchia al petto', 'stretching-statico', ['lombari', 'glutei'], 'tappetino',
    'Supino, abbraccia le ginocchia portandole al petto. Lascia la schiena appoggiata e mantieni respirando.'),
  e('hyperextension', 'Iperestensioni su panca 45°', 'allenamento', ['lombari', 'glutei'], 'panca 45°, disco',
    'Bacino sul cuscinetto, disco al petto. Scendi piegandoti dalle anche e risali fino ad allineare busto e gambe, senza inarcare.'),
  e('stacco-rumeno', 'Stacco rumeno', 'allenamento', ['femorali', 'glutei', 'lombari'], 'bilanciere o manubri',
    'In piedi, ginocchia appena piegate. Spingi indietro il bacino facendo scendere il peso lungo le gambe con la schiena neutra, poi risali.'),
  // --- Glutei ---
  e('ponte-glutei', 'Ponte a terra', 'riscaldamento', ['glutei', 'femorali'], 'tappetino',
    'Supino, ginocchia piegate. Solleva il bacino stringendo i glutei, tieni un secondo e scendi. 12-15 ripetizioni.'),
  e('slanci-avanti-dietro', 'Slanci della gamba avanti e dietro', 'stretching-dinamico', ['glutei', 'femorali'], 'appoggio',
    'Tenendoti a un appoggio, oscilla una gamba avanti e indietro con ampiezza crescente, busto fermo.'),
  e('stretch-piriforme', 'Allungamento a quattro', 'stretching-statico', ['glutei'], 'tappetino',
    'Supino, appoggia una caviglia sul ginocchio opposto. Tira verso di te la coscia della gamba sotto finché senti il gluteo allungarsi.'),
  e('hip-thrust', 'Hip thrust con bilanciere', 'allenamento', ['glutei', 'femorali'], 'bilanciere, panca',
    'Schiena alta appoggiata alla panca, bilanciere sulle anche. Spingi il bacino in alto fino ad allineare busto e cosce, poi scendi.'),
  // --- Femorali ---
  e('passo-soldatino', 'Passo del soldatino', 'stretching-dinamico', ['femorali'], 'nessuna',
    'Camminando, slancia una gamba tesa in avanti cercando di toccarla con la mano opposta. Alterna le gambe.'),
  e('stretch-femorali-seduto', 'Allungamento femorali da seduto', 'stretching-statico', ['femorali'], 'tappetino',
    'Seduto con una gamba tesa e l’altra piegata. Inclinati in avanti dalle anche con la schiena dritta verso il piede e mantieni.'),
  e('leg-curl', 'Leg curl', 'allenamento', ['femorali'], 'macchina leg curl',
    'Prono o seduto alla macchina, rullo sopra i talloni. Fletti le ginocchia portando i talloni verso i glutei, poi distendi lentamente.'),
  // --- Polpacci ---
  e('salti-funicella', 'Saltelli con la corda', 'riscaldamento', ['polpacci'], 'corda (o nessuna)',
    'Saltelli leggeri sulle punte, 1-2 minuti a ritmo tranquillo.'),
  e('camminata-punte', 'Camminata sulle punte', 'stretching-dinamico', ['polpacci'], 'nessuna',
    'Cammina sulle punte salendo il più possibile, poi scendi a ogni passo fino ad appoggiare il tallone.'),
  e('stretch-polpaccio-muro', 'Allungamento polpaccio al muro', 'stretching-statico', ['polpacci'], 'muro',
    'Mani al muro, una gamba indietro tesa con il tallone a terra. Spingi il bacino avanti finché senti il polpaccio allungarsi e mantieni.'),
  e('calf-raise-piedi', 'Calf raise in piedi', 'allenamento', ['polpacci'], 'macchina o manubri, gradino',
    'Punte su un gradino e talloni liberi. Sali sulle punte il più possibile, poi scendi sotto il livello del gradino.'),
  e('calf-raise-seduto', 'Calf raise da seduto', 'allenamento', ['polpacci'], 'macchina calf seduto o manubri',
    'Seduto, peso sulle ginocchia e punte su un rialzo. Solleva i talloni, poi scendi lentamente.'),
]

export function eserciziPer(idMuscolo, tipo) {
  return esercizi.filter((e) => e.tipo === tipo && e.muscoli.includes(idMuscolo))
}
