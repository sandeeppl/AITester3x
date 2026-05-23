import { Page } from 'playwright';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async waitForTitle(expected: string): Promise<void> {
    await this.page.waitForFunction(
      (title) => document.title.includes(title),
      expected
    );
  }
}
