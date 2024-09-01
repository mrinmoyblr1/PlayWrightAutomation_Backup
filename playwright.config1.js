// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { trace } = require('console');
const { permission } = require('process');

const config = {
  testDir: './tests',
  retries: 1,   // It will retry the failed test cases once
  workers: 10,
  //Maximum Time one test can run for

  timeout: 100 * 1000,
  export: {
    timeout: 7000
  },


  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'on',  //'only-on-failure'
        //trace: 'retain-on-failure',
        video: 'retain-on-failure',
        ignoreHtppsErrors: true,
        permission: ['geolocation'],
        trace: 'on',
        ...devices['iPhone 13 Pro Max'],
        viewport: { width: 1720, height: 1720 }

      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',  //'only-on-failure'
        //trace: 'retain-on-failure',
        video: 'retain-on-failure',
        trace: 'on',
        //...devices['iPad Pro 11 landscape'],
        //viewport: { width: 1720, height: 1720 }
      }
    }
  ]
};

module.exports = config;
