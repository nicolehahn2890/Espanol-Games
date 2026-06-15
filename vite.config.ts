import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: '/Espanol-Games/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Kill-switch: el service worker se autodestruye, borra todas las cachés y
      // se da de baja. Así los dispositivos con un SW antiguo «pegado» (típico en
      // iOS) se curan solos en la siguiente visita y la app vuelve a cargarse como
      // una web normal, siempre con la última versión. Sin esto, una copia vieja
      // en caché apunta a un JS que ya no existe y deja la pantalla en blanco.
      selfDestroying: true,
      includeAssets: ['icons/apple-touch-icon.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2,json}'],
        navigateFallback: '/Espanol-Games/index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        // Navegación: red primero. Estando en línea siempre se carga el HTML
        // más reciente (y con él los JS nuevos); el caché solo es respaldo
        // sin conexión. Así las actualizaciones llegan sin trucos manuales.
        runtimeCaching: [
          {
            urlPattern: ({ request }: { request: Request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'app-shell',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 4 },
            },
          },
        ],
      },
      manifest: {
        name: 'Juegos de Español',
        short_name: 'Español',
        description:
          'Minijuegos alegres para el español de nivel C: palabra del día, quiz, parejas y grupos.',
        lang: 'es',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/Espanol-Games/#/',
        scope: '/Espanol-Games/',
        background_color: '#ffd9e8',
        theme_color: '#ffd9e8',
        icons: [
          { src: 'icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/pwa-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
  },
});
