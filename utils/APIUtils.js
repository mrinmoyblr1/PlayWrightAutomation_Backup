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
            const token=loginResponseJson.token;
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
        response.token=await this.getToken();

        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:orderPayload,
                headers:{ 'authorization':response.token,
                    'content-type':'application/json'
                }
            }
        )

        const orderResponseJson=await orderResponse.json();
        await console.log(orderResponseJson);
        const orderID=await orderResponseJson.orders[0];
        console.log(orderID);
        response.orderID=orderID;
        return response;
    }
}

module.exports={APIUtils};
