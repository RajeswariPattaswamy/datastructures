import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://<user>.github.io/datastructures/ in production.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/datastructures/' : '/',
  plugins: [react()],
}))
