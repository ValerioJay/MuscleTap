// Converte la mappa del corpo di Open-Muscle-Map (MIT, PerspicaciousGuy)
// in src/data/mappa-corpo.json, collegando ogni pannello a un muscolo del DB.
// Uso: node scripts/importa-sagoma.mjs <percorso>/muscle-map/male-map-data.json
// Fonte: https://github.com/PerspicaciousGuy/Open-Muscle-Map (commit df85e6c)
import { readFileSync, writeFileSync } from 'node:fs'

// muscleId (+ subregion) di Open-Muscle-Map -> id muscolo nel nostro DB
const MAPPA = {
  sternocleidomastoid: 'sternocleidomastoideo',
  'trapezius/upper': 'trapezio-superiore',
  'trapezius/upper_lateral': 'trapezio-superiore',
  'trapezius/middle_lower': 'trapezio-medio-inferiore',
  anterior_deltoid: 'deltoide-anteriore',
  lateral_deltoid: 'deltoide-laterale',
  posterior_deltoid: 'deltoide-posteriore',
  pectoralis_major: 'pettorale',
  biceps_brachii: 'bicipite',
  brachialis: 'brachiale',
  serratus_anterior: 'dentato-anteriore',
  rectus_abdominis: 'retto-addominale',
  external_oblique: 'obliquo-esterno',
  forearm_flexors: 'flessori-avambraccio',
  forearm_extensors: 'estensori-avambraccio',
  tensor_fasciae_latae: 'tensore-fascia-lata',
  iliopsoas: 'ileopsoas',
  sartorius: 'sartorio',
  hip_adductors: 'adduttori',
  rectus_femoris: 'retto-femorale',
  vastus_lateralis: 'vasto-laterale',
  vastus_medialis: 'vasto-mediale',
  tibialis_anterior: 'tibiale',
  fibularis_group: 'peronei',
  gastrocnemius: 'gastrocnemio',
  soleus: 'soleo',
  posterior_rotator_cuff: 'sottospinato',
  triceps_brachii: 'tricipite',
  latissimus_dorsi: 'dorsale',
  erector_spinae: 'erettori-spinali',
  gluteus_medius: 'medio-gluteo',
  gluteus_maximus: 'grande-gluteo',
  biceps_femoris: 'bicipite-femorale',
  medial_hamstrings: 'semitendinoso',
}

const arrotonda = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10))
const dati = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const vista = { front: 'fronte', rear: 'retro' }
const out = { viewBox: { fronte: dati.viewBoxes.front, retro: dati.viewBoxes.rear }, sagome: {}, pannelli: [] }

for (const s of dati.shapes) {
  const paths = s.paths.map((p) => [arrotonda(p.d), p.transform ?? ''])
  if (!s.region) {
    out.sagome[vista[s.view]] = { t: s.transform, paths }
    continue
  }
  const r = s.region
  const muscolo = MAPPA[`${r.muscleId}/${r.subregion}`] ?? MAPPA[r.muscleId] ?? null
  if (r.selectable && !muscolo) throw new Error(`Muscolo senza mappa: ${r.muscleId}`)
  out.pannelli.push({ id: r.regionKey, v: vista[s.view], m: r.selectable ? muscolo : null, t: s.transform, paths })
}
writeFileSync(new URL('../src/data/mappa-corpo.json', import.meta.url), JSON.stringify(out))
console.log(`${out.pannelli.length} pannelli`)
