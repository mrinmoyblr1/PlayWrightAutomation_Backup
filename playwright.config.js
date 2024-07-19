// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const config= {
  testDir: './tests',
  /* Maximum Time one test can run for */

  timeout: 30*1000,
  export: {
    timeout: 7000
  },  


  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless : false

  }
};

module.exports = config;
