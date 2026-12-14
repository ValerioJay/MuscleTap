// Dati della sezione Anatomia: ossa e come si muove ogni muscolo.
// Coordinate e disegni sono originali (src/anatomia/scheletro.js).
// Origine, inserzione e azione: riassunti da OpenStax A&P 2e (CC BY 4.0), vedi src/data/anatomia.js.

const o = (it, en, itD, enD, vista) => ({ it, en, itD, enD, vista })

export const ossa = {
  cranio: o('Cranio', 'Skull', 'La scatola ossea che protegge il cervello. Dietro, l’osso occipitale fa da attacco a trapezio e muscoli del collo.', 'The bony case that protects the brain. At the back, the occipital bone anchors the trapezius and neck muscles.', 'lato'),
  mandibola: o('Mandibola', 'Mandible', 'L’unico osso mobile del cranio: apre e chiude la bocca.', 'The only movable bone of the skull: it opens and closes the mouth.', 'lato'),
  cervicali: o('Vertebre cervicali', 'Cervical vertebrae', 'Le 7 vertebre del collo (C1–C7): le più piccole e le più mobili della colonna.', 'The 7 neck vertebrae (C1–C7): the smallest and most mobile of the spine.', 'lato'),
  colonna: o('Colonna (toraciche e lombari)', 'Spine (thoracic and lumbar)', '12 vertebre toraciche, che reggono le coste, e 5 lombari, le più grosse, che portano il peso del busto.', '12 thoracic vertebrae, which carry the ribs, and 5 lumbar ones, the largest, which bear the weight of the trunk.', 'retro'),
  sterno: o('Sterno', 'Sternum', 'Osso piatto al centro del petto: qui le coste si uniscono tramite le cartilagini.', 'Flat bone in the middle of the chest, where the ribs join through cartilage.', 'fronte'),
  coste: o('Coste', 'Ribs', '12 paia di ossa curve che formano la gabbia toracica e proteggono cuore e polmoni.', '12 pairs of curved bones that form the rib cage and protect the heart and lungs.', 'fronte'),
  clavicola: o('Clavicola', 'Clavicle', 'Osso a forma di S tra sterno e spalla: tiene il braccio distante dal tronco.', 'S-shaped bone between sternum and shoulder: it keeps the arm away from the trunk.', 'fronte'),
  scapola: o('Scapola', 'Scapula', 'Osso piatto e triangolare sulla schiena. La sua cavità (glenoide) accoglie la testa dell’omero.', 'Flat triangular bone on the back. Its socket (glenoid) holds the head of the humerus.', 'retro'),
  omero: o('Omero', 'Humerus', 'L’osso del braccio, dalla spalla al gomito.', 'The bone of the upper arm, from shoulder to elbow.', 'fronte'),
  radio: o('Radio', 'Radius', 'Osso dell’avambraccio dal lato del pollice: ruota attorno all’ulna per girare il palmo.', 'Forearm bone on the thumb side: it turns around the ulna to rotate the palm.', 'fronte'),
  ulna: o('Ulna', 'Ulna', 'Osso dell’avambraccio dal lato del mignolo. La sua punta (olecrano) è la punta del gomito.', 'Forearm bone on the little-finger side. Its tip (olecranon) is the point of the elbow.', 'lato'),
  mano: o('Ossa della mano', 'Hand bones', '8 ossa del carpo (il polso), 5 metacarpi e 14 falangi.', '8 carpal bones (the wrist), 5 metacarpals and 14 phalanges.', 'fronte'),
  bacino: o('Bacino (osso dell’anca)', 'Pelvis (hip bone)', 'Ileo, ischio e pube fusi insieme. La cavità (acetabolo) accoglie la testa del femore.', 'Ilium, ischium and pubis fused together. Its socket (acetabulum) holds the head of the femur.', 'fronte'),
  sacro: o('Sacro', 'Sacrum', '5 vertebre fuse alla base della colonna, incastrate tra le due ossa dell’anca.', '5 fused vertebrae at the base of the spine, wedged between the two hip bones.', 'retro'),
  femore: o('Femore', 'Femur', 'L’osso più lungo e robusto del corpo, dall’anca al ginocchio.', 'The longest and strongest bone of the body, from hip to knee.', 'fronte'),
  rotula: o('Rotula', 'Patella', 'Piccolo osso davanti al ginocchio, dentro il tendine del quadricipite: ne aumenta la leva.', 'Small bone in front of the knee, inside the quadriceps tendon: it improves its leverage.', 'fronte'),
  tibia: o('Tibia', 'Tibia', 'L’osso grande della gamba, porta il peso. Davanti si sente sotto la pelle: è lo stinco.', 'The large leg bone that bears the weight. Its front edge is the shin.', 'fronte'),
  perone: o('Perone', 'Fibula', 'Osso sottile all’esterno della gamba: forma la caviglia esterna (malleolo).', 'Thin bone on the outside of the leg: it forms the outer ankle (malleolus).', 'fronte'),
  calcagno: o('Calcagno', 'Calcaneus', 'L’osso del tallone, il più grande del piede: qui arriva il tendine d’Achille.', 'The heel bone, the largest in the foot: the Achilles tendon attaches here.', 'lato'),
  piede: o('Ossa del piede', 'Foot bones', '7 ossa del tarso, 5 metatarsi e 14 falangi formano l’arco del piede.', '7 tarsal bones, 5 metatarsals and 14 phalanges form the arch of the foot.', 'lato'),
}

