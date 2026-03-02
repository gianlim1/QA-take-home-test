import { Page, Locator, expect } from '@playwright/test';

export class CustomerLoginPage {
  readonly page: Page;
  readonly form: Locator;
  readonly customerDropdown: Locator;
  readonly loginButton: Locator;
  readonly welcomeText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.form = page.locator('form[name="myForm"]');
    this.customerDropdown = page.locator('[ng-model="custId"]');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.welcomeText = page.locator('span.fontBig.ng-binding');
  }

  async selectCustomerByName(name: string) {
    await this.customerDropdown.selectOption({ label: name });
  }

  async clickLogin() {
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async loginAsCustomer(name: string) {
    await this.selectCustomerByName(name);
    await this.clickLogin();
    await expect(this.welcomeText).toBeVisible();
    await expect(this.welcomeText).toHaveText(name);
  }
}