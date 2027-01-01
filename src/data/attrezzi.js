// Attrezzi da cui partire: ognuno raccoglie tutti gli esercizi che lo usano,
// anche insieme ad altri ("manubri, panca" sta sia nei manubri sia nella panca).
import { esercizi, ordinaPerLivello } from './esercizi.js'
import { gruppoDi, perId } from './muscoli.js'

const a = (id, prova, nome, sinonimi, nomeEn, sinonimiEn) => ({ id, prova, nome, sinonimi, en: { nome: nomeEn, sinonimi: sinonimiEn } })

// Nell'ordine in cui si vedono. `prova` si applica al testo di `attrezzatura`.
export const attrezzi = [
  a('corpo-libero', /^(corpo libero|nessuna|tappetino|appoggio)$|nessuna\b/, 'Corpo libero', ['senza attrezzi', 'niente', 'tappetino'], 'Bodyweight', ['no equipment', 'mat']),
  a('sbarra', /\bsbarra\b/, 'Sbarra per trazioni', ['barra fissa', 'pull up bar'], 'Pull-up bar', ['chin-up bar', 'high bar']),
  a('manubri', /manubri/, 'Manubri', ['manubrio', 'pesetti', 'pesi'], 'Dumbbells', ['dumbbell', 'weights']),
  a('bilanciere', /bilanciere/, 'Bilanciere', ['sbarra con i pesi', 'barra', 'asta', 'bilanciere ez', 'landmine'], 'Barbell', ['bar with weights', 'ez bar', 'landmine']),
  a('kettlebell', /kettlebell/, 'Kettlebell', ['ghiria', 'palla con maniglia'], 'Kettlebell', ['girya']),
  a('panca', /panca/, 'Panca', ['panca piana', 'panca inclinata', 'panchetta'], 'Bench', ['flat bench', 'incline bench']),
  a('elastico', /elastico/, 'Elastico', ['elastici', 'fascia elastica', 'loop band'], 'Resistance band', ['elastic band', 'loop band']),
  a('cinghie', /cinghie/, 'Cinghie da sospensione', ['trx', 'suspension trainer'], 'Suspension straps', ['trx', 'suspension trainer']),
  a('parallele', /parallele/, 'Parallele', ['dip station', 'barre parallele'], 'Parallel bars', ['dip bars', 'dip station']),
  a('cavi', /\bcav[oi]\b|pulley|lat machine/, 'Cavi e lat machine', ['cavo', 'ercolina', 'pulley', 'torre'], 'Cables & lat pulldown', ['cable machine', 'pulley']),
  a('macchine', /macchina|leg press|cyclette/, 'Macchine', ['macchina', 'leg press', 'leg extension', 'cyclette', 'tapis roulant', 'vogatore'], 'Machines', ['leg press', 'leg extension', 'treadmill', 'exercise bike', 'rower']),
  a('multipower', /multipower/, 'Multipower', ['smith machine', 'bilanciere guidato'], 'Smith machine', ['multipower']),
  a('disco', /\bdisco\b/, 'Dischi', ['disco', 'ghisa', 'piastra'], 'Weight plates', ['plate']),
  a('rialzo', /rialzo|gradino/, 'Rialzo, box o gradino', ['step', 'scalino', 'plyo box'], 'Box or step', ['plyo box', 'stair']),
  a('fitball', /fitball/, 'Fitball', ['palla grande', 'swiss ball', 'palla svizzera'], 'Exercise ball', ['swiss ball', 'fitball', 'stability ball']),
  a('palla-medica', /palla medica/, 'Palla medica', ['medicine ball', 'slam ball'], 'Medicine ball', ['slam ball']),
  a('dischi-scorrevoli', /dischi scorrevoli/, 'Dischi scorrevoli', ['slider', 'pattine'], 'Sliders', ['gliding discs']),
  a('muro', /\bmuro\b|stipite/, 'Muro o porta', ['parete', 'stipite'], 'Wall or doorway', ['door frame']),
  a('sedia', /sedia/, 'Sedia', ['sgabello'], 'Chair', ['stool']),
  a('asciugamano', /asciugamano/, 'Asciugamano', ['telo'], 'Towel', []),
  a('bastone', /baston/, 'Bastone', ['manico di scopa', 'palo', 'bastoncini'], 'Stick', ['broomstick', 'pole']),
  a('zaino', /zaino/, 'Zaino', ['borsa'], 'Backpack', ['bag']),
  a('corda', /^corda\b/, 'Corda per saltare', ['funicella'], 'Jump rope', ['skipping rope']),
  a('battle-rope', /battle rope/, 'Battle rope', ['corde', 'funi'], 'Battle ropes', ['heavy ropes']),
  a('rullo', /rullo/, 'Rullo', ['foam roller', 'rullo per avambracci'], 'Roller', ['foam roller', 'wrist roller']),
  a('slitta', /slitta/, 'Slitta', ['sled'], 'Sled', ['prowler']),
]

export const attrezzoPerId = Object.fromEntries(attrezzi.map((x) => [x.id, x]))

