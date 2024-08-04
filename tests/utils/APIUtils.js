class APIUtils
{
    constructor(apiContext,loginPayLoad)
    {
        this.apiContext=apiContext;
        this.loginPayLoad=loginPayLoad;
    }

    async getToken()
    {
        const loginResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:this.loginPayLoad
            })
            const loginResponseJson=await loginResponse.json();
            token=loginResponseJson.token;
            const message=loginResponseJson.message;
            const userId=loginResponseJson.userId;    
            console.log(token);
            console.log(message);
            console.log(userId);
            return token;
    }

    async createOrder(orderPayload)
    {
        let response={};
        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:orderPayload,
                headers:{ 'authorization':this.getToken(),
                    'content-type':'application/json'
                }
            }
        )

        const orderResponseJson=await orderResponse.json();
        await console.log(orderResponseJson);
        orderID=await orderResponseJson.orders[0];
        console.log(orderID);
        return orderID;
    }
}

module.exports={APIUtils};
