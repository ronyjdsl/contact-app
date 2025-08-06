import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // or 'node' if you don't need DOM APIs
    globals: true,        // <-- This enables describe/it/expect globally
    setupFiles: [],
  }
})
