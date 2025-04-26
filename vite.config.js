import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
      }
    }
  },
  resolve: {
    alias: {
        'utils': path.resolve(__dirname, './src/scss/utils'),
        'base': path.resolve(__dirname, './src/scss/base'),
        'header': path.resolve(__dirname, './src/scss/header'),
        'footer': path.resolve(__dirname, './src/scss/footer')
    }
  }
});
