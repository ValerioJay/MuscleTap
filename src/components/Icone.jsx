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
export const IconaOsso = () => (
  <svg {...base}><path d="M8.5 6.5a2.5 2.5 0 1 0-3 3l9 9a2.5 2.5 0 1 0 3-3l-9-9z" /><path d="M8.5 6.5a2.5 2.5 0 1 1 3-1.5M15.5 17.5a2.5 2.5 0 1 1-3 1.5" /></svg>
)
