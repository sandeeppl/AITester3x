import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, type LaunchOptions } from 'playwright';
import { CustomWorld } from './world';

setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
  const launchOptions: LaunchOptions = {
    headless: true,
  };

  if (process.env.BROWSER_CHANNEL?.trim()) {
    launchOptions.channel = process.env.BROWSER_CHANNEL.trim() as any;
  }

  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  }

  this.browser = await chromium.launch(launchOptions);
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});
