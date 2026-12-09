// Prescrizioni per obiettivo (valori indicativi da linee guida comuni, da rivedere).
// percentuale1RM: [min, max] in % del massimale; recuperoSec: [min, max] in secondi.
export const prescrizioni = {
  forza: {
    nome: 'Forza',
    serie: [3, 5],
    ripetizioni: [1, 6],
    percentuale1RM: [80, 90],
    recuperoSec: [120, 300],
  },
  resistenza: {
    nome: 'Resistenza',
    serie: [2, 3],
    ripetizioni: [12, 20],
    ripetizioniPiu: true, // "20+"
    percentuale1RM: [50, 65],
    recuperoSec: [30, 90],
  },
}
