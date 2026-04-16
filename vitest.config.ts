import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['apps/web/src/**/*.spec.ts'],
    exclude: ['apps/web/tests/e2e/**', 'node_modules/**', 'dist/**'],
  },
})
