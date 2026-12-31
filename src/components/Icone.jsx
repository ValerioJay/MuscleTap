// Icone semplici disegnate in SVG (niente librerie esterne).
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const IconaCorpo = () => (
  <svg {...base}><circle cx="12" cy="4.5" r="2.5" /><path d="M6 9h12M12 9v6m0 0-3 6m3-6 3 6M8 9l-1 6m9-6 1 6" /></svg>
)
export const IconaCerca = () => (
  <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)
export const IconaStella = ({ piena }) => (
  <svg {...base} fill={piena ? 'currentColor' : 'none'}><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
)
export const IconaIndietro = () => (
  <svg {...base}><path d="m15 5-7 7 7 7" /></svg>
)
export const IconaFreccia = () => (
  <svg {...base}><path d="m9 5 7 7-7 7" /></svg>
)
export const IconaImpostazioni = () => (
  <svg {...base}><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
)
export const IconaSpunta = () => (
  <svg {...base}><path d="m5 12 5 5 9-10" /></svg>
)
export const IconaTutti = () => (
  <svg {...base}><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>
)
export const IconaCorpoLibero = () => (
  <svg {...base}><circle cx="12" cy="4.5" r="2" /><path d="M4 8.5 12 10l8-1.5M12 10v4.5m0 0L8 21m4-6.5L16 21" /></svg>
)
export const IconaManubri = () => (
  <svg {...base}><path d="M8 12h8" /><rect x="3" y="8" width="5" height="8" rx="1.5" /><rect x="16" y="8" width="5" height="8" rx="1.5" /></svg>
)
export const IconaBilanciere = () => (
  <svg {...base}><path d="M2 12h20" /><rect x="5" y="6" width="3" height="12" rx="1" /><rect x="16" y="6" width="3" height="12" rx="1" /></svg>
)
export const IconaMacchine = () => (
  <svg {...base}><path d="M5 21V3h14v18M5 7h14" /><path d="M12 7v6" /><rect x="9" y="13" width="6" height="5" rx="1" /></svg>
)
export const IconaCasa = () => (
  <svg {...base}><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" /></svg>
)
export const IconaOrologio = () => (
  <svg {...base}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>
)
export const IconaChiudi = () => (
  <svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const IconaVideo = () => (
  <svg {...base}><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor" /></svg>
)
