import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio/',  // Required for GitHub Pages deployment
  plugins: [react()],
  build: {
    // three.js and React Three Fiber form one ~830 kB chunk, loaded lazily only on 3D-capable devices.
    chunkSizeWarningLimit: 900,
  },
})
