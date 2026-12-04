import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/test/setup.ts'],
    coverage: { include: ['src/**/*.{ts,tsx}'], exclude: ['**/*.test.*', 'src/test/**', 'src/data/**', 'src/main.tsx'] },
  },
})
