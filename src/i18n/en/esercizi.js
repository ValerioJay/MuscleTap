// English text for the hand-written exercises: id | name | equipment | instructions.
// Imported exercises carry their English text from free-exercise-db.
const testo = `
circonduzioni-braccia | Arm circles | none | Stand with arms straight out to the sides. Draw small circles that grow bigger, forwards and then backwards.
pushdown-leggero | Light cable pushdown | high cable | Like a regular pushdown but with a very light load, smooth and controlled to warm up the elbow.
slanci-braccia-dietro | Overhead arm swings | none | Bring your arms overhead bending the elbows, hands towards the shoulder blades, then extend forwards. Smooth rhythm, no sharp bounces.
stretch-tricipite-sopra-testa | Overhead triceps stretch | none | Raise one arm overhead and bend the elbow so the hand drops behind your neck. With the other hand gently push the elbow down and hold.
french-press | Barbell lying triceps extension | EZ bar, bench | Lie on a bench, arms straight over the chest. Bend only the elbows bringing the bar to the forehead, then extend.
push-down-cavo | Cable pushdown | high cable | Stand facing the cable, elbows fixed at your sides. Push the bar down until the arms are straight, then come up under control.
curl-leggero | Light dumbbell curl | light dumbbells | Slow curl with a very light load, to bring blood to the muscle and warm up the elbow.
aperture-braccia-dinamiche | Arm openers with rotation | none | Arms straight in front, open them back at shoulder height turning the thumbs down, then return. Rhythmic movement.
stretch-bicipite-muro | Wall biceps stretch | wall | Place your palm on the wall at shoulder height, arm straight and thumb down. Slowly turn your torso away and hold.
curl-bilanciere | Barbell curl | barbell | Stand with an underhand, shoulder-width grip. Bend the elbows bringing the bar to the chest without swinging, then lower under control.
curl-manubri-alternato | Alternating dumbbell curl | dumbbells | Stand with a dumbbell in each hand. Lift one arm at a time turning the palm up, elbow fixed at your side.
cyclette-leggera | Exercise bike or brisk walk | exercise bike (or none) | Pedal or walk at a moderate pace until your legs feel warm and your breathing is a little faster.
squat-corpo-libero | Bodyweight squat | none | Feet shoulder-width apart, bend hips and knees with a straight back, then stand up. Easy pace.
calciata-dietro | Butt kicks | none | Walking or on the spot, alternately bring each heel towards your glutes with a smooth rhythm.
affondi-camminati | Walking lunges | none | Take a long step forward and lower until the back knee nears the floor, then step through with the other leg.
stretch-quadricipite-in-piedi | Standing quad stretch | none (optional support) | Standing, grab your ankle and pull the heel towards your glutes, knees together and hips forward. Hold.
squat-bilanciere | Barbell squat | barbell, rack | Bar on your shoulders, feet shoulder-width apart. Bend hips and knees with a neutral back, then stand up pushing through the heels.
leg-extension | Leg extension | leg extension machine | Sit at the machine, pad over the ankles. Straighten the knees all the way, then lower slowly.
push-up-muro | Wall push-ups | wall | Hands on the wall at shoulder height, body straight. Bend the elbows bringing the chest to the wall and push away. Easy pace.
abbracci-dinamici | Open and hug | none | Arms open at shoulder height, take them back until the chest stretches, then close them crossing in front as in a hug.
stretch-pettorale-porta | Doorway chest stretch | door frame | Forearm on the door frame, elbow at shoulder height. Take a small step forward until the chest stretches and hold.
panca-piana | Barbell bench press | barbell, bench | Lie down, shoulder blades pinched and feet on the floor. Lower the bar to mid-chest, then press until the arms are straight.
croci-manubri | Dumbbell flyes | dumbbells, bench | Lie down, dumbbells over the chest and elbows slightly bent. Open the arms in an arc to chest height, then close.
rotazioni-bastone | Stick pass-throughs | stick or band | Hold the stick with a wide grip, arms straight. Take it from the front, over your head, behind your back and return without bending the elbows.
stretch-deltoide-incrociato | Cross-body shoulder stretch | none | Bring one straight arm across your chest and pull it in with the other hand above the elbow. Shoulders down, hold.
lento-avanti-manubri | Seated dumbbell press | dumbbells, bench with back | Seated with back supported, dumbbells at shoulder height. Press up until the arms are straight, then lower under control.
alzate-laterali | Lateral raises | dumbbells | Stand, dumbbells at your sides and elbows slightly bent. Raise the arms out to shoulder height, then lower slowly.
circonduzioni-polsi | Wrist circles | none | Fingers interlaced or fists closed, rotate the wrists one way and the other for 20-30 seconds.
apri-chiudi-mani | Open and close with wrist flexion | none | Arms straight in front, make a fist bending the wrist down, then open the hand bending the wrist up. Smooth rhythm.
stretch-flessori-polso | Wrist flexor stretch | none | Arm straight in front, palm out and fingers up. With the other hand gently pull the fingers back and hold. Then repeat with fingers down.
curl-polso | Barbell wrist curl | barbell or dumbbells, bench | Seated, forearms on your thighs and wrists past the knees, palms up. Flex only the wrists lifting the weight, then lower.
curl-martello | Hammer curl | dumbbells | Stand, dumbbells at your sides with palms facing each other. Bend the elbows keeping the neutral grip, then lower under control.
marcia-ginocchia-alte | High-knee march | none | On the spot, alternately raise the knees to hip height with a tall torso and braced core. 30-60 seconds.
gatto-mucca | Cat-cow | mat | On all fours. Arch your back looking up, then round it bringing the chin to the chest. Follow your breath.
cobra | Cobra | mat | Face down, hands under the shoulders. Straighten the arms lifting the chest, hips on the floor and shoulders down. Hold while breathing.
crunch-cavo | Kneeling cable crunch | high cable with rope | Kneel facing the cable, rope beside your head. Curl the torso bringing the elbows towards the thighs, then rise slowly.
crunch-declinata-disco | Weighted decline crunch | decline bench, plate | Feet locked, plate on the chest. Raise the torso curling the back, then lower under control without resting fully.
torsioni-busto | Torso twists | none | Stand with feet wide and hips still. Turn the torso right and left letting the arms swing.
inclinazioni-laterali | Overhead side bends | none | Stand with one arm overhead. Lean to the opposite side and return to centre, alternating sides rhythmically.
stretch-laterale | Standing side stretch | none | Feet together, arms overhead with hands joined. Lean to one side until the flank stretches and hold.
woodchopper-cavo | Cable woodchopper | cable | Side-on to a high cable, grip with both hands. Pull diagonally towards the opposite knee rotating the torso, then return under control.
piegamenti-laterali-manubrio | Dumbbell side bend | dumbbell | Stand with a dumbbell in one hand. Lean towards the weight and come back up using the opposite side. Then switch.
jumping-jack | Jumping jacks | none | Jump opening legs and arms, then close. Moderate pace for 30-60 seconds.
slanci-laterali | Side leg swings | support | Holding a support, swing one straight leg side to side in front of you, slowly increasing the range.
farfalla | Butterfly stretch | mat | Seated, soles together and heels close. With a straight back let the knees drop towards the floor and hold.
adductor-machine | Adductor machine | adductor machine | Sit at the machine, pads inside the knees. Close the legs, then open slowly.
squat-sumo | Dumbbell sumo squat | dumbbell or kettlebell | Feet very wide and toes out, weight between the legs. Lower with a straight torso and knees over the toes, then stand up.
camminata-talloni | Heel walk | none | Walk on your heels with toes raised for 20-30 steps.
punta-tallone | Toe-heel rocks | none | Standing, slowly rock from toes to heels lifting heels and toes in turn.
stretch-tibiale | Kneeling shin stretch | mat | Kneel with the tops of your feet on the floor. Sit back slowly on your heels until the front of the shin stretches and hold.
tibialis-raise-manubrio | Dumbbell tibialis raise | dumbbell, bench | Sit on the edge of a bench, dumbbell held between the feet. Lift the toes towards you, then lower slowly.
tibialis-raise-cavo | Cable dorsiflexion | low cable with ankle strap | Sit facing the cable, strap over the top of the foot. Pull the toes towards you, then release under control.
circonduzioni-spalle | Shoulder rolls | none | Arms by your sides, draw circles with the shoulders forwards and then backwards, 10-15 each way.
scrollate-dinamiche | Shrug and release | none | Lift the shoulders to the ears, let them drop and slowly turn the head side to side. Repeat calmly.
stretch-trapezio | Side neck stretch | none | Seated or standing, bring your ear towards the shoulder. With the hand on that side gently guide the head, opposite shoulder down. Hold.
scrollate-manubri | Dumbbell shrugs | dumbbells | Stand, dumbbells at your sides. Lift the shoulders to the ears without bending the elbows, pause and lower.
tirate-al-mento | Upright row | EZ bar or cable | Stand with a wide grip. Pull the weight up along your body to the chest with the elbows rising to the sides, then lower.
lat-machine-leggera | Light lat pulldown | lat pulldown machine | Like the normal lat pulldown but with a very light load, 15-20 smooth reps.
rotazioni-toraciche | Quadruped thoracic rotations | mat | On all fours, one hand behind your head. Bring the elbow towards the arm on the floor, then open it to the ceiling rotating the torso.
posizione-bambino | Child's pose with arms forward | mat | Kneel, sit on your heels and reach the arms forward on the floor, chest towards the ground. Push the hands away and hold.
lat-machine | Lat pulldown | lat pulldown machine | Seated, wide grip. Pull the bar to your chest bringing the elbows down and back, then go up under control.
rematore-bilanciere | Barbell row | barbell | Torso bent forward with a neutral back. Pull the bar to your belly button, then straighten the arms.
good-morning-bastone | Stick good morning | stick (or none) | Stick on the shoulders, knees slightly bent. Hinge forward at the hips with a straight back, then stand up.
ginocchia-al-petto | Knees to chest | mat | Lying on your back, hug your knees to your chest. Keep the back down and hold while breathing.
hyperextension | 45° back extension | 45° bench, plate | Hips on the pad, plate on the chest. Lower by hinging at the hips and rise until torso and legs line up, without arching.
stacco-rumeno | Romanian deadlift | barbell or dumbbells | Stand with knees slightly bent. Push the hips back lowering the weight along the legs with a neutral back, then stand up.
ponte-glutei | Glute bridge | mat | Lying on your back, knees bent. Lift the hips squeezing the glutes, hold a second and lower. 12-15 reps.
slanci-avanti-dietro | Front-to-back leg swings | support | Holding a support, swing one leg forwards and backwards with growing range, torso still.
stretch-piriforme | Figure-four stretch | mat | Lying on your back, cross one ankle over the opposite knee. Pull the lower thigh towards you until the glute stretches.
hip-thrust | Barbell hip thrust | barbell, bench | Upper back on the bench, bar on the hips. Drive the hips up until torso and thighs line up, then lower.
passo-soldatino | Toy soldiers | none | Walking, kick one straight leg forward trying to touch it with the opposite hand. Alternate legs.
stretch-femorali-seduto | Seated hamstring stretch | mat | Sit with one leg straight and the other bent. Lean forward from the hips with a straight back towards the foot and hold.
leg-curl | Leg curl | leg curl machine | Lying or seated at the machine, pad above the heels. Bend the knees bringing the heels to the glutes, then extend slowly.
salti-funicella | Jump rope | rope (or none) | Light hops on the balls of your feet, 1-2 minutes at an easy pace.
camminata-punte | Tiptoe walk | none | Walk on your toes rising as high as you can, then lower to the heel at each step.
stretch-polpaccio-muro | Wall calf stretch | wall | Hands on the wall, one leg back straight with the heel down. Push the hips forward until the calf stretches and hold.
calf-raise-piedi | Standing calf raise | machine or dumbbells, step | Toes on a step and heels free. Rise on your toes as high as you can, then lower below the step.
calf-raise-seduto | Seated calf raise | seated calf machine or dumbbells | Seated, weight on the knees and toes on a block. Lift the heels, then lower slowly.
rotazioni-collo | Slow neck rotations | none | Seated or standing, slowly turn your head right and left, then make half circles in front from shoulder to shoulder. Never jerk backwards.
si-no-collo | Slow yes and no | none | Move your head as if to say yes (up and down) and then no (right and left), with growing range and without forcing.
stretch-collo-avanti | Chin to chest | none | Seated with a straight back, bring the chin to the chest and rest the hands on the back of the head without pulling. Hold while breathing.
flessione-collo-disco | Plate neck flexion | bench, light plate, towel | Lie on your back with the head off the bench, plate wrapped in a towel on the forehead. Bring the chin to the chest and return slowly. Light loads.
estensione-collo-disco | Plate neck extension | bench, light plate, towel | Lie face down with the head off the bench, plate on the back of the head held with the hands. Lift the head looking ahead and lower slowly.
stretch-psoas | Kneeling hip flexor stretch | mat | One knee on the floor, the other foot forward. Squeeze the glute of the back leg and move the hips forward until the groin stretches.
ginocchia-al-petto-sbarra | Hanging knee raise | bar or dip station (optional weight) | Hanging from the bar, bring the knees to the chest without swinging, then lower slowly.
sollevamento-coscia-cavo | Cable hip flexion | low cable with ankle strap | Back to the cable, strap on the foot. Bring the knee up in front of you, then return under control.
estensioni-sopra-testa | Overhead dumbbell extension | dumbbell | Seated, dumbbell held with both hands overhead. Bend the elbows lowering it behind the head, then extend.
dip-parallele | Parallel bar dips | dip bars (optional weight) | Arms straight on the bars. Lower by bending the elbows with the torso slightly forward, then press until straight.
panca-presa-stretta | Close-grip bench press | barbell, bench | Like the bench press but with hands shoulder-width apart and elbows close to the body.
curl-panca-inclinata | Incline bench curl | dumbbells, incline bench | Sit on a 45° bench, arms hanging behind the torso. Bend the elbows without bringing them forward.
curl-panca-scott | Preacher curl | EZ bar, preacher bench | Arms on the sloped pad. Curl all the way up and lower slowly without snapping straight.
curl-inverso | Reverse curl | EZ bar | Stand with palms down. Bend the elbows keeping the wrists straight, then lower.
pressa-piedi-stretti | Narrow low-foot leg press | leg press | Feet close and low on the platform. Lower until the knees reach 90°, then press without locking them.
squat-talloni-rialzati | Heels-elevated squat | dumbbells or barbell, block | Heels on a low block, torso upright. Lower letting the knees travel past the toes, then stand up.
panca-inclinata-manubri | Incline dumbbell press | dumbbells, incline bench | Bench at 30°. Dumbbells beside the upper chest, press up bringing them together, then lower under control.
croci-cavo-alto | High cable crossover | two high cables | Between the cables, torso slightly forward. Bring the hands down in front of the hips in an arc, then open back.
alzate-frontali | Front raises | dumbbells or plate | Stand and lift the weight in front of you to eye level with almost straight arms, then lower slowly.
alzate-laterali-cavo | Cable lateral raise | low cable | Side-on to the cable, grip with the far hand. Raise the arm out to shoulder height, then return.
alzate-posteriori | Bent-over rear delt raise | dumbbells | Torso bent forward almost parallel to the floor. Open the arms to shoulder height, then lower.
face-pull | Cable face pull | high cable with rope | Pull the rope towards your face spreading the hands beside the head with elbows high, then return under control.
farmer-walk | Farmer's walk | heavy dumbbells or kettlebells | One weight in each hand, shoulders down and torso upright. Walk 20-40 metres with short steps.
curl-polso-inverso | Reverse wrist curl | dumbbell or barbell, bench | Forearms on the thighs, palms down and wrists past the knees. Lift the back of the hand, then lower.
stretch-estensori-polso | Wrist extensor stretch | none | Arm straight in front, palm down. With the other hand bend the wrist down and hold.
dead-bug | Dead bug | mat | Lying on your back, arms to the ceiling and knees at 90°. Extend opposite arm and leg keeping the back down, then alternate.
plank-zavorrato | Weighted plank | mat, plate | On your forearms, body straight from head to heels, plate on the back. Brace abs and glutes and hold 20-40 s per set.
pallof-press | Pallof press | cable or band | Side-on to the cable, handle at the chest. Press the arms forward without rotating, hold 2 s and return.
stacco-terra | Deadlift | barbell | Bar over the feet, neutral back and chest up. Push the floor away and lift the bar along the legs to standing, then set it down.
suitcase-carry | Suitcase carry | dumbbell or kettlebell | One weight in one hand only. Walk 20-30 metres staying upright without leaning towards the weight, then switch hands.
good-morning-bilanciere | Barbell good morning | barbell | Bar on the shoulders, soft knees. Hinge forward at the hips with a neutral back, then stand up.
y-raise | Incline Y raise | light dumbbells, incline bench | Face down on an incline bench, arms hanging. Raise the arms forward into a Y with thumbs up, then lower.
rematore-cavo-seduto | Seated cable row | low pulley | Seated, torso upright. Pull the handle to your belly button squeezing the shoulder blades, then straighten the arms.
pullover-cavo | Cable pullover | high cable with bar | Standing, arms straight forward and up. Bring the bar to the thighs in an arc, elbows almost straight, then rise.
affondi-bulgari | Bulgarian split squat | dumbbells, bench | Back foot on the bench. Lower on the front leg until the thigh is parallel to the floor, then rise.
abductor-machine | Abductor machine | abductor machine | Seated, pads outside the knees. Open the legs, pause and close slowly.
camminata-elastico | Banded side steps | mini band | Band above the knees, legs half bent. Take 10-15 side steps each way without letting the knees cave in.
stretch-soleo | Bent-knee calf stretch | wall | Like the wall stretch but bend the back knee, heel down. You feel it lower down.
adduzione-cavo | Cable hip adduction | low cable with ankle strap | Side-on to the cable, strap on the near leg. Bring the leg across in front of the other, then return slowly.
copenhagen-plank | Copenhagen side plank | bench (optional plate) | On your side, top foot on the bench. Lift the hips and hold the body straight 15-30 s per side.
tibialis-raise-muro | Wall tibialis raise with backpack | wall, backpack or weighted vest | Back against the wall, heels 30 cm forward. Lift the toes as high as you can and lower slowly.
calf-raise-pressa | Leg press calf raise | leg press | Balls of the feet on the low edge of the platform, legs straight. Push with the toes and return stretching the calf.
collo-fascia | Plate lateral neck flexion | bench, light plate, towel | Lie on your side with the head off the bench, plate on the temple. Bring the ear to the shoulder and return. Light loads.
leg-raise-panca | Weighted bench leg raise | bench, ankle weights | Lying on your back with hands behind the head holding the bench. Raise the straight legs to vertical, then lower without arching.
dip-scapolari | Scapular dips | dip bars | Support yourself on the bars with straight arms. Without bending the elbows, let the shoulders rise to the ears and then push them down, away from the ears.
stretch-piccolo-pettorale | Corner pec minor stretch | wall | Forearm against the door frame with the elbow higher than the shoulder. Step forward and turn the torso away until you feel a stretch under the collarbone.
conchiglia-elastico | Banded clamshell | band | Lying on your side, knees bent and band above the knees. Keeping the feet together, open the top knee like a clamshell and close slowly.
rotazione-esterna-anca-seduto | Seated cable hip external rotation | low cable | Sit on a high bench, ankle strap to the cable from the inside. Rotate the shin inwards so the thigh rotates out, then return slowly.
stretch-piriforme-figura-4 | Seated figure four | chair | Seated, rest the ankle on the opposite knee. With a straight back lean forward until the glute stretches.
eversione-elastico | Banded foot eversion | band | Seated with the band around the forefoot, anchored on the inner side. Turn the sole of the foot outwards and return slowly.
camminata-bordi-esterni | Foot edge walk | none | Walk 20-30 steps on the inner edge of the feet only, then another 20-30 on the outer edge.
equilibrio-una-gamba | Single-leg balance | none | Stand on one foot with a soft knee for 30-45 seconds. To make it harder close your eyes or stand on a cushion.
stretch-peronei | Peroneal stretch | none | Seated, cross one leg over and with your hand turn the sole of the foot inwards and down. Hold.
`
export const eserciziEn = Object.fromEntries(
  testo
    .trim()
    .split('\n')
    .map((r) => r.split(' | '))
    .map(([id, nome, attrezzatura, istruzioni]) => [id, { nome, attrezzatura, istruzioni }]),
)
