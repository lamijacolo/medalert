import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const server = 'http://localhost:4000';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // During development the browser talks to Vite, which passes these paths to Express.
  server: { proxy: { '/api': server, '/pharmacy-list': server, '/print': server } },
});
