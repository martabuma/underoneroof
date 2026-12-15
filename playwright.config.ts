import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3240',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit-mobile', use: { ...devices['iPhone 15 Pro'] } },
  ],
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3240',
    reuseExistingServer: true,
    timeout: 120_000,
  },
})
