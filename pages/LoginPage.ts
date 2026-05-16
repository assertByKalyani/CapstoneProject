import { Page, Locator } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async login(username: string, password: string) {

    await this.page.fill('#loginusername', username);

    await this.page.fill('#loginpassword', password);

    await this.page.click("button[onclick='logIn()']");
  }
  getLoggedInUser(): Locator {
    return this.page.locator('#nameofuser');
  }
}