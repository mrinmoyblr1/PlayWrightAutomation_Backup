const { When, Then, Given } = require('@cucumber/cucumber');
const { POManager } = require('../../pageObjects/POManager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
const { sign } = require('crypto');

Given('Login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (userName, password) {
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(userName, password);
});

When('Add {string} to Cart', { timeout: 100 * 1000 }, async function (productName) {
    console.log(productName);
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});



Then('Verify {string} is displayed in Cart', { timeout: 100 * 1000 }, async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});



When('Enter valid details and Place the Order', { timeout: 100 * 1000 }, async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    //console.log(orderId);
});

Then('Verify Order is present in the Order History Page', { timeout: 100 * 1000 }, async function () {
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});

//==========

Given('Login to Ecommerce2 application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    const userName = this.page.locator('#username');
    //const password = page.locator("[type='password']");
    const signIn = this.page.locator('#signInBtn');
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log("=========");
    console.log(await this.page.title());
    await userName.type(username);
    await this.page.locator("input#password").type(password);
    await signIn.click();

});

Then('Verify Error message is Displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});



