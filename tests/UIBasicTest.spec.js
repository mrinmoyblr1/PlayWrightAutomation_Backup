const { test, expect } = require('@playwright/test');
const { request } = require('http');
const { text } = require('stream/consumers');

test('Context PlayWright Test', async ({ browser }) => {
    // chrome - plugins / cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://apple.com");
    //await page.pause();
    console.log(await page.title());

});

test('@Web Browser Context-Validating Error Login', async ({ browser }) => {
    const context=await browser.newContext();
    const page=await context.newPage();
    //await page.route('**/*.css', route => route.abort());
    //await page.route('**/*.{jpg,jpeg,png}', route => route.abort());
    const userName = page.locator('#username');
    const password = page.locator("[type='password']");
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator(".card-body a");

    page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(), response.status()));



    await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");    
    console.log(await page.title());
    //await expect(page).toHaveTitle("Google");

    // css, xPath
    await userName.type("rahulshetty");
    //await page.locator('#password').type("learning");
    await password.fill("learning");
    // await page.locator('#terms').click();
    await signIn.click();
    // console.log(await page.title());  

    // wait untill this locator is showen in this page
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await userName.fill(""); // It will delete the pre exist values from the Text Box
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await signIn.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

    //console.log(await cardTitles.first().textContent());
    //console.log(await cardTitles.nth(1).textContent());
    //console.log(await cardTitles.last().textContent());
    //await page.pause();
    const allTitle = await cardTitles.allTextContents();    // allTextContents() will not wait for any loading but textContent() will wait 
    console.log(allTitle);

});


test('@Web UI Controls', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    const userName = page.locator('#username');
    //const password=page.locator("[type='password']");
    const signIn = page.locator('#signInBtn');
    const dropdown = page.locator("select.form-control");
    const documentLink = page.locator("[href*='documents-request']");


    await dropdown.selectOption("consult");

    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    console.log(await page.locator(".radiotextsty").last().isChecked());

    await page.locator("#terms").click();
    expect(await page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    console.log("Next line Please...");
    //expect(await page.locator("#terms").isChecked()).toBeTruthy();
    await expect(documentLink).toHaveAttribute("class", "blinkingText");



});

test('Chield Windows Handling', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'), // Listen for any new page
        documentLink.click(),
    ]) // New page is opening

    const text = await newPage.locator(".red").textContent();
    console.log(text);

    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    await page.locator('#username').fill(domain);


    //await page.pause();
    // New Commit 001

});




