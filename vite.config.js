import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    cssMinify: true,
  },
  server: {
    open: false,
    port: 3000,
  },
});
