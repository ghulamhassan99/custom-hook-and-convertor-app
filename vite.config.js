import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/custom-hook-and-convertor-app/",
  plugins: [react(), tailwindcss()],
})
