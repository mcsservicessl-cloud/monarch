import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The cPanel site is published in the /mon/ subdirectory.
  base: process.env.VITE_BASE_PATH || "/monarch"
})
