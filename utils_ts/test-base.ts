import { test as baseTest } from '@playwright/test';
interface TestDataForOrder {
    userName: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>({
    testDataForOrder: {
        userName: "mrinmoy.blr@gmail.com",
        password: "Anjali@12",
        productName: "ZARA COAT 3"
    }
})