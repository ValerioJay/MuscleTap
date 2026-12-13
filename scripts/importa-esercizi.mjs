// Importa gli esercizi scelti da free-exercise-db (Unlicense, pubblico dominio)
// con nomi e istruzioni tradotti in italiano (scripts/fedb/traduzioni.txt).
// Le foto del dataset NON sono usate: non hanno una licenza chiara.
// Uso:
//   curl -sSLo /tmp/exercises.json https://raw.githubusercontent.com/yuhonas/free-exercise-db/f31a53d82a755f3ed48d5c160f883a2eecf23275/dist/exercises.json
//   node scripts/importa-esercizi.mjs /tmp/exercises.json
import { readFileSync, writeFileSync } from 'node:fs'

const MUSCOLI = {
  abdominals: 'addominali',
  hamstrings: 'femorali',
  adductors: 'adduttori',
  quadriceps: 'quadricipite',
  biceps: 'bicipite',
  shoulders: 'deltoide',
  chest: 'pettorale',
  'middle back': 'romboidi',
  calves: 'polpacci',
  glutes: 'glutei',
  triceps: 'tricipite',
  'lower back': 'lombari',
  traps: 'trapezio',
  lats: 'dorsale',
  forearms: 'avambraccio',
  neck: 'collo',
  abductors: 'medio-gluteo',
}
const ATTREZZI = {
  'body only': 'corpo libero',
  barbell: 'bilanciere',
  dumbbell: 'manubri',
  cable: 'cavo',
  machine: 'macchina',
  kettlebells: 'kettlebell',
  bands: 'elastico',
  'medicine ball': 'palla medica',
  'exercise ball': 'fitball',
  'e-z curl bar': 'bilanciere EZ',
  'foam roll': 'rullo',
  other: 'altro',
}
const LIVELLI = { beginner: 'principiante', intermediate: 'intermedio', expert: 'esperto' }
const TIPI = { R: 'riscaldamento', D: 'stretching-dinamico', S: 'stretching-statico', A: 'allenamento' }

const origine = Object.fromEntries(JSON.parse(readFileSync(process.argv[2], 'utf8')).map((x) => [x.id, x]))
const righe = readFileSync(new URL('./fedb/traduzioni.txt', import.meta.url), 'utf8')
  .split('\n')
  .filter((r) => r.trim() && !r.startsWith('#'))

const esercizi = righe.map((riga) => {
  const [id, nome, istruzioni, extra = '', tipo = ''] = riga.split('|').map((c) => c.trim())
  const x = origine[id]
  if (!x) throw new Error(`Esercizio non trovato: ${id}`)
  const muscoli = [...x.primaryMuscles, ...x.secondaryMuscles].map((m) => MUSCOLI[m]).filter(Boolean)
  for (const m of extra.split(',').map((s) => s.trim()).filter(Boolean)) muscoli.push(m)
  return {
    id: `fedb-${id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
    nome,
    tipo: TIPI[tipo] ?? (x.category === 'stretching' ? 'stretching-statico' : 'allenamento'),
    muscoli: [...new Set(muscoli)],
    attrezzatura: ATTREZZI[x.equipment] ?? 'corpo libero',
    livello: LIVELLI[x.level],
    istruzioni,
    fonte: 'fedb',
    // testo inglese originale (per la lingua English)
    en: {
      nome: x.name,
      attrezzatura: x.equipment ?? 'body only',
      istruzioni: x.instructions.filter((s) => !/^repeat\b/i.test(s.trim())).slice(0, 4).join(' '),
    },
  }
})
writeFileSync(new URL('../src/data/esercizi-importati.js', import.meta.url),
  `// Generato da scripts/importa-esercizi.mjs: non modificare a mano.\n// Fonte: free-exercise-db (Unlicense), testi tradotti in italiano.\nexport default ${JSON.stringify(esercizi, null, 1)}\n`,
)
console.log(`${esercizi.length} esercizi importati`)
