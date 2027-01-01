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

const CONGIUNZIONI = new Set(['con', 'su', 'ai', 'agli', 'alle', 'allo', 'l', 'the', 'with', 'on', 'of'])
const paroleEsercizio = (testo) => parole(testo).filter((p) => !CONGIUNZIONI.has(p))

// Radice della parola: "trazione/trazioni", "stacco/stacchi" e "squat/squats" coincidono.
const radice = (p) => (p.length < 5 ? p : p.replace(/(h?[aeiou]|s)$/, ''))

// Prepara una voce cercabile: nomi (in più lingue) e parole di contorno
// (muscoli, attrezzi), che restringono ma da sole non bastano.
export function voceEsercizio(esercizio, nomi, contorno = []) {
  return {
    esercizio,
    nomi: nomi.map((n) => ({ testo: normalizza(n), parole: paroleEsercizio(n) })),
    contorno: contorno.flatMap(paroleEsercizio),
  }
}

// Esercizi che corrispondono alla query, dal più pertinente. A parità di
// punteggio resta l'ordine delle voci.
export function cercaEsercizi(query, voci) {
  const q = normalizza(query)
  const cercate = paroleEsercizio(query)
  if (q.length < 2 || cercate.length === 0) return []
  const radici = cercate.map(radice)
  const trova = (elenco, r) => elenco.some((p) => p.startsWith(r))

  const risultati = []
  for (const { esercizio, nomi, contorno } of voci) {
    let migliore = 0
    for (const [i, n] of nomi.entries()) {
      let punteggio = 0
      if (n.testo === q) punteggio = 100
      else if (n.testo.startsWith(q)) punteggio = 80
      else if (` ${n.testo}`.includes(` ${q}`)) punteggio = 70
      else if (cercate.every((p) => trova(n.parole, p))) punteggio = 60
      else if (radici.every((r) => trova(n.parole, r))) punteggio = 50
      else if (radici.some((r) => trova(n.parole, r)) && radici.every((r) => trova(n.parole, r) || trova(contorno, r))) punteggio = 30
      if (punteggio > 0 && i === 0) punteggio += 5 // preferisci la lingua scelta
      migliore = Math.max(migliore, punteggio)
    }
    if (migliore > 0) risultati.push({ esercizio, punteggio: migliore })
  }
  return risultati.sort((a, b) => b.punteggio - a.punteggio).map((r) => r.esercizio)
}
