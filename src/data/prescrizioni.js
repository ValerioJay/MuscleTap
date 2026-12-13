// Valori indicativi da linee guida comuni, da rivedere.

// Tipi di esercizio, nell'ordine in cui si fanno in una seduta.
export const tipi = [
  {
    id: 'riscaldamento',
    breve: 'Scalda',
    nome: 'Riscaldamento',
    descrizione: 'Attiva il muscolo prima di allenarlo.',
    dose: '5-10 min in totale, intensità leggera',
  },
  {
    id: 'stretching-dinamico',
    breve: 'Muovi',
    nome: 'Stretching dinamico',
    descrizione: 'Allungamento in movimento, adatto prima dell’allenamento.',
    dose: '1-2 serie da 10-15 ripetizioni per lato',
  },
  {
    id: 'allenamento',
    breve: 'Allena',
    nome: 'Allenamento',
    descrizione: 'Esercizi con carico per forza o resistenza.',
    dose: 'Scegli l’obiettivo: serie, ripetizioni e carico cambiano.',
  },
  {
    id: 'stretching-statico',
    breve: 'Allunga',
    nome: 'Stretching statico',
    descrizione: 'Allungamento mantenuto da fermo, adatto a fine allenamento.',
    dose: '2-3 tenute da 20-30 s per lato, senza molleggiare',
  },
]

// Obiettivi dell'allenamento.
// percentuale1RM: [min, max] in % del massimale; recuperoSec: [min, max] in secondi.
export const prescrizioni = {
  forza: {
    id: 'forza',
    nome: 'Forza',
    serie: [3, 5],
    ripetizioni: [1, 6],
    percentuale1RM: [80, 90],
    recuperoSec: [120, 300],
  },
  resistenza: {
    id: 'resistenza',
    nome: 'Resistenza',
    serie: [2, 3],
    ripetizioni: [12, 20],
    ripetizioniPiu: true, // "20+"
    percentuale1RM: [50, 65],
    recuperoSec: [30, 90],
  },
}

export function formattaRecupero([min, max]) {
  const f = (s) => (s >= 60 && s % 60 === 0 ? `${s / 60} min` : `${s} s`)
  return min >= 60 ? `${min / 60}-${f(max)}` : `${min}-${f(max)}`
}
