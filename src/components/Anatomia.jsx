// Sezione Anatomia: muscoli in movimento sullo scheletro e schede delle ossa.
import { useEffect, useMemo, useState } from 'react'
import { movimenti, muscoliDellOsso, ossa } from '../anatomia/dati.js'
import { applica, posa, specchiaPunto } from '../anatomia/scheletro.js'
import { FONTE_ANATOMIA } from '../data/anatomia.js'
import { perId } from '../data/muscoli.js'
import { anatomiaDi, nomeMuscolo, t } from '../i18n/index.js'
import { impostazioni } from '../lib/impostazioni.js'
import { vai } from '../lib/rotta.js'
import VistaAnatomia from './VistaAnatomia.jsx'

const en = () => impostazioni().lingua === 'en'
export const nomeOsso = (id) => (en() ? ossa[id]?.en : ossa[id]?.it) ?? id
const descrOsso = (id) => (en() ? ossa[id]?.enD : ossa[id]?.itD)
const testoMov = (cfg) => cfg.mov[en() ? 1 : 0]
const ORDINE = Object.keys(movimenti)

const liscio = (x) => 0.5 - Math.cos(Math.PI * x) / 2

// Angoli della posa per il muscolo, con avanzamento f (0 = disteso, 1 = contratto).
function angoliDi(cfg, f) {
  return { ...cfg.posa, [cfg.moto.seg]: cfg.moto.da + (cfg.moto.a - cfg.moto.da) * f }
}

// Riquadro che contiene muscolo e movimento, per lo zoom.
function inquadra(cfg) {
  const pts = []
  for (const f of [0, 0.5, 1]) {
    const { segs, M } = posa(cfg.vista, angoliDi(cfg, f))
    const lista = cfg.fuso ?? [...cfg.ventaglio.origini, ...cfg.ventaglio.inserzioni]
    lista.forEach(([s, x, y]) => pts.push(applica(M[s], [x, y])))
    const sg = segs[cfg.moto.seg]
    pts.push(applica(M[cfg.moto.seg], cfg.moto.punta), applica(M[cfg.moto.seg], sg.perno))
    if (cfg.vista !== 'lato' && segs[`${cfg.moto.seg}.d`] && !cfg.moto.unLato) {
      pts.push(applica(M[`${cfg.moto.seg}.d`], specchiaPunto(cfg.moto.punta)))
    }
  }
  let x0 = Math.min(...pts.map((p) => p[0])) - 28
  let x1 = Math.max(...pts.map((p) => p[0])) + 28
  let y0 = Math.min(...pts.map((p) => p[1])) - 28
  let y1 = Math.max(...pts.map((p) => p[1])) + 28
  // proporzione 5:6, almeno 130 di larghezza
  let w = Math.max(x1 - x0, 130, ((y1 - y0) * 5) / 6)
  let h = (w * 6) / 5
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  return [cx - w / 2, cy - h / 2, w, h]
}

// Fa avanti e indietro: accorcia (1,2 s), pausa, allunga, pausa.
function useMoto(attivo) {
  const [fase, setFase] = useState(0)
  useEffect(() => {
    if (!attivo) return
    let id
    const t0 = performance.now() - fase * 1000 * 1.3
    const giro = (ora) => {
      const s = ((ora - t0) / 1000) % 3.4
      setFase(s < 1.3 ? s / 1.3 : s < 1.7 ? 1 : s < 3 ? 1 + (s - 1.7) / 1.3 : 2)
      id = requestAnimationFrame(giro)
    }
    id = requestAnimationFrame(giro)
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attivo])
  return [fase, setFase]
}

