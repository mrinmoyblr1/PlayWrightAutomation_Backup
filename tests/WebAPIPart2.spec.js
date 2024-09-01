const { test, expect } = require('@playwright/test');
let webContext;

test.beforeAll(async ({ browser }) => {
    const email = "mrinmoy.blr@gmail.com";
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Anjali@12");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' })
})

test('Test Case 1', async ({ }) => {
    const email = "mrinmoy.blr@gmail.com";
    const productName = "ZARA COAT 3";

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");

    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() == productName) {
            console.log(await products.nth(i).locator("b").textContent());  // This is chain locator
            await products.nth(i).locator("text='Add To Cart'").click();       // This is chain locator
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optinsCount = await dropdown.locator("button").count();

    for (let i = 0; i < optinsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text == " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(await page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();

    await page.locator(".hero-primary").waitFor();
    expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);


    //====================================================
    //await page.locator("text='  ORDERS'").click();
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rowa = await page.locator("tbody tr");
    const totalOrder = await rowa.count();
    console.log(await rowa.count());

    for (let i = 0; i < totalOrder; ++i) {
        const rowOrderID = await rowa.nth(i).locator("th").textContent();
        if (orderID.includes(rowOrderID)) {
            //await rowa.nth(i).locator("text='View'").click();
            await rowa.nth(i).locator("button").first().click();
            break;
        }
    }

    const ordrrIDDetails = await page.locator(".col-text").textContent();
    expect(orderID.includes(ordrrIDDetails)).toBeTruthy();
    //await page.pause();
    // Mrinmoy Biswas


});



// ================== 2nd Test

test('Test Case 2', async ({ }) => {
    const email = "";
    const productName = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.waitForLoadState('networkidle');
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

});
