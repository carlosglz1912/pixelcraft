import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'convex': path.resolve(__dirname, './convex'),
    },
  },
  test: {
    environment: 'node',
    globals: true,
    maxWorkers: Number(process.env.VITEST_MAX_WORKERS) || 2,
  },
})
