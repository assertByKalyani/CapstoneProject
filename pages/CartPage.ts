import {Page} from "@playwright/test"

export class CartPage {

    constructor(private page: Page) {}

    productLocator(productName: string) {
        return this.page.locator(`text=${productName}`);
    }

    deleteLocator(productName: string) {
        return this.page.locator(
            `//tr[td[text()='${productName}']]//a[text()='Delete']`
        );
    }

    async deleteProduct(productName: string) {
        await this.deleteLocator(productName).click();
    }

    async getProductName() {
        return await this.page.textContent('.success');   
    }

    async getTotalAmount() {
        return await this.page.textContent('#totalp');
    }
}