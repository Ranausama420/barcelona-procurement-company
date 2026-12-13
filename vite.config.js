import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist', sourcemap: false,
    rollupOptions: { input: {
      home: 'index.html',
      services: 'services.html',
      healthcare: 'healthcare-billing.html',
      technology: 'it-software.html',
    } },
  },
});
