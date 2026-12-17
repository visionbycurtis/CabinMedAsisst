import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'manifest.json'],
      manifest: false, // public/manifest.json ist die einzige Manifest-Quelle.
    }),
  ],
  build: {
    outDir: 'dist', // Capacitor kann später webDir: 'dist' verwenden.
  },
})
