# Da fare

Idee approvate ma rimandate. Non iniziarle finché l'utente non lo chiede.

## Video 3D nostri per tutti gli esercizi

- **Obiettivo**: un video 3D originale dentro l'app per ogni esercizio, al posto del
  collegamento a MoveKit. Rimandato il 1/1/2027: per ora l'app resta com'è.
- **Già pronto**: la prova della panca piana con bilanciere, nella
  [PR 20](https://github.com/ValerioJay/MuscleTap/pull/20), **da non unire** senza l'ok dell'utente.
  Contiene il video, lo script (`scripts/video/`) e le istruzioni per rifarlo.
- **Come si fa**: corpo MakeHuman (CC0), render con Blender; circa 10 minuti di calcolo
  e 140 KB per un video di 3 secondi. Mai copiare i video MoveKit (vedi [video-3d.md](video-3d.md)).
- **Ordine proposto** (da confermare):
  1. i 10 esercizi più comuni (squat, stacco, trazioni, lento avanti, curl…);
  2. gli altri a gruppi di movimenti simili, riusando dove possibile posa e attrezzi.
- Ogni esercizio vuole la sua animazione e un controllo che il movimento sia corretto.
- Da valutare prima di farne tanti: il peso totale dei file nel repository.
