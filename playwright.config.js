// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { trace } = require('console');

const config = {
  testDir: './tests',
  retries: 1,
  // Maximum Time one test can run for Biswas

  timeout: 100 * 1000,
  export: {
    timeout: 7000
  },


  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',  //'only-on-failure'
    //trace: 'retain-on-failure',
    trace: 'on',

  }
};

module.exports = config;
