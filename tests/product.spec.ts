import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { skipIfSecurityVerification } from '../utils/securityCheck';

test.describe('Product discovery', () => {
  test('Product links are visible on homepage', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await expect(home.productLinks.first()).toBeVisible();
  });

  test('User can open a product detail page from homepage', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await home.openFirstProduct();

    await expect(page).toHaveURL(/\/products\//i);
    await expect(page.locator('body')).toBeVisible();
  });
});