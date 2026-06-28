import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { skipIfSecurityVerification } from '../utils/securityCheck';

test.describe('Search', () => {
  test('User can search with a valid keyword', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await home.searchFor('AI');

    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('body')).toContainText(/AI|Product|Search/i);
  });

  test('Search input accepts blank spaces without breaking the page', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await home.searchFor('   ');

    await expect(page.locator('body')).toBeVisible();
  });
});