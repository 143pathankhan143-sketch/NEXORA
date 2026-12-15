import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  // Use the repository subpath only for the GitHub Pages production build.
  base: mode === 'github-pages' ? '/NEXORA/' : '/',
  plugins: [react()],
  server: { host: true, port: 5173, allowedHosts: true },
  preview: { host: true, port: 4173, allowedHosts: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor'
          if (id.includes('/node_modules/@react-three/')) return 'r3f-vendor'
          if (id.includes('/node_modules/gsap/')) return 'gsap-vendor'
        },
      },
    },
  },
}))
