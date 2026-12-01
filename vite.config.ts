import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { test: /node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/, name: 'react' },
            { test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/, name: 'motion' },
            { test: /node_modules[\\/]@mui[\\/]material[\\/]/, name: 'mui' },
            { test: /node_modules[\\/]@stripe[\\/]/, name: 'stripe' },
          ],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    outDir: 'dist',
  },
  plugins: [
    svgr(),
    react({
      include: '**/*.{jsx,tsx}',
    }),
  ],
  server: {
    port: 3001,
    open: true,
    hmr: true,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
