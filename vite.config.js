import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

// Multi-page static build: one HTML file per page, one shared React bundle.
// Phase 5 adds the legal pages and 404.html to this list.
const pages = [
  r('./index.html'),
  // r('./404.html'),
  // r('./privacy/index.html'),
  // r('./terms/index.html'),
  // r('./risk-disclosure/index.html'),
  // r('./disclosures/index.html'),
  // r('./grievance/index.html'),
  // r('./account-deletion/index.html'), // only if confirmed (M15)
];

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: pages,
    },
  },
});
