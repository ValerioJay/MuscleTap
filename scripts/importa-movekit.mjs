// Importa gli esercizi MoveKit (dati CC BY 4.0, © MoveKit https://movekit.com)
// che non abbiamo già. SOLO testi e classificazioni: video e immagini MoveKit
// hanno un'altra licenza e non vanno mai scaricati nel repository.
// Uso:
//   git clone https://github.com/hasaneyldrm/exercises-dataset /tmp/movekit
//   git -C /tmp/movekit checkout c461d622fa3788ce51f6ace7cfb3131d110ecdc7
//   node scripts/importa-movekit.mjs /tmp/movekit
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { muscoliDi } from './movekit/muscoli.mjs'

const leggi = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
const righe = (f) => leggi(f).split('\n').map((r) => r.trim()).filter((r) => r && !r.startsWith('#'))
const json = (f) => JSON.parse(readFileSync(join(process.argv[2], 'data', f), 'utf8'))

const LIVELLI = { beginner: 'principiante', intermediate: 'intermedio', advanced: 'esperto' }
// [italiano, inglese]; l'ordine conta: il primo attrezzo decide il filtro
const ATTREZZI = {
  'Cable Machine': ['cavo', 'cable'],
  Machine: ['macchina', 'machine'],
  Barbell: ['bilanciere', 'barbell'],
  Landmine: ['landmine', 'landmine'],
  'Pull-up Bar': ['sbarra', 'pull-up bar'],
  'Dip Bars': ['parallele', 'dip bars'],
  'Wrist Roller': ['rullo per avambracci', 'wrist roller'],
  Dumbbell: ['manubri', 'dumbbell'],
  Kettlebell: ['kettlebell', 'kettlebell'],
  'Weight Plate': ['disco', 'weight plate'],
  Band: ['elastico', 'band'],
  'Suspension Straps': ['cinghie da sospensione', 'suspension straps'],
  'Medicine Ball': ['palla medica', 'medicine ball'],
  'Stability Ball': ['fitball', 'stability ball'],
  Slider: ['dischi scorrevoli', 'sliders'],
  'Foam Roller': ['rullo', 'foam roller'],
  'Battle Ropes': ['battle rope', 'battle ropes'],
  Bicycle: ['bicicletta', 'bicycle'],
  Sled: ['slitta', 'sled'],
  Backpack: ['zaino', 'backpack'],
  Dowel: ['bastone', 'dowel'],
  Pole: ['bastoncini o palo', 'poles'],
  Bodyweight: ['corpo libero', 'body only'],
  Bench: ['panca', 'bench'],
  Box: ['rialzo', 'box'],
  Chair: ['sedia', 'chair'],
  Wall: ['muro', 'wall'],
  Towel: ['asciugamano', 'towel'],
  'Squat Rack': ['rack', 'squat rack'],
}
const ORDINE = Object.keys(ATTREZZI)

const RISCALDAMENTO = new Set(`a-skips arc-trainer assault-bike box-step-over boxer-shuffle cardio-step-out-jacks
elliptical heel-digs high-knees-running hiking incline-treadmill-walk indoor-cycling-spin rowing-machine-steady-state
shadow-boxing ski-erg stair-climber step-touch treadmill-run versaclimber dumbbell-halo hip-hinge-drill
band-shoulder-dislocates seated-shoulder-rolls-scapular-retraction seated-pelvic-tilt-anterior-posterior
seated-chin-tuck-neck-retraction`.split(/\s+/))
const STATICO = new Set(`abdominals-stretch-variation-two abdominals-stretch-variation-three abdominals-stretch-variation-four
adductor-groin-stretch clasped-hands-shoulder-extension spiderman-stretch standing-wall-shoulder-opening-stretch
supine-t-chest-opener suspension-chest-stretch suspension-half-kneeling-hip-flexor-stretch suspension-hamstring-stretch
wall-horizontal-adduction-shoulder-stretch thoracic-extension-over-foam-roller`.split(/\s+/))
const DINAMICO = new Set(`90-90-hip-switches banded-ankle-dorsiflexion-mobilization bodyweight-squat-to-stand
elbow-flexion-extension-range-of-motion frog-rock-backs half-kneeling-hip-flexor-rock hip-circles
knee-flexion-extension-range-of-motion neck-head-turns open-book-rotation pilates-mermaid prayer-position-wrist-mobility
prone-press-up-spinal-extension prying-goblet-squat quadruped-wrist-extension-mobility romanian-deadlift-hamstring-sweeps
seated-hip-rotation-range-test seated-thoracic-extension-chest-opener seated-thoracic-rotation-test
supine-hip-flexion-range-of-motion thread-the-needle walking-knee-hugs walking-lunge-with-twist wall-angel-test`.split(/\s+/))
const tipoDi = (slug) =>
  RISCALDAMENTO.has(slug) ? 'riscaldamento' : STATICO.has(slug) ? 'stretching-statico' : DINAMICO.has(slug) ? 'stretching-dinamico' : 'allenamento'

