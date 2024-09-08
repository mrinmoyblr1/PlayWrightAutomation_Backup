const { Before, After, BeforeStep, Status, AfterStep } = require("@cucumber/cucumber");
const playwright = require('@playwright/test');
const { POManager } = require('../../pageObjects/POManager');
const path = require("path");

Before({tags:"@Validation or @Regression"},async function () {
    const browser = await playwright.chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

BeforeStep(function () {
    console.log("I will be executing BEFORE each Step..");
});

AfterStep(function ({ result }) {
    if (result.status === Status.FAILED) {
        this.page.screenshot({ path: 'SS100.png' });
    }
    console.log("I will be executing AFTER each Step....");
});

After(function () {
    console.log("I'm the last to execute");
});