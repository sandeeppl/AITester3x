import { Given, Then } from '@cucumber/cucumber';
import { HomePage } from '../pages/HomePage';
import { CustomWorld } from '../support/world';

Given('I open the homepage', async function (this: CustomWorld) {
  this.homePage = new HomePage(this.page);
  await this.homePage.goto();
});

Then('the page title contains {string}', async function (this: CustomWorld, expectedTitle: string) {
  const title = await this.homePage!.getTitle();
  if (!title.includes(expectedTitle)) {
    throw new Error(`Expected title to contain '${expectedTitle}', but got '${title}'`);
  }
});
