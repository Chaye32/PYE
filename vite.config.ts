import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Reemplaza 'pye-web' con el nombre exacto que le pongas a tu repositorio en GitHub
export default defineConfig({
  plugins: [react()],
  base: './', 
})