// Nomi troppo tecnici o da test: { slug: [italiano, inglese] }
const NOMI = {
  'wall-angel-test': ['Angelo alla parete', 'Wall Angel'],
  'seated-thoracic-rotation-test': ['Rotazioni del busto da seduto', 'Seated Thoracic Rotation'],
  'seated-hip-rotation-range-test': ['Rotazioni delle anche da seduti', 'Seated Hip Rotation'],
  'supine-hip-flexion-range-of-motion': ['Flessione dell’anca da supino', 'Supine Hip Flexion'],
  'elbow-flexion-extension-range-of-motion': ['Flessione ed estensione del gomito', 'Elbow Flexion and Extension'],
  'knee-flexion-extension-range-of-motion': ['Flessione ed estensione del ginocchio da seduti', 'Seated Knee Flexion and Extension'],
  'overhead-medicine-ball-throw-test': ['Lancio della palla medica sopra la testa', 'Overhead Medicine Ball Throw'],
  'push-up-position-hand-taps': ['Tocchi delle mani in posizione di piegamento', 'Push-Up Position Hand Taps'],
  'single-leg-pogo-hops': ['Saltelli pogo su una gamba', 'Single-Leg Pogo Hops'],
}

const doppioni = righe('./movekit/doppioni.txt').map((r) => r.split('=').map((s) => s.trim()))
const saltati = new Set([...doppioni.map(([s]) => s), ...righe('./movekit/esclusi.txt')])
const origine = json('exercises.json')
const it = json('i18n/it.json').exercises
const slugs = new Set(origine.map((x) => x.slug))
for (const s of [...saltati, ...RISCALDAMENTO, ...STATICO, ...DINAMICO, ...Object.keys(NOMI)]) {
  if (!slugs.has(s)) throw new Error(`Slug MoveKit inesistente: ${s}`)
}

function attrezzi(x, lingua) {
  if (/smith-machine/.test(x.slug)) x = { ...x, equipment: x.equipment.filter((a) => a !== 'Machine') }
  const elenco = [...x.equipment].sort((a, b) => ORDINE.indexOf(a) - ORDINE.indexOf(b))
  const nomi = elenco
    .filter((a) => a !== 'Bodyweight' || elenco.every((b) => ['Bodyweight', 'Bench', 'Box', 'Chair', 'Wall', 'Towel'].includes(b)))
    .map((a) => {
      if (!ATTREZZI[a]) throw new Error(`Attrezzo sconosciuto: ${a}`)
      return ATTREZZI[a][lingua]
    })
  if (/smith-machine/.test(x.slug)) nomi.unshift(['multipower', 'Smith machine'][lingua])
  return nomi.join(', ')
}

const nuovi = origine.filter((x) => !saltati.has(x.slug))
const esercizi = nuovi.map((x) => ({
  id: `mk-${x.slug}`,
  nome: NOMI[x.slug]?.[0] ?? it[x.slug].name,
  tipo: tipoDi(x.slug),
  muscoli: muscoliDi(x),
  attrezzatura: attrezzi(x, 0),
  livello: LIVELLI[x.difficulty],
  istruzioni: it[x.slug].description,
  fonte: 'movekit',
  en: { nome: NOMI[x.slug]?.[1] ?? x.name, attrezzatura: attrezzi(x, 1), istruzioni: x.description },
}))
const passi = Object.fromEntries(nuovi.map((x) => [`mk-${x.slug}`, { it: it[x.slug].instructions, en: x.instructions }]))
// esercizio nostro -> slug MoveKit dello stesso movimento (per il video 3D)
const gemelli = {}
for (const [slug, id] of doppioni) gemelli[id] ??= slug

const TESTA = `// Generato da scripts/importa-movekit.mjs: non modificare a mano.
// Exercise data © MoveKit (https://movekit.com), CC BY 4.0. Modifiche: vedi CREDITI.md.
`
const scrivi = (f, corpo) => writeFileSync(new URL(`../src/data/${f}`, import.meta.url), TESTA + corpo)
const unaPerRiga = (x) => `[\n${x.map((e) => JSON.stringify(e)).join(',\n')}\n]`
scrivi('esercizi-movekit.js', `export default ${unaPerRiga(esercizi)}\n\nexport const gemelli = ${JSON.stringify(gemelli, null, 1)}\n`)
scrivi('passi-movekit.js', `export default {\n${Object.entries(passi).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`)
console.log(`${esercizi.length} importati, ${doppioni.length} doppioni, ${saltati.size - doppioni.length} esclusi, su ${origine.length}`)
