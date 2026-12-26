import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/remodelaci-n_web/',
  plugins: [vue()],
  assetsInclude: ['**/*.glb'],
  build: {
    outDir: 'docs',
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  }
})
