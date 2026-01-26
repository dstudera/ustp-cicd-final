/// <reference types="vitest" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: [],
    include: ['**/*.test.ts', '**/*.test.tsx'],
    reporters: ['default', 'junit'],
    outputFile: 'test-results.xml',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})
