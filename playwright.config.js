// @ts-check
import { defineConfig, devices } from '@playwright/test';



export default defineConfig({
  testDir: './tests',
  timeout: 2000 * 1000,
  expect: {
    timeout: 2*5000
  },
  reporter: 'html',
  use: {
   browserName: 'chromium',
   //headless: false
  },

  
});

