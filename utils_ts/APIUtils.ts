export class APIUtils {
    apiContext: any;
    loginPayLoad: string;

    constructor(apiContext: any, loginPayLoad: string) {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    async getToken() {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayLoad
            })
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        const message = loginResponseJson.message;
        const userId = loginResponseJson.userId;
        console.log(token);
        console.log(message);
        console.log(userId);
        return token;
    }

    async createOrder(orderPayload: string) {
        let response = { token: String, orderID: String };


        response.token = await this.getToken();

        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    'authorization': response.token,
                    'content-type': 'application/json'
                }
            }
        )

        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderID = await orderResponseJson.orders[0];
        console.log(orderID);
        response.orderID = orderID;
        return response;
    }
}

module.exports = { APIUtils };
