import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly customerLoginButton: Locator;
  readonly home: Locator;
  readonly bankManagerLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.customerLoginButton = page.locator('[ng-click="customer()"]');
    this.home = page.locator('[ng-click="home()"]');
    this.bankManagerLoginButton = page.locator('[ng-click="manager()"]');
  }

    async clickCustomerLoginButton() {
      await expect(this.customerLoginButton).toBeVisible();
      await this.customerLoginButton.click();
    }

    async clickHomeButton() {
      await expect(this.home).toBeVisible();
      await this.home.click();
    }

    async clickBankManagerLoginButton() {
      await expect(this.bankManagerLoginButton).toBeVisible();
      await this.bankManagerLoginButton.click();
    }
  
}