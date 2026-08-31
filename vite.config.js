import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base must match the GitHub Pages project path, or every asset 404s in production
// while working perfectly in dev. Change this if the repo is renamed.
export default defineConfig({
  plugins: [react()],
  base: '/harnett-roe/',
});
