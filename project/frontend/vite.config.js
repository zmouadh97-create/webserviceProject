import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/graphql': 'http://gateway:4000',
      '/socket.io': {
        target: 'http://gateway:4000',
        ws: true
      }
    }
  }
});