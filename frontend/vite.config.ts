import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        community: fileURLToPath(new URL('./index.html', import.meta.url)),
        textbook: fileURLToPath(new URL('./textbook-demo/index.html', import.meta.url)),
      },
    },
  },
});
