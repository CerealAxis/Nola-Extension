import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@/i18n': resolve('src/extension/i18n-shim.ts'),
      '@': resolve('src/renderer'),
    },
  },
  test: {
    maxWorkers: 4,
    environment: 'jsdom',
    globals: true,
    setupFiles: ['@testing-library/jest-dom/vitest'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: true,
  },
})
