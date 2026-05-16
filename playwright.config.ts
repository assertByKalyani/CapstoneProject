import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  use: {
    baseURL: 'https://www.demoblaze.com',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright']
  ]
});