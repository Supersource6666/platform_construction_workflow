import { defineConfig } from 'vite';

export default defineConfig({
  root: './src', // Ensure the root directory is set to 'src'
  build: {
    outDir: '../dist', // Output directory for the build
  },
});
