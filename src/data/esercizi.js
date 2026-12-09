// Esercizi collegati ai muscoli per id.
// tipo: 'riscaldamento' | 'stretching-dinamico' | 'stretching-statico' | 'allenamento'
export const esercizi = [
  // --- Tricipite ---
  {
    id: 'circonduzioni-braccia',
    nome: 'Circonduzioni delle braccia',
    tipo: 'riscaldamento',
    muscoli: ['tricipite', 'bicipite'],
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
    muscoli: ['quadricipite'],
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
    muscoli: ['quadricipite'],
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
]

export function eserciziPer(idMuscolo, tipo) {
  return esercizi.filter((e) => e.tipo === tipo && e.muscoli.includes(idMuscolo))
}
