// Esercizi di stretching e allenamento, collegati ai muscoli per id.
export const esercizi = [
  // --- Tricipite ---
  {
    id: 'stretch-tricipite-sopra-testa',
    nome: 'Allungamento tricipite sopra la testa',
    tipo: 'stretching',
    muscoli: ['tricipite'],
    attrezzatura: 'nessuna',
    istruzioni:
      'Porta un braccio sopra la testa e piega il gomito, la mano scende dietro la nuca. Con l’altra mano spingi delicatamente il gomito verso il basso. Tieni 20-30 s per lato.',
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
    id: 'stretch-bicipite-muro',
    nome: 'Allungamento bicipite al muro',
    tipo: 'stretching',
    muscoli: ['bicipite'],
    attrezzatura: 'muro',
    istruzioni:
      'Appoggia il palmo al muro all’altezza della spalla con il braccio teso e il pollice in basso. Ruota lentamente il busto dalla parte opposta. Tieni 20-30 s per lato.',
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
    id: 'stretch-quadricipite-in-piedi',
    nome: 'Allungamento quadricipite in piedi',
    tipo: 'stretching',
    muscoli: ['quadricipite'],
    attrezzatura: 'nessuna (eventuale appoggio)',
    istruzioni:
      'In piedi, afferra la caviglia e porta il tallone verso il gluteo, ginocchia vicine e bacino in avanti. Tieni 20-30 s per lato.',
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
