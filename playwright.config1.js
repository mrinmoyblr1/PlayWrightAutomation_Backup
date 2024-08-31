// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { trace } = require('console');

const config = {
  testDir: './tests',
  /* Maximum Time one test can run for */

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
        headless: true,
        screenshot: 'on',  //'only-on-failure'
        //trace: 'retain-on-failure',
        trace: 'on',

      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',  //'only-on-failure'
        //trace: 'retain-on-failure',
        trace: 'on',
      }
    }
  ]
};

module.exports = config;
