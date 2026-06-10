import { Given, When, Then } from '@cucumber/cucumber';
import { Login } from '../page/loginPage.js';

Given('lets open the facebook portal {string}', async function (url) {
  this.loginPage = new Login(this.page); 
  await this.loginPage.open(url);
});
When('lets login with {string} and {string}', async function (username, password) {
  await this.loginPage.login(username, password)
});

Then('validate the home', async function () {
await this.loginPage.verifyHomeVisible();
});
