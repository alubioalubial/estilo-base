import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Ejemplo con otra marca (SC-009): solo la capa 1 en index.html y la capa 2 en react.html.
export default defineConfig({
  root: __dirname,
  base: './',
  plugins: [react()],
  build: {
    outDir: resolve(__dirname, '../.example-dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        react: resolve(__dirname, 'react.html'),
        marca: resolve(__dirname, 'kraya-brand.html'),
      },
    },
  },
});