function Chip({ children, onClick, tipo }) {
  return (
    <button type="button" className={`chip ana-chip${tipo ? ` ${tipo}` : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}

function SchedaMuscoloAnatomia({ id }) {
  const cfg = movimenti[id]
  const [attivo, setAttivo] = useState(true)
  const [zoom, setZoom] = useState(true)
  const [fase, setFase] = useMoto(attivo)
  const box = useMemo(() => inquadra(cfg), [cfg])
  const f = fase <= 1 ? liscio(fase) : liscio(2 - fase)
  const accorcia = fase > 0 && fase < 1
  const allunga = fase > 1 && fase < 2
  const a = anatomiaDi(id)
  const evid = {}
  cfg.origine.forEach((o) => (evid[o] = 'or'))
  cfg.inserzione.forEach((o) => (evid[o] = evid[o] ? 'or ins' : 'ins'))
  const i = ORDINE.indexOf(id)
  const prec = ORDINE[(i - 1 + ORDINE.length) % ORDINE.length]
  const succ = ORDINE[(i + 1) % ORDINE.length]
  const nome = nomeMuscolo(perId[id])

  return (
    <article className="ana-scheda">
      <div className="ana-palco">
        <div className="ana-palco-testa">
          <span className="ana-vista">{t(`ana.${cfg.vista}`)}</span>
          <span className={`ana-fase${accorcia ? ' on' : ''}`}>{accorcia ? t('ana.contrae') : allunga ? t('ana.allunga') : ' '}</span>
        </div>
        <VistaAnatomia vista={cfg.vista} angoli={angoliDi(cfg, f)} muscolo={id} evid={evid} box={zoom ? box : null}
          onOsso={(o) => vai(`anatomia/osso/${o}`)} etichetta={nome} />
        <div className="ana-legenda">
          <span><i className="pal or" />{t('ana.legOrigine')}</span>
          <span><i className="pal ins" />{t('ana.legInserzione')}</span>
        </div>
      </div>

      <div className="ana-comandi">
        <button type="button" className="ana-play" onClick={() => setAttivo(!attivo)} aria-label={attivo ? t('ana.pausa') : t('ana.play')}>
          {attivo ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2" /><rect x="14" y="5" width="4" height="14" rx="1.2" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L8.5 3.94A1 1 0 0 0 7 4.8z" /></svg>
          )}
        </button>
        <input type="range" min="0" max="1" step="0.01" value={f} aria-label={t('ana.movimento')}
          onChange={(e) => { setAttivo(false); setFase(+e.target.value) }} className="ana-cursore" />
        <button type="button" className="chip ana-zoom" onClick={() => setZoom(!zoom)}>
          {zoom ? t('ana.intero') : t('ana.zoom')}
        </button>
      </div>

      <h1 className="ana-nome">{nome}</h1>
      <p className="ana-mov">{testoMov(cfg)}</p>

      {a && (
        <dl className="ana-dati">
          <div><dt>{t('ana.cosaFa')}</dt><dd>{a.azione}</dd></div>
          <div>
            <dt><i className="pal or" />{t('anat.origine')}</dt><dd>{a.origine}</dd>
            <div className="ana-chips">{cfg.origine.map((o) => <Chip key={o} tipo="or" onClick={() => vai(`anatomia/osso/${o}`)}>{nomeOsso(o)}</Chip>)}</div>
          </div>
          <div>
            <dt><i className="pal ins" />{t('anat.inserzione')}</dt><dd>{a.inserzione}</dd>
            <div className="ana-chips">{cfg.inserzione.map((o) => <Chip key={o} tipo="ins" onClick={() => vai(`anatomia/osso/${o}`)}>{nomeOsso(o)}</Chip>)}</div>
          </div>
        </dl>
      )}

      <button type="button" className="ana-cta" onClick={() => vai(`muscolo/${id}`)}>{t('ana.esercizi')}</button>

      <nav className="ana-scorri">
        <button type="button" onClick={() => vai(`anatomia/muscolo/${prec}`, { sostituisci: true })}>{t('ana.prec')}<small>{nomeMuscolo(perId[prec])}</small></button>
        <button type="button" onClick={() => vai(`anatomia/muscolo/${succ}`, { sostituisci: true })}>{t('ana.succ')}<small>{nomeMuscolo(perId[succ])}</small></button>
      </nav>
      <Crediti />
    </article>
  )
}

function SchedaOsso({ id }) {
  const info = ossa[id]
  const [vista, setVista] = useState(info.vista)
  const legati = muscoliDellOsso(id)
  return (
    <article className="ana-scheda">
      <div className="ana-palco">
        <div className="ana-palco-testa">
          <span className="ana-vista">{t('ana.toccaOsso')}</span>
        </div>
        <VistaAnatomia vista={vista} evid={{ [id]: 'sel' }} onOsso={(o) => vai(`anatomia/osso/${o}`, { sostituisci: true })} etichetta={nomeOsso(id)} />
        <Viste vista={vista} setVista={setVista} />
      </div>
      <h1 className="ana-nome">{nomeOsso(id)}</h1>
      <p className="ana-descr">{descrOsso(id)}</p>
      <h2 className="etichetta">{t('ana.muscoliQui')}</h2>
      {legati.length === 0 && <p className="sotto">{t('ana.nessuno')}</p>}
      <ul className="ana-lista">
        {legati.map((m) => (
          <li key={m.id}>
            <button type="button" onClick={() => vai(`anatomia/muscolo/${m.id}`)}>
              <span className="ana-lista-nome">{nomeMuscolo(perId[m.id])}</span>
              <span className="ana-tag-riga">
                {m.origine && <span className="ana-tag or">{t('ana.legOrigine')}</span>}
                {m.inserzione && <span className="ana-tag ins">{t('ana.legInserzione')}</span>}
              </span>
              <span className="ana-lista-mov">{testoMov(movimenti[m.id])}</span>
            </button>
          </li>
        ))}
      </ul>
      <Crediti />
    </article>
  )
}

function Viste({ vista, setVista }) {
  return (
    <div className="segmenti ana-viste">
      {['fronte', 'lato', 'retro'].map((v) => (
        <button key={v} type="button" aria-pressed={vista === v} onClick={() => setVista(v)}>{t(`ana.${v}`)}</button>
      ))}
    </div>
  )
}

function Crediti() {
  return (
    <p className="crediti">
      {t('ana.crediti')} <a href={FONTE_ANATOMIA.url} target="_blank" rel="noreferrer">OpenStax</a> (CC BY 4.0)
    </p>
  )
}

function Home({ sotto }) {
  const [vista, setVista] = useState('fronte')
  return (
    <>
      <h1 className="titolo">{t('ana.titolo')}</h1>
      <p className="sotto">{t('ana.sotto')}</p>
      <div className="segmenti ana-schede">
        {['muscoli', 'ossa'].map((s) => (
          <button key={s} type="button" aria-pressed={sotto === s} onClick={() => vai(s === 'ossa' ? 'anatomia/ossa' : 'anatomia', { sostituisci: true })}>
            {t(`ana.${s}`)}
          </button>
        ))}
      </div>

      {sotto === 'muscoli' && (
        <ul className="ana-griglia">
          {ORDINE.map((id) => {
            const cfg = movimenti[id]
            return (
              <li key={id}>
                <button type="button" className="ana-carta" onClick={() => vai(`anatomia/muscolo/${id}`)}>
                  <span className="ana-mini">
                    <VistaAnatomia vista={cfg.vista} angoli={angoliDi(cfg, 0.55)} muscolo={id} box={inquadra(cfg)} />
                  </span>
                  <span className="ana-carta-nome">{nomeMuscolo(perId[id])}</span>
                  <span className="ana-carta-mov">{testoMov(cfg)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {sotto === 'ossa' && (
        <>
          <div className="ana-palco ana-palco-ossa">
            <div className="ana-palco-testa"><span className="ana-vista">{t('ana.toccaOsso')}</span></div>
            <VistaAnatomia vista={vista} onOsso={(o) => vai(`anatomia/osso/${o}`)} etichetta={t('ana.ossa')} />
            <Viste vista={vista} setVista={setVista} />
          </div>
          <ul className="chip-riga ana-ossa">
            {Object.keys(ossa).map((o) => (
              <li key={o}><Chip onClick={() => vai(`anatomia/osso/${o}`)}>{nomeOsso(o)}</Chip></li>
            ))}
          </ul>
        </>
      )}
      <Crediti />
    </>
  )
}

export default function Anatomia({ rotta }) {
  if (rotta.sotto === 'muscolo') {
    return movimenti[rotta.id] ? <SchedaMuscoloAnatomia key={rotta.id} id={rotta.id} /> : <p className="vuoto">{t('ana.nonTrovato')}</p>
  }
  if (rotta.sotto === 'osso') {
    return ossa[rotta.id] ? <SchedaOsso key={rotta.id} id={rotta.id} /> : <p className="vuoto">{t('ana.nonTrovato')}</p>
  }
  return <Home sotto={rotta.sotto} />
}

export function titoloAnatomia(rotta) {
  if (rotta.sotto === 'muscolo' && perId[rotta.id]) return nomeMuscolo(perId[rotta.id])
  if (rotta.sotto === 'osso' && ossa[rotta.id]) return nomeOsso(rotta.id)
  return null
}
