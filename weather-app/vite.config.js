import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import paquete from './package.json' with { type: 'json' };

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas para que el build funcione servido desde cualquier subcarpeta.
  base: './',
  // convert-units usa la variable `global` de Node; en el navegador es `globalThis`.
  define: {
    global: 'globalThis',
    // Versión de la app para el "Acerca de", tomada de package.json.
    __VERSION_APP__: JSON.stringify(paquete.version),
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
