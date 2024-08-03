const {test, expect,request}=require('@playwright/test');
const loginPayLoad={userEmail:"mrinmoy.blr@gmail.com",userPassword:"Anjali@12"};  //this is JavaScript Object
const orderPayload={orders:[{country:"India",productOrderedId:"6581ca399fd99c85e8ee7f45"}]};


let token;
let orderID;

test.beforeAll(  async()=>
{

    const apiContext=await request.newContext();
    const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayLoad
        })

        
        expect((await loginResponse).ok()).toBeTruthy();
        const loginResponseJson=await loginResponse.json();
        token=loginResponseJson.token;
        const message=loginResponseJson.message;
        const userId=loginResponseJson.userId;

        console.log(token);
        console.log(message);
        console.log(userId);

        //

        const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:orderPayload,
                headers:{ 'authorization':token,
                    'content-type':'application/json'
                }
            }
        )

        const orderResponseJson=await orderResponse.json();
        await console.log(orderResponseJson);
        orderID=await orderResponseJson.orders[0];
        console.log(orderID);

});

test.beforeEach( ()=>
{

});


//====================


test('Client App Login', async ({page})=>
{
    //Like below we can set the cookies (token) to browser’s local storage.
    page.addInitScript(
        value => { window.localStorage.setItem('token',value)}, 
        token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rowa=await page.locator("tbody tr");
    const totalOrder=await rowa.count();
    console.log(await rowa.count());

    for(let i=0;i<totalOrder;++i){
        const rowOrderID=await rowa.nth(i).locator("th").textContent();
        if(orderID.includes(rowOrderID)){
            //await rowa.nth(i).locator("text='View'").click();
            await rowa.nth(i).locator("button").first().click();
            break;
        }
    }

    const ordrrIDDetails=await page.locator(".col-text").textContent();
    expect(orderID.includes(ordrrIDDetails)).toBeTruthy();
    //await page.pause();


});