// Movimento di ogni gruppo muscolare.
// fuso: muscolo a fuso [origine, passaggio, inserzione] (punti = [segmento, x, y]).
// ventaglio: muscolo piatto: origini, inserzioni e due punti di controllo dei bordi.
// moto: segmento che si muove, angolo di partenza (da) e di arrivo (a) = contrazione.
const P = (seg, x, y) => [seg, x, y]

export const movimenti = {
  bicipite: {
    vista: 'lato', mov: ['Piega il gomito', 'Bends the elbow'],
    fuso: [P('spalla', 103, 108), P('omero', 108, 146), P('avambraccio', 103, 194)], w: 11,
    moto: { seg: 'avambraccio', da: -4, a: -128, punta: [104, 236] },
    origine: ['scapola'], inserzione: ['radio'],
  },
  tricipite: {
    vista: 'lato', mov: ['Distende il gomito', 'Straightens the elbow'],
    fuso: [P('spalla', 95, 114), P('omero', 91, 152), P('avambraccio', 95, 184)], w: 12,
    moto: { seg: 'avambraccio', da: -125, a: -2, punta: [104, 236] },
    origine: ['scapola', 'omero'], inserzione: ['ulna'],
  },
  avambraccio: {
    vista: 'lato', mov: ['Piega il polso e chiude la mano', 'Bends the wrist and closes the hand'],
    posa: { avambraccio: -90 },
    fuso: [P('omero', 101, 176), P('avambraccio', 107, 204), P('mano', 104, 250)], w: 9,
    moto: { seg: 'mano', da: 25, a: -60, punta: [105, 274] },
    origine: ['omero'], inserzione: ['mano'],
  },
  pettorale: {
    vista: 'lato', mov: ['Porta il braccio in avanti e verso il centro', 'Brings the arm forward and across'],
    ventaglio: {
      origini: [P('spalla', 113, 106), P('tronco', 118, 122), P('tronco', 120, 142), P('tronco', 117, 160)],
      inserzioni: [P('omero', 104, 124), P('omero', 104, 130)],
      cA: P('tronco', 108, 110), cB: P('tronco', 108, 150),
    },
    moto: { seg: 'omero', da: 25, a: -80, punta: [100, 180] },
    origine: ['clavicola', 'sterno', 'coste'], inserzione: ['omero'],
  },
  deltoide: {
    vista: 'fronte', mov: ['Solleva il braccio di lato', 'Raises the arm to the side'],
    ventaglio: {
      origini: [P('spalla', 68, 106), P('spalla', 74, 100), P('spalla', 84, 103)],
      inserzioni: [P('omero', 69, 150)],
      cA: P('omero', 60, 122), cB: P('omero', 80, 124),
    },
    moto: { seg: 'omero', da: 2, a: 88, punta: [69, 180] },
    origine: ['clavicola', 'scapola'], inserzione: ['omero'],
  },
  trapezio: {
    vista: 'retro', mov: ['Solleva e avvicina le scapole', 'Lifts and draws the shoulder blades together'],
    ventaglio: {
      origini: [P('testa', 95, 70), P('tronco', 99, 92), P('tronco', 100, 118), P('tronco', 100, 156)],
      inserzioni: [P('spalla', 73, 103), P('spalla', 84, 111), P('spalla', 93, 124)],
      cA: P('tronco', 83, 88), cB: P('tronco', 95, 142),
    },
    moto: { seg: 'spalla', da: -2, a: 13, punta: [74, 104], r: 18 },
    origine: ['cranio', 'cervicali', 'colonna'], inserzione: ['clavicola', 'scapola'],
  },
  dorsale: {
    vista: 'retro', mov: ['Tira il braccio in basso e indietro', 'Pulls the arm down and back'],
    ventaglio: {
      origini: [P('tronco', 100, 146), P('tronco', 100, 176), P('tronco', 100, 200), P('bacino', 80, 196)],
      inserzioni: [P('omero', 75, 130)],
      cA: P('tronco', 88, 134), cB: P('tronco', 68, 178),
    },
    moto: { seg: 'omero', da: 155, a: 14, punta: [69, 180] },
    origine: ['colonna', 'bacino', 'coste'], inserzione: ['omero'],
  },
  addominali: {
    vista: 'lato', mov: ['Piega il busto in avanti', 'Curls the trunk forward'],
    fuso: [P('bacino', 113, 226), P('tronco', 122, 190), P('tronco', 120, 150)], w: 10,
    moto: { seg: 'tronco', da: -6, a: 30, punta: [110, 120], r: 52 },
    origine: ['bacino'], inserzione: ['sterno', 'coste'],
  },
  obliqui: {
    vista: 'fronte', mov: ['Piega il busto di lato e lo ruota', 'Bends the trunk sideways and twists it'],
    fuso: [P('tronco', 72, 156), P('tronco', 78, 184), P('bacino', 94, 210)], w: 16,
    moto: { seg: 'tronco', da: 4, a: -20, punta: [100, 110], r: 56, unLato: true },
    origine: ['coste'], inserzione: ['bacino'],
  },
  lombari: {
    vista: 'lato', mov: ['Raddrizza la schiena', 'Straightens the back'],
    fuso: [P('bacino', 87, 214), P('tronco', 80, 166), P('tronco', 87, 112)], w: 9,
    moto: { seg: 'tronco', da: 50, a: -6, punta: [100, 110], r: 52 },
    origine: ['sacro', 'bacino', 'colonna'], inserzione: ['coste', 'colonna', 'cranio'],
  },
  glutei: {
    vista: 'lato', mov: ['Spinge la coscia indietro', 'Pushes the thigh back'],
    ventaglio: {
      origini: [P('bacino', 87, 192), P('bacino', 81, 206), P('bacino', 86, 228)],
      inserzioni: [P('femore', 95, 252)],
      cA: P('bacino', 100, 204), cB: P('femore', 78, 250),
    },
    moto: { seg: 'femore', da: -75, a: 18, punta: [103, 306] },
    origine: ['bacino', 'sacro'], inserzione: ['femore'],
  },
  femorali: {
    vista: 'lato', mov: ['Piega il ginocchio', 'Bends the knee'],
    fuso: [P('bacino', 92, 230), P('femore', 92, 274), P('tibia', 97, 324)], w: 11,
    moto: { seg: 'tibia', da: 2, a: 110, punta: [101, 394] },
    origine: ['bacino', 'femore'], inserzione: ['perone', 'tibia'],
  },
  quadricipite: {
    vista: 'lato', mov: ['Distende il ginocchio', 'Straightens the knee'],
    posa: { femore: -82 },
    fuso: [P('bacino', 113, 206), P('femore', 114, 262), P('tibia', 108, 322)], w: 14,
    moto: { seg: 'tibia', da: 95, a: 0, punta: [101, 394] },
    origine: ['bacino', 'femore'], inserzione: ['rotula', 'tibia'],
  },
  'flessori-anca': {
    vista: 'lato', mov: ['Porta la coscia in avanti', 'Lifts the thigh forward'],
    fuso: [P('tronco', 96, 184), P('bacino', 108, 220), P('femore', 100, 240)], w: 9,
    moto: { seg: 'femore', da: 12, a: -85, punta: [103, 306] },
    origine: ['colonna', 'bacino'], inserzione: ['femore'],
  },
  adduttori: {
    vista: 'fronte', mov: ['Avvicina la coscia al centro', 'Brings the thigh toward the midline'],
    fuso: [P('bacino', 95, 230), P('femore', 91, 262), P('femore', 86, 298)], w: 13,
    moto: { seg: 'femore', da: 34, a: -2, punta: [85, 306] },
    origine: ['bacino'], inserzione: ['femore', 'tibia'],
  },
  polpacci: {
    vista: 'lato', mov: ['Spinge sulle punte', 'Points the foot, rising on the toes'],
    fuso: [P('femore', 97, 300), P('tibia', 91, 338), P('piede', 89, 402)], w: 13,
    moto: { seg: 'piede', da: -12, a: 34, punta: [134, 414], r: 24 },
    origine: ['femore', 'tibia', 'perone'], inserzione: ['calcagno'],
  },
  tibiale: {
    vista: 'lato', mov: ['Alza la punta del piede', 'Lifts the front of the foot'],
    fuso: [P('tibia', 108, 326), P('tibia', 109, 362), P('piede', 111, 404)], w: 7,
    moto: { seg: 'piede', da: 22, a: -24, punta: [134, 414], r: 24 },
    origine: ['tibia'], inserzione: ['piede'],
  },
  collo: {
    vista: 'lato', mov: ['Piega e ruota la testa', 'Bends and turns the head'],
    fuso: [P('tronco', 116, 108), P('tronco', 106, 92), P('testa', 97, 63)], w: 8,
    moto: { seg: 'testa', da: -18, a: 30, punta: [128, 40], r: 36 },
    origine: ['sterno', 'clavicola', 'cervicali'], inserzione: ['cranio', 'cervicali'],
  },
}

// Per ogni osso: quali muscoli vi si attaccano (origine o inserzione).
export function muscoliDellOsso(idOsso) {
  return Object.entries(movimenti)
    .filter(([, m]) => m.origine.includes(idOsso) || m.inserzione.includes(idOsso))
    .map(([id, m]) => ({ id, origine: m.origine.includes(idOsso), inserzione: m.inserzione.includes(idOsso) }))
}
