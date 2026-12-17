import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: o site funciona na raiz do domínio ou em uma subpasta.
export default defineConfig({
  plugins: [react()],
  base: './',
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    // fontes e imagens pequenas não são embutidas no JS/CSS: ficam em cache separado
    assetsInlineLimit: 0,
  },
})
