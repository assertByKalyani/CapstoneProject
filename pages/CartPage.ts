import {Page} from "@playwright/test"

export class CartPage {

    constructor(private page: Page) {}

    async getProductName() {
        return await this.page.textContent('.success');   
    }
}