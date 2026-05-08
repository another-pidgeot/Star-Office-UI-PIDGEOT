import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 19000,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:19001',
        changeOrigin: true,
      },
      '/ws': {
        target: 'ws://127.0.0.0.1:19001',
        ws: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: '../dist-react',
    emptyOutDir: true,
  },
})
