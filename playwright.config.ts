import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
  webServer: {
    command: 'npm run start',
    port: 3000,
  },
  retries: 2,
  reporter: [['list'], ['json', { outputFile: 'test-results.json' }]],
};

export default config;