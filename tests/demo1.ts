import { expect, type Locator, type Page } from '@playwright/test';

let message1: string = "Hello";
message1 = "bye";
console.log(message1);

let age1: number = 20;
console.log(age1);

let isActiveOn: boolean = false;
let numbers1: number[] = [1, 2, 3];
let data: any = "This could be any data type";
data = 42;
data = "New String";
console.log(data);

function add(a: number, b: number): number {
    return a + b;
}
add(3, 4);
console.log(add(3, 4));

let user: { name: string, age: number, location: string } = { name: "Bob", age: 34, location: "NJ" };
user.location = "DE";

class CartPage {
//     page: Page;
//     cartProducts: Locator;

//     constructor(page: any) {
//         this.page = page;
//         this.cartProducts = page.locator("div li").first();
//         this.productsText = page.locator(".card-body b");
//         this.cart = page.locator("[routerlink*='cart']");
//         this.orders = page.locator("button[routerlink*='myorders']");
//         this.checkout = page.locator("text=Checkout");

//     }
// }



