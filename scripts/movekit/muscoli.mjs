// Assegna un esercizio MoveKit (16 muscoli) ai nostri 72.
// Per ogni muscolo MoveKit: gruppo nostro + sotto-muscoli scelti dal nome (slug).
// La prima regola che corrisponde vince; l'ultima (senza regex) è il caso generale.
const REGOLE = {
  Chest: ['pettorale', [
    [/push-up-plus/, 'dentato-anteriore', 'pettorale-basso'],
    [/stretch|opener|shoulder-extension/, 'piccolo-pettorale', 'pettorale-basso'],
    [/decline-push-up|feet-elevated-push|depth-jump|pseudo-planche/, 'pettorale-alto', 'deltoide-anteriore'],
    [/incline-push-up|elevated-push-up/, 'pettorale-basso'],
    [/incline.*fly|low-to-high/, 'pettorale-alto', 'coracobrachiale'],
    [/incline|clock-press/, 'pettorale-alto', 'deltoide-anteriore'],
    [/fly/, 'pettorale-basso', 'coracobrachiale'],
    [null, 'pettorale-basso'],
  ]],
  Triceps: ['tricipite', [
    [/overhead|skull|single-arm-tricep-extension|kneeling-triceps|standing-triceps/, 'tricipite-capo-lungo', 'tricipite-capo-mediale'],
    [/reverse-grip|jm-press|tate/, 'tricipite-capo-mediale'],
    [/push-?down|kickback|cross-body|machine-tricep/, 'tricipite-capo-laterale'],
    [null, 'tricipite-capo-laterale', 'tricipite-capo-mediale'],
  ]],
  Biceps: ['bicipite', [
    [/hammer|towel-isometric/, 'brachiale', 'brachioradiale'],
    [/reverse/, 'brachioradiale', 'brachiale'],
    [/preacher|spider|concentration|wide-grip|overhead|goblet/, 'bicipite-capo-breve', 'brachiale'],
    [/incline|drag|bayesian|close-grip/, 'bicipite-capo-lungo'],
    [/range-of-motion/, 'brachiale'],
    [null, 'bicipite-capo-lungo', 'bicipite-capo-breve'],
  ]],
  Quadriceps: ['quadricipite', [
    [/hip-flexor|hip-flexion|knee-raises|spiderman/, 'ileopsoas', 'retto-femorale'],
    [/march|a-skips|high-knees|swim/, 'ileopsoas', 'retto-femorale'],
    [/extension|sissy|heel-digs/, 'retto-femorale', 'vasto-intermedio'],
    [/lunge|split|step|single-leg|pistol|shrimp|assisted-reverse/, 'vasto-mediale', 'vasto-laterale'],
    [/front-squat|front-racked|heel-elevated|goblet|zercher/, 'vasto-mediale', 'vasto-intermedio'],
    [null, 'vasto-laterale', 'vasto-mediale'],
  ]],
  Shoulders: ['deltoide', [
    [/external-rotation|scarecrow|w-hold|w-raises|w-fly/, 'sottospinato', 'piccolo-rotondo'],
    [/internal-rotation|halo/, 'sottoscapolare', 'sottospinato'],
    [/rear|reverse-(fly|pec)|face-pull|prone|horizontal-adduction|t-fly/, 'deltoide-posteriore'],
    [/lateral-raise|arm-hold/, 'deltoide-laterale', 'sovraspinato'],
    [/y-raise|i-raise|d2-flexion|y-t|split-fly/, 'sovraspinato', 'deltoide-posteriore'],
    [/upright|high-pull|clean|snatch|cuban/, 'deltoide-laterale'],
    [null, 'deltoide-anteriore', 'deltoide-laterale'],
  ]],
  Back: ['dorsale', [
    [/thoracic|thread|mermaid|angel|swimmers/, 'romboidi', 'erettori-spinali'],
    [/pullover|straight-arm|swim/, 'grande-rotondo'],
    [/pull-?up|chin-ups|pull-?down|muscle-up|hang|ski/, 'grande-rotondo', 'romboidi'],
    [/deadlift|rack-pull/, 'erettori-spinali'],
    [null, 'romboidi', 'grande-rotondo'],
  ]],
  Trapezius: ['trapezio', [
    [/shrug|high-pull|carry|clean|snatch|upright|rack-pull/, 'trapezio-superiore'],
    [null, 'trapezio-medio-inferiore'],
  ]],
  Core: ['addominali', [
    [/side-(plank|bend)|mermaid|star-side/, 'obliquo-esterno', 'obliquo-interno', 'quadrato-lombi'],
    [/suitcase/, 'quadrato-lombi', 'obliquo-esterno'],
    [/oblique|twist|chop|rotation|windmill|wiper|heel-touch|lateral|three|hip-circles/, 'obliquo-esterno', 'obliquo-interno'],
    [/leg-raise|knee-raise|knee-tuck|flutter|toes-to|l-sit|v-up|teaser|mountain|pike|atomic/, 'retto-addominale', 'ileopsoas'],
    [/plank|hollow|bug|bird|saw|rollout|stir|crawl|carry|hold|renegade|pelvic|handstand|get-up/, 'trasverso', 'retto-addominale'],
    [null, 'retto-addominale'],
  ]],
  Glutes: ['glutei', [
    [/abduction|fire-hydrant|pelvic-drop|clamshell|star-side/, 'medio-gluteo', 'piccolo-gluteo', 'tensore-fascia-lata'],
    [/hip-rotation|hip-switches|airplane|figure-four/, 'piriforme', 'medio-gluteo'],
    [/single-leg|curtsy|lateral|crossing|step-touch|frog/, 'grande-gluteo', 'medio-gluteo'],
    [null, 'grande-gluteo'],
  ]],
  Hamstrings: ['femorali', [
    [/curl|nordic|bridge/, 'bicipite-femorale', 'semitendinoso', 'semimembranoso'],
    [null, 'semitendinoso', 'semimembranoso', 'bicipite-femorale'],
  ]],
  Calves: ['polpacci', [
    [/ankle-circles/, 'gastrocnemio', 'peronei'],
    [/seated|bent-knee|squatted/, 'soleo'],
    [null, 'gastrocnemio', 'soleo'],
  ]],
  Forearms: ['avambraccio', [
    [/extensor|extension/, 'estensori-avambraccio'],
    [/pronation|roller|prayer/, 'flessori-avambraccio', 'estensori-avambraccio'],
    [/reverse|curl-?$/, 'brachioradiale', 'estensori-avambraccio'],
    [null, 'flessori-avambraccio'],
  ]],
  Adductors: ['adduttori', [
    [/slide|stretch|rock/, 'adduttore-lungo', 'gracile'],
    [null, 'grande-adduttore', 'adduttore-lungo'],
  ]],
  Neck: ['collo', [
    [/lateral/, 'elevatore-scapola', 'sternocleidomastoideo'],
    [null, 'sternocleidomastoideo', 'splenio'],
  ]],
  Tibialis: ['tibiale', [[null]]],
  'Lower Back': ['lombari', [[null, 'erettori-spinali']]],
}

// Casi in cui il nome inganna la regola generale.
const FISSI = {
  'banded-ankle-dorsiflexion-mobilization': ['polpacci', 'soleo', 'tibiale'],
  'quadruped-wrist-extension-mobility': ['avambraccio', 'flessori-avambraccio'],
  'cable-wrist-curl': ['avambraccio', 'flessori-avambraccio'],
  'loaded-wrist-flexor-eccentric': ['avambraccio', 'flessori-avambraccio'],
}

function regola(slug, muscolo) {
  if (!REGOLE[muscolo]) throw new Error(`Muscolo MoveKit sconosciuto: ${muscolo}`)
  const [gruppo, regole] = REGOLE[muscolo]
  const [, ...parti] = regole.find(([re]) => !re || re.test(slug))
  return [gruppo, parti]
}

// Prima i muscoli principali con le loro parti, poi i gruppi secondari.
export function muscoliDi(x) {
  if (FISSI[x.slug]) return FISSI[x.slug]
  const principali = x.primaryMuscles.map((m) => regola(x.slug, m))
  return [...new Set([
    ...principali.map(([g]) => g),
    ...principali.flatMap(([, parti]) => parti),
    ...x.secondaryMuscles.map((m) => REGOLE[m][0]),
  ])]
}
