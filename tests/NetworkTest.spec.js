const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils');
const loginPayLoad = { userEmail: "mrinmoy.blr@gmail.com", userPassword: "Anjali@12" };  //this is JavaScript Object
const orderPayload = { orders: [{ country: "India", productOrderedId: "6581ca399fd99c85e8ee7f45" }] };

let response;
const fakePayLoadOrders = { data: [], message: "No Orders" };

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayload);
});



//====================
test('Place the Order', async ({ page }) => {
    //Like below we can set the cookies (token) to browser’s local storage.
    page.addInitScript(
        value => { window.localStorage.setItem('token', value) },
        response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",   //654662b37244490f95df2698  here we can put * as wildcard
        async route => {
            // Intercepting the Response -> API Response -> {Playwright FAKE RESPONSE} -> Browser
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);                         //Here we are converting JavaScript Object to JSON Object
            route.fulfill(
                {
                    response,
                    body,
                }
            )
        });

    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
});
