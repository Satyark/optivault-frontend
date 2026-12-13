import { defineConfig, devices } from '@playwright/test';
import { BASE_URL, DESKTOP_VIEWPORT } from './lib/env.mjs';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  outputDir: './test-results',
  timeout: 120_000,
  expect: { timeout: 5_000 },
  retries: 0,
  workers: Number(process.env.WORKERS || 3),
  fullyParallel: true,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: BASE_URL,
    viewport: DESKTOP_VIEWPORT,
    // Fresh browser profile per test: no wallet extension, nothing connected.
    storageState: undefined,
    trace: 'retain-on-failure',
    actionTimeout: 10_000,
  },
  projects: [{ name: 'chromium' }],
});
