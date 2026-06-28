import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { skipIfSecurityVerification } from '../utils/securityCheck';

test.describe('Navigation', () => {
  test('Main navigation area is available', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await expect(home.navigationLinks.first()).toBeVisible();
  });

  test('Sign in entry point is available for unauthenticated users', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await skipIfSecurityVerification(page);

    await expect(home.signInButton.first()).toBeVisible();
  });
});