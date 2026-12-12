import { defineConfig } from 'vitest/config';

import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(process.cwd(), 'src'),
      '@app': resolve(process.cwd(), 'src/app'),
      '@screens': resolve(process.cwd(), 'src/screens'),
      '@widgets': resolve(process.cwd(), 'src/widgets'),
      '@features': resolve(process.cwd(), 'src/features'),
      '@entities': resolve(process.cwd(), 'src/entities'),
      '@shared': resolve(process.cwd(), 'src/shared'),
      '@store': resolve(process.cwd(), 'src/store'),
      '@services': resolve(process.cwd(), 'src/services'),
    },
  },

  test: {
    globals: true,
    environment: 'jsdom',

    setupFiles: ['./src/test/setup.ts'],

    include: ['src/**/*.{test,spec}.{ts,tsx}'],

    exclude: ['node_modules', 'dist', 'tests/e2e/**'],

    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/**/*.stories.tsx', 'src/test/**'],
    },
  },
});
