import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async openHomePage() {
    await this.page.goto('/');
  }

  async clickLogin() {
    await this.page.click('#login2');
  }
}