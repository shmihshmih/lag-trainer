import { defineConfig, devices } from '@playwright/test'

const port = 4175
const origin = 'http://127.0.0.1:' + port
const baseURL = origin + '/lag-trainer/'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    channel: process.env.PLAYWRIGHT_CHANNEL,
    baseURL,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort --base=/lag-trainer/`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
