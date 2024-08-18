const { test, expect } = require('@playwright/test');
const { url } = require('inspector');

test('Sccurity Test Request Intercept', async ({ page }) => {

    // login
    const email = "mrinmoy.blr@gmail.com";
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Anjali@12");
    await page.locator("[value='Login']").click();
    // two wait mechanisms
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();


    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=434424242424242424' }))
    //route=>route.continue({Headers, url:'https://google.com'};)
    await page.locator("button:has-text('View')").first().click();
    //await page.pause();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
}
)