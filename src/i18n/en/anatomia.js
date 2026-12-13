// English anatomy cards: id | origin | insertion | action.
// Source: OpenStax, Anatomy and Physiology 2e, ch. 11 (CC BY 4.0), summarised.
const testo = `
tricipite | Long head: infraglenoid tubercle of the scapula. Lateral and medial heads: back of the humerus. | Olecranon of the ulna (the point of the elbow). | Extends the elbow; the long head also helps take the arm back.
bicipite | Long head: above the glenoid of the scapula. Short head: coracoid process of the scapula. | Radial tuberosity. | Bends the elbow and turns the forearm palm up (supination); helps flex the shoulder.
quadricipite | Rectus femoris: anterior inferior iliac spine. Vasti: upper femur. | Patella and, through the patellar tendon, the tibial tuberosity. | Extends the knee; rectus femoris also flexes the hip.
pettorale | Clavicle (inner half), sternum and rib cartilages. | Intertubercular groove of the humerus (lateral lip). | Brings the arm forward and inward (adduction and flexion) and rotates it inward.
deltoide | Clavicle (outer third), acromion and spine of the scapula. | Deltoid tuberosity of the humerus. | Lifts the arm to the side (abduction); the front part brings it forward, the back part backward.
avambraccio | Flexors: medial epicondyle of the humerus. Extensors: lateral epicondyle of the humerus. | Carpal bones, metacarpals and phalanges. | Flex and extend wrist and fingers, close the grip.
addominali | Pubis (crest and symphysis). | Xiphoid process of the sternum and cartilages of ribs 5-7. | Bends the torso forward and compresses the abdomen; stabilises the pelvis.
obliqui | External: ribs 5-12. Internal: iliac crest and lumbar fascia. | Linea alba, iliac crest and lower ribs. | Rotate and bend the torso sideways; compress the abdomen.
adduttori | Pubis and ramus of the ischium. | Linea aspera of the femur (gracilis: upper tibia). | Bring the thigh towards the midline (adduction) and help flex the hip.
tibiale | Lateral condyle and lateral surface of the tibia. | First cuneiform and base of the first metatarsal. | Lifts the toes (dorsiflexion) and turns the sole inward.
trapezio | Occipital bone, nuchal ligament and spinous processes C7-T12. | Clavicle (outer third), acromion and spine of the scapula. | Lifts, retracts and lowers the shoulder blades; rotates them upward.
dorsale | Spinous processes T7-L5, lumbar fascia, iliac crest and lower ribs. | Floor of the intertubercular groove of the humerus. | Brings the arm down and back (extension and adduction) and rotates it inward.
lombari | Sacrum, iliac crest and lumbar spinous processes. | Ribs, vertebral processes and occipital bone. | Extend and straighten the spine, bend it sideways; stabilise the back.
glutei | Ilium (back surface), sacrum and coccyx. | Gluteal tuberosity of the femur and iliotibial band. | Extend the hip and rotate it outward; medius and minimus lift the leg to the side.
femorali | Ischial tuberosity (biceps femoris also from the linea aspera). | Head of the fibula and upper tibia. | Bend the knee and extend the hip.
polpacci | Gastrocnemius: femoral condyles. Soleus: upper tibia and fibula. | Calcaneus, through the Achilles tendon. | Point the foot down (plantar flexion), as when rising onto your toes.
collo | Sternum, clavicle, cervical and upper thoracic vertebrae. | Mastoid process, occipital bone and cervical vertebrae. | Flex, extend and rotate the head; keep it balanced.
flessori-anca | Lumbar vertebrae (psoas) and iliac fossa (iliacus). | Lesser trochanter of the femur. | Bring the thigh forward (hip flexion) and bend the torso onto the thigh.
tricipite-capo-lungo | Infraglenoid tubercle of the scapula. | Olecranon of the ulna. | Extends the elbow and takes the arm back; works most with the arm overhead.
tricipite-capo-laterale | Back of the humerus, above the radial groove. | Olecranon of the ulna. | Extends the elbow, especially against heavy loads.
bicipite-capo-lungo | Supraglenoid tubercle of the scapula. | Radial tuberosity. | Bends the elbow and supinates the forearm; stabilises the shoulder.
bicipite-capo-breve | Coracoid process of the scapula. | Radial tuberosity. | Bends the elbow and supinates the forearm; helps bring the arm inward.
brachiale | Lower half of the front of the humerus. | Coronoid process and tuberosity of the ulna. | Bends the elbow in any hand position: the strongest flexor.
retto-femorale | Anterior inferior iliac spine and above the acetabulum. | Patella and tibial tuberosity. | Extends the knee and flexes the hip.
vasto-laterale | Greater trochanter and linea aspera of the femur. | Patella and tibial tuberosity. | Extends the knee.
vasto-mediale | Linea aspera of the femur (medial lip). | Patella and tibial tuberosity. | Extends the knee and keeps the kneecap on track.
pettorale-alto | Inner half of the clavicle. | Intertubercular groove of the humerus. | Brings the arm forward and up (shoulder flexion).
pettorale-basso | Sternum and rib cartilages. | Intertubercular groove of the humerus. | Brings the arm down and inward.
deltoide-anteriore | Outer third of the clavicle. | Deltoid tuberosity of the humerus. | Brings the arm forward and rotates it inward.
deltoide-laterale | Acromion. | Deltoid tuberosity of the humerus. | Lifts the arm to the side (abduction).
deltoide-posteriore | Spine of the scapula. | Deltoid tuberosity of the humerus. | Takes the arm back and rotates it outward.
flessori-avambraccio | Medial epicondyle of the humerus. | Carpals, metacarpals and phalanges (palm side). | Flex wrist and fingers, close the grip.
estensori-avambraccio | Lateral epicondyle of the humerus. | Metacarpals and phalanges (back of the hand). | Extend wrist and fingers.
trasverso | Lower six ribs, lumbar fascia and iliac crest. | Linea alba and pubis. | Tightens the abdomen like a belt and stabilises the spine.
erettori-spinali | Sacrum, iliac crest and lumbar spinous processes. | Ribs, vertebrae and occipital bone. | Extend the spine and keep it upright.
quadrato-lombi | Iliac crest (back part). | 12th rib and transverse processes of the lumbar vertebrae. | Bends the torso sideways and stabilises the pelvis.
trapezio-superiore | Occipital bone and nuchal ligament. | Outer third of the clavicle. | Lifts the shoulders (shrug) and tilts the head.
trapezio-medio-inferiore | Spinous processes T1-T12. | Acromion and spine of the scapula. | Squeezes the shoulder blades together and down.
romboidi | Spinous processes C7-T5. | Inner border of the scapula. | Pull the shoulder blades towards the spine and lift them.
grande-rotondo | Inferior angle of the scapula. | Intertubercular groove of the humerus (medial lip). | Takes the arm back and down, rotates it inward.
grande-gluteo | Ilium (back surface), sacrum and coccyx. | Gluteal tuberosity of the femur and iliotibial band. | Extends the hip and rotates it outward: the engine of climbing, sprinting and deadlifts.
medio-gluteo | Outer surface of the ilium. | Greater trochanter of the femur. | Lifts the thigh to the side and keeps the pelvis level when standing on one leg.
bicipite-femorale | Long head: ischial tuberosity. Short head: linea aspera of the femur. | Head of the fibula. | Bends the knee and extends the hip; rotates the leg outward.
semitendinoso | Ischial tuberosity. | Inner surface of the tibia (pes anserinus). | Bends the knee and extends the hip; rotates the leg inward.
gastrocnemio | Medial and lateral condyles of the femur. | Calcaneus, through the Achilles tendon. | Points the foot down and helps bend the knee.
soleo | Head of the fibula and back of the tibia. | Calcaneus, through the Achilles tendon. | Points the foot down, especially with the knee bent.
tricipite-capo-mediale | Back of the humerus, below the radial groove. | Olecranon of the ulna. | Extends the elbow; always active, even with light loads.
coracobrachiale | Coracoid process of the scapula. | Middle of the inner surface of the humerus. | Brings the arm forward and inward.
brachioradiale | Ridge above the lateral epicondyle of the humerus. | Styloid process of the radius (near the wrist). | Bends the elbow, especially with the thumb up (hammer grip).
vasto-intermedio | Front and side of the femur. | Patella and tibial tuberosity. | Extends the knee.
piccolo-pettorale | Ribs 3-5. | Coracoid process of the scapula. | Pulls the shoulder blade forward and down; helps deep breathing.
dentato-anteriore | Outer surface of the first 8-9 ribs. | Inner border of the scapula (rib side). | Holds the shoulder blade against the ribs and pulls it forward, as in a punch.
sovraspinato | Supraspinous fossa of the scapula. | Greater tubercle of the humerus (top). | Starts lifting the arm sideways and keeps the humeral head in the socket.
sottospinato | Infraspinous fossa of the scapula. | Greater tubercle of the humerus (middle). | Rotates the arm outward and stabilises the shoulder.
piccolo-rotondo | Outer border of the scapula. | Greater tubercle of the humerus (bottom). | Rotates the arm outward and stabilises the shoulder.
sottoscapolare | Subscapular fossa (rib side of the scapula). | Lesser tubercle of the humerus. | Rotates the arm inward and stabilises the shoulder.
retto-addominale | Pubic crest and symphysis. | Xiphoid process and cartilages of ribs 5-7. | Bends the torso forward (as in a crunch).
obliquo-esterno | Outer surface of ribs 5-12. | Linea alba, pubis and iliac crest. | Rotates the torso to the opposite side and bends it sideways.
obliquo-interno | Lumbar fascia, iliac crest and inguinal ligament. | Last 3-4 ribs and linea alba. | Rotates the torso to the same side and bends it sideways.
ileopsoas | Psoas: bodies and processes of the lumbar vertebrae. Iliacus: iliac fossa. | Lesser trochanter of the femur. | Flexes the hip powerfully: brings the knee to the chest.
sartorio | Anterior superior iliac spine. | Inner surface of the tibia (pes anserinus). | Flexes hip and knee and rotates the thigh outward (as when sitting cross-legged).
tensore-fascia-lata | Anterior superior iliac spine and iliac crest. | Iliotibial band, down to the tibia. | Flexes and abducts the hip; tightens the fascia of the thigh.
adduttore-lungo | Pubis, near the symphysis. | Linea aspera of the femur (middle third). | Brings the thigh in and helps flex it.
grande-adduttore | Ramus of the ischium and ischial tuberosity. | Linea aspera and adductor tubercle of the femur. | Brings the thigh in; the back part extends the hip.
gracile | Pubis (inferior ramus). | Inner surface of the tibia (pes anserinus). | Brings the thigh in and bends the knee.
piccolo-gluteo | Outer surface of the ilium, under the gluteus medius. | Greater trochanter of the femur. | Lifts the thigh to the side and rotates it inward; stabilises the pelvis.
piriforme | Front of the sacrum. | Greater trochanter of the femur. | Rotates the thigh outward and abducts it when the hip is flexed.
semimembranoso | Ischial tuberosity. | Medial condyle of the tibia. | Bends the knee and extends the hip; rotates the leg inward.
peronei | Head and outer surface of the fibula. | First metatarsal and cuneiform (longus), fifth metatarsal (brevis). | Turn the sole outward (eversion) and protect the ankle from sprains.
sternocleidomastoideo | Manubrium of the sternum and inner third of the clavicle. | Mastoid process (behind the ear). | Together they flex the head; one side alone turns it to the opposite side.
splenio | Nuchal ligament and spinous processes C7-T4. | Mastoid process and occipital bone. | Extends the head and turns it to the same side.
elevatore-scapola | Transverse processes of C1-C4. | Superior angle of the scapula. | Lifts the shoulder blade and tilts the neck sideways.
`
export const anatomiaEn = Object.fromEntries(
  testo
    .trim()
    .split('\n')
    .map((r) => r.split(' | '))
    .map(([id, origine, inserzione, azione]) => [id, { origine, inserzione, azione }]),
)
