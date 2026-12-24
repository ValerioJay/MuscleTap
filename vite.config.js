import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { NOME_APP } from './src/nome-app.js'

// https://vite.dev/config/
export default defineConfig({
  // percorsi relativi: funziona su GitHub Pages (/MuscleTap/) e in locale
  base: './',
  plugins: [
    react(),
    // mette il nome dell'app in index.html
    { name: 'nome-app', transformIndexHtml: (html) => html.replaceAll('%NOME_APP%', NOME_APP) },
    VitePWA({
      registerType: 'autoUpdate',
      // la registrazione è in src/main.jsx: ricarica da sola alle nuove versioni
      injectRegister: false,
      // con injectRegister: false il plugin non le mette da solo: senza, la nuova
      // versione resta in attesa finché non si chiudono tutte le schede dell'app
      workbox: { skipWaiting: true, clientsClaim: true, globPatterns: ['**/*.{js,css,html,woff2}'] },
      includeAssets: ['icona.svg', 'apple-touch-icon.png'],
      manifest: {
        name: NOME_APP,
        short_name: NOME_APP,
        description: 'Scegli un muscolo e trova esercizi di stretching e allenamento.',
        lang: 'it',
        theme_color: '#ffc61a',
        background_color: '#f5f5f2',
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
