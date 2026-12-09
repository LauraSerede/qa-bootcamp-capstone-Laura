import { expect, Locator, Page } from '@playwright/test';

// The Toolshop home page: the product list with its search box and sort menu.
export class ProductListPage {
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly sortMenu: Locator;
  readonly productCards: Locator;

  constructor(private readonly page: Page) {
    this.searchBox = page.getByRole('textbox', { name: 'Search', exact: true });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.sortMenu = page.getByRole('combobox', { name: 'sort' });
    // Each product is a link that holds the product name as a heading.
    this.productCards = page.getByRole('link').filter({ has: page.getByRole('heading', { level: 5 }) });
  }

  async open() {
    await this.page.goto('/');
    await expect(this.productCards.first()).toBeVisible();
  }

  async search(word: string) {
    await this.searchBox.fill(word);
    await this.searchButton.click();
    await expect(this.page.getByText(`Searched for: ${word}`)).toBeVisible();
  }

  // Waits for the API to answer the new sort, instead of sleeping for a fixed time.
  async sortBy(label: string) {
    const sorted = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === '/products' && r.ok(),
    );
    await this.sortMenu.selectOption({ label });
    await sorted;
  }

  async productNames(): Promise<string[]> {
    return this.productCards.getByRole('heading', { level: 5 }).allInnerTexts();
  }

  async productPrices(): Promise<number[]> {
    const cards = await this.productCards.allInnerTexts();
    return cards.map((text) => Number(text.match(/\$(\d+(?:\.\d+)?)/)?.[1]));
  }
}
