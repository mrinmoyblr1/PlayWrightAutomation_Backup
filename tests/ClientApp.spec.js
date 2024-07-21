const {test, expect}=require('@playwright/test');

test('Browser Context-Validating Error Login', async ({page})=>
{

    const productName="ZARA COAT 3";

    const products=page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("mrinmoy.blr@gmail.com");
    await page.locator("#userPassword").fill("Anjali@12");
    await page.locator("[value='Login']").click();

    // two wait mechanisms
   await page.waitForLoadState('networkidle');
    // await page.locator(".card-body b").first().waitFor(); 

    // const firstItam=await page.locator("card-body b").first().textContent();    
    // console.log(firstItam);

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count=await products.count();
    for(let i=0;i<count;i++)
    {
        if(await products.nth(i).locator("b").textContent()==productName)
        {
            console.log(await products.nth(i).locator("b").textContent());  // This is chain locator
            await products.nth(i).locator("text='Add To Cart'").click();       // This is chain locator
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();


    
    await page.pause();




    


});
