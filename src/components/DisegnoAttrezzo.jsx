// Disegni originali degli attrezzi, in SVG. I colori vengono dal tema (App.css, .disegno):
// n = parti scure, g = metallo, a = colore del tema; con la "l" davanti sono linee.
const DISEGNI = {
  'corpo-libero': (
    <>
      <path className="lg" d="M8 54h64" />
      <circle className="a" cx="40" cy="10" r="6" />
      <path className="ln" strokeWidth="6" d="M18 10l14 12h16l14-12M40 24v12M40 36l-11 16M40 36l11 16" />
      <path className="n" d="M32 20h16l-3 18H35z" />
    </>
  ),
  sbarra: (
    <>
      <path className="lg" d="M14 55V12M66 55V12M7 55h14M59 55h14" />
      <path className="ln" strokeWidth="5" d="M8 12h64" />
      <path className="la" strokeWidth="7" d="M25 12h9M46 12h9" />
    </>
  ),
  manubri: (
    <>
      <path className="lg" strokeWidth="5" d="M20 30h40" />
      <rect className="n" x="15" y="13" width="10" height="34" rx="3" /><rect className="n" x="55" y="13" width="10" height="34" rx="3" />
      <rect className="a" x="7" y="18" width="8" height="24" rx="3" /><rect className="a" x="65" y="18" width="8" height="24" rx="3" />
    </>
  ),
  bilanciere: (
    <>
      <path className="lg" strokeWidth="4" d="M3 30h74" />
      <rect className="n" x="19" y="7" width="7" height="46" rx="3" /><rect className="n" x="54" y="7" width="7" height="46" rx="3" />
      <rect className="a" x="11" y="14" width="7" height="32" rx="3" /><rect className="a" x="62" y="14" width="7" height="32" rx="3" />
    </>
  ),
  kettlebell: (
    <>
      <path className="lg" strokeWidth="6" d="M30 28 27 14q-1-7 6-7h14q7 0 6 7l-3 14" />
      <path className="n" d="M40 21c12 0 19 8 19 17 0 7-4 12-8 16H29c-4-4-8-9-8-16 0-9 7-17 19-17z" />
      <circle className="a" cx="40" cy="38" r="8" />
    </>
  ),
  panca: (
    <>
      <path className="lg" d="M18 40v14M60 40v14M11 54h14M53 54h14M18 47h42" />
      <rect className="n" x="34" y="32" width="40" height="8" rx="4" />
      <path className="la" strokeWidth="8" d="M29 34 12 10" />
    </>
  ),
  elastico: (
    <>
      <path className="la" strokeWidth="5" d="M19 16C10 34 18 52 32 46s10-28 22-30 16 14 7 28" />
      <path className="ln" strokeWidth="8" d="M14 9l10 5M55 50l10-4" />
    </>
  ),
  cinghie: (
    <>
      <path className="lg" d="M28 5h24" />
      <path className="la" d="M40 6v12M40 18 24 42M40 18l16 24" />
      <path className="lg" strokeWidth="3" d="M24 41l-8 11h16zM56 41l-8 11h16z" />
      <path className="ln" strokeWidth="6" d="M17 53h14M49 53h14" />
    </>
  ),
  parallele: (
    <>
      <path className="lg" d="M22 20v28M66 20v28M12 30v25M56 30v25M12 55l10-7M56 55l10-7" />
      <path className="ln" strokeWidth="6" d="M16 18h56" />
      <path className="la" strokeWidth="6" d="M6 29h56" />
    </>
  ),
  cavi: (
    <>
      <path className="lg" d="M16 55V7h42M8 55h22" />
      <rect className="n" x="11" y="26" width="18" height="24" rx="2" />
      <path className="lg" strokeWidth="2" d="M14 32h12M14 38h12M14 44h12M20 26V9M57 10v19" />
      <circle className="n" cx="57" cy="9" r="5" />
      <path className="la" strokeWidth="5" d="M42 37l6-7h18l6 7" />
    </>
  ),
  macchine: (
    <>
      <path className="lg" d="M62 55V6H46M8 55h64M32 42v13" />
      <rect className="n" x="53" y="22" width="18" height="28" rx="2" />
      <path className="lg" strokeWidth="2" d="M56 29h12M56 36h12M56 43h12" />
      <path className="la" strokeWidth="8" d="M21 13l5 24h15" />
      <path className="ln" d="M46 7v15H34" />
    </>
  ),
  multipower: (
    <>
      <path className="lg" d="M16 55V6h48v49M8 55h16M56 55h16" />
      <path className="ln" strokeWidth="4" d="M4 28h72" />
      <rect className="a" x="5" y="15" width="6" height="26" rx="3" /><rect className="a" x="69" y="15" width="6" height="26" rx="3" />
      <rect className="n" x="12" y="23" width="8" height="10" rx="2" /><rect className="n" x="60" y="23" width="8" height="10" rx="2" />
    </>
  ),
  disco: (
    <>
      <circle className="n" cx="40" cy="30" r="25" />
      <circle className="la" strokeWidth="3" cx="40" cy="30" r="18" />
      <circle className="g" cx="40" cy="30" r="8" /><circle className="buco" cx="40" cy="30" r="4" />
    </>
  ),
  rialzo: (
    <>
      <path className="a" d="M12 20 28 8h42L54 20z" />
      <path className="n" d="M12 22h42v32H12z" />
      <path className="g" d="M56 21 70 10v31L56 53z" />
      <rect className="buco" x="25" y="31" width="16" height="6" rx="3" />
    </>
  ),
  fitball: (
    <>
      <ellipse className="g" cx="40" cy="55" rx="20" ry="2.5" />
      <circle className="a" cx="40" cy="29" r="25" />
      <path className="riflesso" d="M17 22q23 9 46 0M15 31q25 10 50 0M19 42q21 8 42 0" />
    </>
  ),
  'palla-medica': (
    <>
      <circle className="n" cx="40" cy="30" r="24" />
      <path className="la" d="M25 12q12 18 0 36M55 12q-12 18 0 36M31 30h18" />
    </>
  ),
  'dischi-scorrevoli': (
    <>
      <ellipse className="g" cx="26" cy="39" rx="21" ry="10" /><ellipse className="n" cx="26" cy="35" rx="21" ry="10" />
      <ellipse className="g" cx="55" cy="25" rx="21" ry="10" /><ellipse className="a" cx="55" cy="21" rx="21" ry="10" />
    </>
  ),
  muro: (
    <>
      <path className="a" d="M8 8h20v12H8zM31 8h26v12H31zM60 8h12v12H60zM8 38h20v12H8zM31 38h26v12H31zM60 38h12v12H60z" />
      <path className="n" d="M8 23h10v12H8zM21 23h24v12H21zM48 23h24v12H48z" />
      <path className="lg" d="M4 55h72" />
    </>
  ),
  sedia: (
    <>
      <path className="lg" d="M26 36v19M55 36v19M26 46h29" />
      <path className="ln" strokeWidth="5" d="M26 34V7" />
      <rect className="a" x="23" y="8" width="7" height="18" rx="3" />
      <rect className="n" x="22" y="31" width="37" height="7" rx="3" />
    </>
  ),
  asciugamano: (
    <>
      <path className="lg" d="M8 9h64" />
      <path className="n" d="M42 9h17v31H42z" />
      <path className="a" d="M21 7h24q3 0 3 3v42H21z" />
      <path className="riflesso" d="M21 41h27M21 46h27" />
    </>
  ),
  bastone: (
    <>
      <path className="ln" strokeWidth="6" d="M12 50 68 10" />
      <path className="la" strokeWidth="6" d="M12 50l8-6M60 16l8-6" />
    </>
  ),
  zaino: (
    <>
      <path className="lg" d="M32 12V9q0-5 8-5t8 5v3M19 30q-6 2-6 10v8M61 30q6 2 6 10v8" />
      <path className="n" d="M20 26q0-16 20-16t20 16v24q0 5-5 5H25q-5 0-5-5z" />
      <rect className="a" x="27" y="34" width="26" height="15" rx="4" />
      <path className="lg" strokeWidth="3" d="M31 23h18" />
    </>
  ),
  corda: (
    <>
      <path className="la" strokeWidth="3" d="M20 24C14 62 34 56 40 40s26-14 20-16" />
      <path className="ln" strokeWidth="7" d="M22 8l-2 15M58 8l2 15" />
    </>
  ),
  'battle-rope': (
    <>
      <path className="la" strokeWidth="5" d="M16 22q9-16 18 0t18 0 20 2M16 42q9-16 18 0t18 0 20-4" />
      <path className="ln" strokeWidth="8" d="M8 27l7-4M8 47l7-4" />
    </>
  ),
  rullo: (
    <>
      <path className="a" d="M20 14h42q10 0 10 16T62 46H20z" />
      <path className="riflesso" d="M32 15v30M43 15v30M54 15v30" />
      <ellipse className="n" cx="20" cy="30" rx="11" ry="16" /><ellipse className="buco" cx="20" cy="30" rx="5" ry="8" />
    </>
  ),
  slitta: (
    <>
      <path className="lg" d="M24 48V10M54 48V10" />
      <path className="ln" strokeWidth="5" d="M6 42q3 9 12 9h56" />
      <rect className="n" x="29" y="39" width="20" height="8" rx="3" /><rect className="a" x="31" y="29" width="16" height="8" rx="3" />
      <path className="la" strokeWidth="6" d="M24 10v10M54 10v10" />
    </>
  ),
}
export const DISEGNATI = Object.keys(DISEGNI)

export default function DisegnoAttrezzo({ id }) {
  return <svg className="disegno" viewBox="0 0 80 60" aria-hidden="true">{DISEGNI[id]}</svg>
}
