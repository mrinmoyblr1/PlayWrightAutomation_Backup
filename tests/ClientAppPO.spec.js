const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageObjects/POManager');




test('Client App Login', async ({ page }) => {
    const poManager = new POManager(page);

    const userName = "mrinmoy.blr@gmail.com";
    const password = "Anjali@12";
    const productName = "ZARA COAT 3";
    //const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(userName, password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();







    // await page.locator("div li").first().waitFor();
    // const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    // expect(bool).toBeTruthy();
    // await page.locator("text=Checkout").click();
    // await page.locator("[placeholder*='Country']").pressSequentially("ind");

    // const dropdown = page.locator(".ta-results");
    // await dropdown.waitFor();
    // const optinsCount = await dropdown.locator("button").count();

    // for (let i = 0; i < optinsCount; ++i) {
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     if (text == " India") {
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }

    // expect(await page.locator(".user__name [type='text']").first()).toHaveText(userName);
    // await page.locator(".action__submit").click();

    // await page.locator(".hero-primary").waitFor();
    // expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    // console.log(orderID);


    // //====================================================
    // //await page.locator("text='  ORDERS'").click();
    // await page.locator("button[routerlink*='myorders']").click();
    // await page.locator("tbody").waitFor();
    // const rowa = await page.locator("tbody tr");
    // const totalOrder = await rowa.count();
    // console.log(await rowa.count());

    // for (let i = 0; i < totalOrder; ++i) {
    //     const rowOrderID = await rowa.nth(i).locator("th").textContent();
    //     if (orderID.includes(rowOrderID)) {
    //         //await rowa.nth(i).locator("text='View'").click();
    //         await rowa.nth(i).locator("button").first().click();
    //         break;
    //     }
    // }

    // const ordrrIDDetails = await page.locator(".col-text").textContent();
    // expect(orderID.includes(ordrrIDDetails)).toBeTruthy();
    //await page.pause();
    //=====================


    // const products = page.locator(".card-body");
    // const loginPage = poManager.getLoginPage();
    // await loginPage.goTo();
    // await loginPage.validLogin(username,password);
    // const dashboardPage = poManager.getDashboardPage();
    // await dashboardPage.searchProductAddCart(productName);
    // await dashboardPage.navigateToCart();

    // const cartPage = poManager.getCartPage();
    // await cartPage.VerifyProductIsDisplayed(productName);
    // await cartPage.Checkout();

    // const ordersReviewPage = poManager.getOrdersReviewPage();
    // await ordersReviewPage.searchCountryAndSelect("ind","India");
    // const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    // console.log(orderId);
    // await dashboardPage.navigateToOrders();
    // const ordersHistoryPage = poManager.getOrdersHistoryPage();
    // await ordersHistoryPage.searchOrderAndSelect(orderId);
    // expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();







    //=======================









});
