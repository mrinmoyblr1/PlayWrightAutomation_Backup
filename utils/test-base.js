const base = require('@playwright/test');

exports.customtest = base.test.extend({  //here base is from above main fixture base
    testDataForOrder: {
        userName: "mrinmoy.blr@gmail.com",
        password: "Anjali@12",
        productName: "ZARA COAT 3"
    }
})