// Dove la fonte è imprecisa (trazioni segnate "corpo libero", panca piana senza
// panca…) qui c'è l'attrezzatura reale, usata solo per raggruppare.
const PRECISA = {
  'rotazione-esterna-anca-seduto': 'cavo basso, panca',
  'calf-raise-seduto': 'macchina calf seduto o manubri, rialzo',
  'fedb-pullups': 'sbarra',
  'fedb-chin-up': 'sbarra',
  'fedb-scapular-pull-up': 'sbarra',
  'fedb-inverted-row': 'sbarra o bilanciere',
  'fedb-dips-triceps-version': 'parallele',
  'fedb-goblet-squat': 'kettlebell o manubrio',
  'fedb-smith-machine-incline-bench-press': 'multipower, panca',
  'fedb-smith-machine-squat': 'multipower',
  'fedb-smith-machine-calf-raise': 'multipower, rialzo',
  'fedb-flat-bench-lying-leg-raise': 'panca',
  'fedb-decline-crunch': 'panca',
  'fedb-bench-dips': 'panca',
  'fedb-flutter-kicks': 'panca',
  'fedb-push-ups-with-feet-elevated': 'panca o rialzo',
  'fedb-incline-push-up': 'panca o rialzo',
  'fedb-step-up-with-knee-raise': 'rialzo',
  'fedb-barbell-bench-press-medium-grip': 'bilanciere, panca',
  'fedb-barbell-incline-bench-press-medium-grip': 'bilanciere, panca',
  'fedb-decline-barbell-bench-press': 'bilanciere, panca',
  'fedb-close-grip-barbell-bench-press': 'bilanciere, panca',
  'fedb-preacher-curl': 'bilanciere, panca',
  'fedb-spider-curl': 'bilanciere EZ, panca',
  'fedb-box-squat': 'bilanciere, panca o rialzo',
  'fedb-barbell-ab-rollout': 'bilanciere, disco',
  'fedb-wrist-rotations-with-straight-bar': 'bastone o bilanciere',
  'fedb-incline-cable-flye': 'cavo, panca',
  'mk-cable-bench-press': 'cavo, panca',
  'fedb-dumbbell-bench-press': 'manubri, panca',
  'fedb-decline-dumbbell-bench-press': 'manubri, panca',
  'fedb-incline-dumbbell-flyes': 'manubri, panca',
  'fedb-dumbbell-flyes': 'manubri, panca',
  'fedb-straight-arm-dumbbell-pullover': 'manubri, panca',
  'fedb-seated-side-lateral-raise': 'manubri, panca',
  'fedb-reverse-flyes': 'manubri, panca',
  'fedb-incline-dumbbell-curl': 'manubri, panca',
  'fedb-palms-up-dumbbell-wrist-curl-over-a-bench': 'manubri, panca',
  'fedb-palms-down-dumbbell-wrist-curl-over-a-bench': 'manubri, panca',
  'fedb-one-arm-dumbbell-row': 'manubri, panca',
  'fedb-dumbbell-incline-row': 'manubri, panca',
  'fedb-dumbbell-step-ups': 'manubri, panca o rialzo',
  'fedb-standing-dumbbell-calf-raise': 'manubri, rialzo',
  'fedb-dumbbell-seated-one-leg-calf-raise': 'manubri, rialzo',
  'mk-dumbbell-single-leg-calf-raise': 'manubri, disco, rialzo',
  'mk-deficit-barbell-romanian-deadlift': 'bilanciere, disco, rialzo',
  'fedb-one-arm-against-wall': 'muro',
  'fedb-calf-stretch-hands-against-wall': 'muro',
  'fedb-standing-soleus-and-achilles-stretch': 'muro',
  'fedb-triceps-stretch': 'asciugamano',
  'fedb-seated-calf-stretch': 'asciugamano',
  'fedb-leg-up-hamstring-stretch': 'nessuna o asciugamano',
}
export const ID_PRECISATI = Object.keys(PRECISA)

export const usaAttrezzo = (e, attrezzo) => attrezzo.prova.test(PRECISA[e.id] ?? e.attrezzatura)

// Esercizi di ogni attrezzo, calcolati una volta sola; l'allenamento viene prima.
const elenchi = {}
export function eserciziAttrezzo(id) {
  elenchi[id] ??= esercizi
    .filter((e) => usaAttrezzo(e, attrezzoPerId[id]))
    .sort((x, y) => (y.tipo === 'allenamento') - (x.tipo === 'allenamento'))
  return elenchi[id]
}

// Gruppi muscolari di un esercizio, senza ripetizioni; il primo è il principale.
const gruppiEsercizio = (e) => [...new Set(e.muscoli.map((m) => gruppoDi(perId[m]).id))]

// Gruppi allenabili con quell'elenco, da quello con più esercizi: [{ id, quanti }].
export function gruppiDi(elenco) {
  const conta = {}
  for (const e of elenco) for (const g of gruppiEsercizio(e)) conta[g] = (conta[g] ?? 0) + 1
  return Object.entries(conta).map(([id, quanti]) => ({ id, quanti })).sort((x, y) => y.quanti - x.quanti)
}

// Elenco da mostrare: con un gruppo scelto, prima gli esercizi in cui è il
// principale; poi, per chi inizia, i più semplici.
export function filtraPerGruppo(elenco, gruppo, livello) {
  if (!gruppo) return ordinaPerLivello(elenco, livello)
  const del = elenco.filter((e) => gruppiEsercizio(e).includes(gruppo))
  const principale = (e) => gruppiEsercizio(e)[0] === gruppo
  return [...ordinaPerLivello(del.filter(principale), livello), ...ordinaPerLivello(del.filter((e) => !principale(e)), livello)]
}
