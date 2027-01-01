// Video degli esercizi.
// 1) Video creati da noi: stanno in public/video/<id>.mp4 e <id>.webp, si vedono
//    sempre dentro l'app. Si fanno con gli script in scripts/video/.
// 2) Video 3D MoveKit: i file NON stanno nel repository (è pubblico e la licenza
//    vieta di offrirli da scaricare). Vedi docs/video-3d.md.
//    VITE_VIDEO_BASE  = cartella o CDN con <slug>.mp4 e <slug>.webp
//    VITE_VIDEO_SLUGS = slug disponibili separati da virgola, oppure "tutti"
import { slugVideo } from '../data/esercizi.js'

const BASE = import.meta.env.VITE_VIDEO_BASE ?? ''
const SLUGS = import.meta.env.VITE_VIDEO_SLUGS ?? ''

// id degli esercizi con un video creato da noi
export const videoOriginali = ['panca-piana']

export function videoDi(e, base = BASE, slugs = SLUGS) {
  if (videoOriginali.includes(e.id)) return { clip: `./video/${e.id}.mp4`, poster: `./video/${e.id}.webp` }
  const slug = slugVideo(e)
  if (!slug) return null
  const pagina = `https://movekit.com/exercises/${slug}`
  const nostro = base && (slugs === 'tutti' || slugs.split(',').includes(slug))
  if (!nostro) return { pagina }
  const radice = `${base.replace(/\/$/, '')}/${slug}`
  return { pagina, clip: `${radice}.mp4`, poster: `${radice}.webp` }
}
