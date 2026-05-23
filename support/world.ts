import { Browser, BrowserContext, Page } from 'playwright';
import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { HomePage } from '../pages/HomePage';

export interface CustomWorld extends World {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  homePage?: HomePage;
}

export class CustomWorldImpl {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  homePage?: HomePage;

  constructor() {
    // Cucumber hooks will initialize browser and page.
  }
}

setWorldConstructor(CustomWorldImpl);
