import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // percorsi relativi: funziona su GitHub Pages (/muscletest/) e in locale
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // la registrazione è in src/main.jsx: ricarica da sola alle nuove versioni
      injectRegister: false,
      includeAssets: ['icona.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'MuscleBignami',
        short_name: 'MuscleBignami',
        description: 'Scegli un muscolo e trova esercizi di stretching e allenamento.',
        lang: 'it',
        theme_color: '#3b5bfd',
        background_color: '#f3f4f8',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '.',
        icons: [
          { src: 'icona.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'icona-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icona-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icona-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
