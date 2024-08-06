const {test, expect,request}=require('@playwright/test');
const {APIUtils}=require('./utils/APIUtils');
const loginPayLoad={userEmail:"mrinmoy.blr@gmail.com",userPassword:"Anjali@12"};  //this is JavaScript Object
const orderPayload={orders:[{country:"India",productOrderedId:"6581ca399fd99c85e8ee7f45"}]};

let response;

test.beforeAll(  async()=>
{
    const apiContext=await request.newContext();
    const apiUtils=new APIUtils(apiContext,loginPayLoad);
    response=await apiUtils.createOrder(orderPayload);
    console.log("=======dddd=======");
});



//====================
test('Place the Order', async ({page})=>
{
    //Like below we can set the cookies (token) to browser’s local storage.
    page.addInitScript(
        value => { window.localStorage.setItem('token',value)}, 
        response.token);


    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rowa=await page.locator("tbody tr");
    const totalOrder=await rowa.count();
    console.log(await rowa.count());

    for(let i=0;i<totalOrder;++i){
        const rowOrderID=await rowa.nth(i).locator("th").textContent();
        if(response.orderID.includes(rowOrderID)){
            //await rowa.nth(i).locator("text='View'").click();
            await rowa.nth(i).locator("button").first().click();
            break;
        }
    }

    const ordrrIDDetails=await page.locator(".col-text").textContent();
    expect(response.orderID.includes(ordrrIDDetails)).toBeTruthy();
    //await page.pause();


});
