import { test, expect, Locator, Page } from '@playwright/test';
export class DashboardPage {
    products: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
    page: Page;

    constructor(page: Page) {
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
    }

    async searchProductAddCart(productName) {
        const titles = await this.productsText.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() == productName) {
                console.log(await this.products.nth(i).locator("b").textContent());  // This is chain locator
                await this.products.nth(i).locator("text='Add To Cart'").click();       // This is chain locator
                break;
            }
        }
    }

    async navigateToCart() {
        await this.cart.click();
    }

    async navigateToOrders() {
        await this.orders.click();
    }



}

module.exports = { DashboardPage };