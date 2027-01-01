// Traduzioni: interfaccia (testi) e contenuti (muscoli, esercizi, anatomia).
// L'italiano è nei dati originali; l'inglese è in src/i18n/en.
import { anatomia as anatomiaIt } from '../data/anatomia.js'
import { impostazioni } from '../lib/impostazioni.js'
import { anatomiaEn } from './en/anatomia.js'
import { eserciziEn } from './en/esercizi.js'
import { muscoliEn } from './en/muscoli.js'
import { testi } from './testi.js'

const en = () => impostazioni().lingua === 'en'

// Testo dell'interfaccia; {nome} viene sostituito con vars.nome.
export function t(chiave, vars = {}) {
  const s = testi[impostazioni().lingua]?.[chiave] ?? testi.it[chiave] ?? chiave
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')
}

export const nomeMuscolo = (m) => (en() && muscoliEn[m.id]?.nome) || m.nome
export const descrizioneMuscolo = (m) => (en() && muscoliEn[m.id]?.descrizione) || m.descrizione
// In inglese si cerca con i sinonimi inglesi e anche con quelli italiani.
export const sinonimiMuscolo = (m) => (en() ? [...(muscoliEn[m.id]?.sinonimi ?? []), m.nome, ...m.sinonimi] : m.sinonimi)
export const anatomiaDi = (id) => (en() ? anatomiaEn[id] : anatomiaIt[id])

const testoEsercizio = (e) => (en() ? e.en ?? eserciziEn[e.id] : null)
export const nomeEsercizio = (e) => testoEsercizio(e)?.nome || e.nome
// Nome nella lingua scelta, poi nell'altra: in palestra si dice anche "bench press".
export const nomiEsercizio = (e) => {
  const inglese = (e.en ?? eserciziEn[e.id])?.nome
  return (en() ? [inglese, e.nome] : [e.nome, inglese]).filter(Boolean)
}
export const istruzioniEsercizio = (e) => testoEsercizio(e)?.istruzioni || e.istruzioni
export const attrezzaturaEsercizio = (e) => testoEsercizio(e)?.attrezzatura || e.attrezzatura
export const nomeAttrezzo = (a) => (en() ? a.en.nome : a.nome)
export const sinonimiAttrezzo = (a) => (en() ? [...a.en.sinonimi, a.nome, ...a.sinonimi] : a.sinonimi)
export const livelloEsercizio = (e) => e.livello && t(`livello.${e.livello}`)

// Ordina per nome nella lingua corrente.
export const confrontaNomi = (a, b) => nomeMuscolo(a).localeCompare(nomeMuscolo(b))

// Lingua corrente, per i contenuti caricati a parte (passi MoveKit).
export const lingua = () => impostazioni().lingua
