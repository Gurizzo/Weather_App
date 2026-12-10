import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas para que el build funcione servido desde cualquier subcarpeta.
  base: './',
  // convert-units usa la variable `global` de Node; en el navegador es `globalThis`.
  define: {
    global: 'globalThis',
  },
  server: {
    port: 3000,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/configurarPruebas.js',
  },
});
