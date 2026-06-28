import { test } from '@playwright/test';
import type { Page } from '@playwright/test';

export async function skipIfSecurityVerification(page: Page) {
  const title = await page.title();

  const bodyText = await page
    .locator('body')
    .innerText({ timeout: 5000 })
    .catch(() => '');

  const pageContent = `${title} ${bodyText}`;

  const isSecurityVerification =
    /Just a moment/i.test(pageContent) ||
    /security verification/i.test(pageContent) ||
    /verify you are human/i.test(pageContent) ||
    /Cloudflare/i.test(pageContent);

  test.skip(
    isSecurityVerification,
    'Product Hunt displayed Cloudflare security verification on the live site. Not bypassing it as per ethical testing boundaries.'
  );
}