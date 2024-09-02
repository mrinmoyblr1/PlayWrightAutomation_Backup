const { test, expect } = require('@playwright/test')

test.describe.configure({mode:'parallel'});
//test.describe.configure({ mode: 'serial' });

test("@Web Popup validation", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#confirmbtn").click();
    await page.on('dialog', dialog => dialog.accept());
    //await page.pause();
    await page.locator("#mousehover").hover();

    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    await console.log(textCheck.split(" ")[1]);
})

test("Screenshot & Visual Comparison", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({ path: 'partialScreenshot.png' });
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: 'Screenshot.png' });

    await expect(page.locator("#displayed-text")).toBeHidden();
    //await page.locator("#confirmbtn").click();
})

// test("Visual Testing using Playwright", async ({ page }) => {
//     await page.goto("https://google.com/");
//     expect(await page.screenshot({ path: 'Screenshot.png' })).toMatchSnapshot('landing.png');
// })


