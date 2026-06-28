import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { skipIfSecurityVerification } from '../utils/securityCheck';

test.describe('Homepage', () => {
  test('Homepage loads successfully', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await expect(page).toHaveTitle(/Product Hunt/i);
    await expect(home.body).toBeVisible();
  });

  test('Product Hunt logo is visible', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await expect(home.logo).toBeVisible();
  });
});