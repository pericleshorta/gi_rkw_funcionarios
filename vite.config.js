import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Ajuste se a tela for servida em subcaminho do gi_rkw, ex.: base: '/gi_rkw/funcionarios/'
  base: './',
});
