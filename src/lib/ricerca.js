// Ricerca testuale dei muscoli tramite nome e sinonimi (niente AI).

// Minuscolo, senza accenti e punteggiatura, spazi compattati.
export function normalizza(testo) {
  return testo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Parole poco utili per la ricerca ("il", "del"...).
const PAROLE_VUOTE = new Set([
  'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'una', 'uno',
  'di', 'del', 'della', 'dello', 'dei', 'degli', 'delle',
  'a', 'al', 'alla', 'e', 'in', 'nel', 'nella', 'parte', 'muscolo', 'muscoli',
])

function parole(testo) {
  return normalizza(testo)
    .split(' ')
    .filter((p) => p && !PAROLE_VUOTE.has(p))
}

// Restituisce i muscoli che corrispondono alla query, ordinati per pertinenza.
// Ogni risultato: { muscolo, corrispondenza } dove corrispondenza è il
// sinonimo che ha fatto scattare il risultato (null se è il nome).
export function cercaMuscoli(query, muscoli) {
  const q = normalizza(query)
  if (!q) return muscoli.map((muscolo) => ({ muscolo, corrispondenza: null }))
  const paroleQuery = parole(query)

  const risultati = []
  for (const muscolo of muscoli) {
    let migliore = null
    for (const [i, testo] of [muscolo.nome, ...muscolo.sinonimi].entries()) {
      const t = normalizza(testo)
      let punteggio = 0
      if (t === q) punteggio = 100
      else if (t.startsWith(q)) punteggio = 80
      else if (t.includes(q)) punteggio = 60
      else if (paroleQuery.length > 0) {
        const paroleTesto = parole(testo)
        const tutte = paroleQuery.every((pq) =>
          paroleTesto.some((pt) => pt.startsWith(pq)),
        )
        if (tutte) punteggio = 40
      }
      if (i === 0 && punteggio > 0) punteggio += 5 // preferisci il nome
      if (punteggio > 0 && (!migliore || punteggio > migliore.punteggio)) {
        migliore = { punteggio, corrispondenza: i === 0 ? null : testo }
      }
    }
    if (migliore) risultati.push({ muscolo, ...migliore })
  }

  return risultati
    .sort((a, b) => b.punteggio - a.punteggio || a.muscolo.nome.localeCompare(b.muscolo.nome))
    .map(({ muscolo, corrispondenza }) => ({ muscolo, corrispondenza }))
}
