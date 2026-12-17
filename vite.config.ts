import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(() => {
    return {
      // GitHub Pages serves a project site from /Insight-City-Game/. Local dev stays at "/".
      base: process.env.GITHUB_ACTIONS ? '/Insight-City-Game/' : '/',
      server: {
        port: 3000,
      },
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
