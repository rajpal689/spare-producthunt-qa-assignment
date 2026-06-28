import type { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly body: Locator;
  readonly searchInput: Locator;
  readonly signInButton: Locator;
  readonly productLinks: Locator;
  readonly navigationLinks: Locator;

  constructor(page: Page) {
    this.page = page;

    this.logo = page.getByRole('link', { name: /Product Hunt/i }).first();
    this.body = page.locator('body');
    this.searchInput = page.getByPlaceholder(/search/i);
    this.signInButton = page.getByRole('link', { name: /sign in/i }).or(
      page.getByRole('button', { name: /sign in/i })
    );
    this.productLinks = page.locator('a[href*="/products/"]');
    this.navigationLinks = page.locator('nav a, header a');
  }

  async open() {
    await this.page.goto('/', {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });
  }

  async searchFor(keyword: string) {
    await this.searchInput.click();
    await this.searchInput.fill(keyword);
    await this.page.keyboard.press('Enter');
  }

  async openFirstProduct() {
    await this.productLinks.first().click();
  }
}