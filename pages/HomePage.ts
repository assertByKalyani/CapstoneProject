import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async openHomePage() {
    await this.page.goto('/');
  }

  async clickLogin() {
    await this.page.click('#login2');
  }

  async selectProduct(productName: string){
    await this.page.click(`//a[text()='${productName}']`);
    }
  
  async openCart() {
     await this.page.click('#cartur');
  }  
}