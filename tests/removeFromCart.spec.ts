import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('Add item to the cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const productName = 'Samsung galaxy s6';
     
    await homePage.openHomePage();

    await homePage.selectProduct(productName);

    await productPage.addToCart();

    await homePage.openCart();

    const cartProduct = await cartPage.getProductName();

    expect(cartProduct).toContain(productName);

    await cartPage.deleteProduct('Samsung galaxy s6');

    await expect(
    cartPage.productLocator('Samsung galaxy s6')
    ).not.toBeVisible();
    
  });