import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly url = 'https://example.com';

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await super.goto(this.url);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
