const {test, expect}=require('@playwright/test');

test('Browser Context-Validating Error Login', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("mrinmoy.blr@gmail.com");
    await page.locator("#userPassword").fill("Anjali@12");
    await page.locator("[value='Login']").click();

    // two wait mechanisms
   await page.waitForLoadState('networkidle');
    // await page.locator(".card-body b").first().waitFor(); 

    
    // console.log("============");
    // const firstItam=await page.locator("card-body b").first().textContent();    
    // console.log(firstItam);
    // console.log("============");

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    console.log(titles);

});
