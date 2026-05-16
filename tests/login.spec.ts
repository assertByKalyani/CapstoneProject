import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../utils/testData';

test('Valid Login Test', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await allure.step('Open homepage', async () => {
    await homePage.openHomePage();
  });

  await allure.step('Click login button', async () => {
    await homePage.clickLogin();
  });

  await allure.step('Login with valid credentials', async () => {
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
  });

  await allure.step('Verify successful login', async () => {
    await expect(
      loginPage.getLoggedInUser()
    ).toContainText('Welcome');
  });
});