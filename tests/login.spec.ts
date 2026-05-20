import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../utils/testData';
import { step } from '../utils/allureUtil';

test('Valid Login Test', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await step('Open homepage', async () => {
    await homePage.openHomePage();
  });

  await step('Click login button', async () => {
    await homePage.clickLogin();
  });

  await step('Login with valid credentials', async () => {
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
  });

  await step('Verify successful login', async () => {
    await expect(
      loginPage.getLoggedInUser()
    ).toContainText('Welcome');
  });
});