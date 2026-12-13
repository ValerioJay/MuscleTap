// English names, descriptions and search synonyms for the muscles.
// id | name | description | synonyms (comma separated)
const testo = `
tricipite | Triceps | At the back of the upper arm, it straightens the elbow. Works in every press (bench, push-ups, overhead). | triceps brachii, back of arm, back of upper arm
bicipite | Biceps | At the front of the upper arm: bends the elbow and turns the palm up. | biceps brachii, front of arm, guns
quadricipite | Quadriceps | Front of the thigh, straightens the knee. The engine of squats, lunges and climbing. | quads, thigh, front thigh
pettorale | Chest | Covers the chest and brings the arm forward and inward. Works in horizontal pressing. | pecs, pectorals, pectoralis major, chest muscles
deltoide | Shoulders | Rounds the shoulder and lifts the arm in every direction. | delts, deltoids, shoulder
avambraccio | Forearm | Between elbow and wrist: grip, wrist and fingers. | forearms, grip, wrist
addominali | Abs | Front of the belly: bend the torso forward and protect the spine. | abdominals, core, six pack, stomach, belly
obliqui | Obliques | On the sides of the waist: twist and bend the torso sideways. | sides, love handles, waist
adduttori | Adductors | Inner thigh: bring the legs together. | inner thigh, groin
tibiale | Shin | Front of the lower leg: lifts the toes and protects the ankle. | tibialis anterior, shins, front of shin
trapezio | Traps | Upper back and neck: lifts, squeezes and lowers the shoulder blades. | trapezius, traps, upper back
dorsale | Lats | The wide back muscle: pulls the arms down and back. | latissimus dorsi, lats, back, wings
lombari | Lower back | Muscles along the spine in the lower back: keep you upright. | lower back, low back, spinal erectors
glutei | Glutes | The buttocks: extend and stabilise the hip. | glutes, buttocks, butt, bum
femorali | Hamstrings | Back of the thigh: bend the knee and extend the hip. | hamstrings, back of thigh
polpacci | Calves | Back of the lower leg: lift you onto your toes. | calves, calf, triceps surae
collo | Neck | Hold and move the head in every direction. | neck
flessori-anca | Hip flexors | Front of the hip: lift the knee towards the chest. Tight from sitting a lot. | hip flexors, iliopsoas, front of hip
tricipite-capo-lungo | Triceps long head | The inner and largest head: starts on the shoulder blade, works hard with the arm overhead. | long head
tricipite-capo-laterale | Triceps lateral head | The outer head, the horseshoe you see from the side. | lateral head, outer triceps
bicipite-capo-lungo | Biceps long head | The outer head: gives the peak of the biceps. | long head, outer biceps, peak
bicipite-capo-breve | Biceps short head | The inner head: gives width to the biceps. | short head, inner biceps
brachiale | Brachialis | Under the biceps: the strongest elbow flexor, whatever the hand position. | brachialis
retto-femorale | Rectus femoris | The middle head of the quads: also bends the hip. | rectus femoris
vasto-laterale | Vastus lateralis | The outer head of the quadriceps, the biggest. | outer quad, vastus lateralis
vasto-mediale | Vastus medialis | The teardrop above the inner knee: keeps the kneecap on track. | teardrop, inner quad, vmo
pettorale-alto | Upper chest | The clavicular part of the chest: works more on the incline. | upper pecs, clavicular head
pettorale-basso | Lower chest | The sternal part of the chest: works more on flat and decline. | lower pecs, sternal head
deltoide-anteriore | Front delts | Front of the shoulder: lifts the arm forward. | front delt, anterior deltoid
deltoide-laterale | Side delts | Side of the shoulder: lifts the arm out to the side, gives width. | side delt, middle deltoid, lateral deltoid
deltoide-posteriore | Rear delts | Back of the shoulder: pulls the arm back. Important for posture. | rear delt, posterior deltoid
flessori-avambraccio | Forearm flexors | Inner forearm: close the hand and bend the wrist. | wrist flexors, grip
estensori-avambraccio | Forearm extensors | Outer forearm: open the hand and lift the wrist. | wrist extensors
trasverso | Transverse abdominis | The deepest ab muscle: a natural belt that braces the spine. | transversus abdominis, deep core, tva
erettori-spinali | Spinal erectors | Two columns along the spine: straighten and hold the back. | erector spinae, spinal erectors
quadrato-lombi | Quadratus lumborum | Deep in the lower back: bends the torso sideways and steadies the pelvis. | ql, quadratus lumborum
trapezio-superiore | Upper traps | Between neck and shoulder: shrugs the shoulders. | upper trapezius, shrugs
trapezio-medio-inferiore | Middle and lower traps | Between the shoulder blades: squeeze them together and down. | middle trapezius, lower trapezius
romboidi | Rhomboids | Between the shoulder blades, under the traps: pull them towards the spine. | rhomboids, between shoulder blades
grande-rotondo | Teres major | Under the armpit, helps the lats pull the arm down. | teres major
grande-gluteo | Gluteus maximus | The largest muscle in the body: extends the hip in climbing, sprinting and deadlifts. | glute max, gluteus maximus
medio-gluteo | Gluteus medius | Side of the hip: lifts the leg out to the side and keeps the pelvis level. | glute med, gluteus medius, side glute
bicipite-femorale | Biceps femoris | The outer hamstring. | biceps femoris, outer hamstring
semitendinoso | Semitendinosus | The inner hamstring, long and thin. | semitendinosus, inner hamstring
gastrocnemio | Gastrocnemius | The visible calf with two heads: works most with the knee straight. | gastrocnemius, gastroc
soleo | Soleus | Under the gastrocnemius: works most with the knee bent and powers long runs. | soleus, deep calf
tricipite-capo-mediale | Triceps medial head | The deepest head, near the elbow: works in every extension, even light. | medial head
coracobrachiale | Coracobrachialis | Small muscle high on the inner arm: brings the arm forward and towards the chest. | coracobrachialis
brachioradiale | Brachioradialis | The big muscle on top of the forearm, thumb side: bends the elbow in a hammer grip. | brachioradialis, hammer muscle
vasto-intermedio | Vastus intermedius | Under the rectus femoris in the middle of the thigh: straightens the knee. | vastus intermedius, deep quad
piccolo-pettorale | Pectoralis minor | Under the big chest muscle: pulls the shoulder blade forward. When tight, shoulders roll forward. | pec minor, pectoralis minor
dentato-anteriore | Serratus anterior | On the side of the ribs under the armpit: keeps the shoulder blade against the ribcage when pressing. | serratus, boxer muscle
sovraspinato | Supraspinatus | Rotator cuff muscle above the shoulder blade: starts lifting the arm sideways. | supraspinatus, rotator cuff
sottospinato | Infraspinatus | Rotator cuff, on the shoulder blade: turns the arm outward and protects the shoulder. | infraspinatus, rotator cuff, external rotators
piccolo-rotondo | Teres minor | Rotator cuff, on the edge of the shoulder blade: helps turn the arm outward. | teres minor, rotator cuff
sottoscapolare | Subscapularis | Rotator cuff, under the shoulder blade: turns the arm inward. | subscapularis, rotator cuff, internal rotators
retto-addominale | Rectus abdominis | The six pack: from the pubis to the sternum, bends the torso forward. | rectus abdominis, six pack, upper abs, lower abs
obliquo-esterno | External oblique | The outer layer of the waist: twists and bends the torso. | external oblique
obliquo-interno | Internal oblique | Under the external oblique: works with it in twists and side bends. | internal oblique
ileopsoas | Iliopsoas | The strongest hip flexor: from the lower spine to the thigh bone. Tightens with long sitting. | psoas, iliacus, iliopsoas
sartorio | Sartorius | The longest muscle in the body: crosses the thigh diagonally from hip to inner knee. | sartorius, tailor muscle
tensore-fascia-lata | Tensor fasciae latae | Small muscle on the side of the hip, linked to the IT band. | tfl, it band, iliotibial band
adduttore-lungo | Adductor longus | The most visible adductor, high on the inner thigh. | adductor longus, groin
grande-adduttore | Adductor magnus | The largest adductor: brings the thigh in and helps you rise from a squat. | adductor magnus
gracile | Gracilis | Thin and long on the inner thigh: brings the leg in and bends the knee. | gracilis
piccolo-gluteo | Gluteus minimus | The deepest glute, under the medius: steadies the hip when walking. | glute min, gluteus minimus
piriforme | Piriformis | Deep glute muscle: turns the thigh outward. When tight it can irritate the sciatic nerve. | piriformis, sciatica, hip rotators
semimembranoso | Semimembranosus | The innermost and deepest hamstring, under the semitendinosus. | semimembranosus
peronei | Peroneals | Outer side of the lower leg: turn the sole outward and protect against ankle sprains. | peroneals, fibularis, peroneus longus, ankle
sternocleidomastoideo | Sternocleidomastoid | The muscle you see on the side of the neck when you turn your head. | scm, sternocleidomastoid
splenio | Splenius | Back of the neck, under the traps: extends and turns the head. | splenius capitis, back of neck
elevatore-scapola | Levator scapulae | From the neck to the top corner of the shoulder blade: often tight in people who sit at a computer. | levator scapulae, stiff neck
`
export const muscoliEn = Object.fromEntries(
  testo
    .trim()
    .split('\n')
    .map((r) => r.split(' | '))
    .map(([id, nome, descrizione, sinonimi]) => [id, { nome, descrizione, sinonimi: sinonimi.split(',').map((s) => s.trim()) }]),
)
