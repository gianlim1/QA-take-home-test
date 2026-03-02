import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeUser: Locator;
  readonly transactionsButton: Locator;
  readonly depositButton: Locator;
  readonly withdrawButton: Locator;
  readonly amountField: Locator;
  readonly depositForm: Locator;
  readonly withdrawForm: Locator;
  readonly submitDepositButton: Locator;
  readonly submitWithdrawButton: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeUser = page.locator('.fontBig');
    this.transactionsButton = page.locator('[ng-click="transactions()"]');
    this.depositButton = page.locator('[ng-click="deposit()"]');
    this.withdrawButton = page.locator('[ng-click="withdrawl()"]');
    this.amountField = page.locator('[ng-model="amount"]');
    this.depositForm = page.locator('form[ng-submit="deposit()"]');
    this.withdrawForm = page.locator('form[ng-submit="withdrawl()"]');
    this.submitDepositButton = this.depositForm.getByRole('button', { name: 'Deposit' });
    this.submitWithdrawButton = this.withdrawForm.getByRole('button', { name: 'Withdraw' });
    this.message = page.locator('[ng-show="message"]');
  }

  // ===== Actions =====

  async clickTransactions() {
    await expect(this.transactionsButton).toBeVisible();
    await this.transactionsButton.click();
  }

  async clickDeposit() {
    await expect(this.depositButton).toBeVisible();
    await this.depositButton.click();
    await this.page.waitForTimeout(1000);
  }

  async clickWithdraw() {
    await expect(this.withdrawButton).toBeVisible();
    await this.withdrawButton.click();
    await this.page.waitForTimeout(1000);
  }

  async inputAmount(amount:string){
    await expect(this.amountField).toBeVisible();
    await this.amountField.type(amount);
  }
  
  async confirmDeposit(){
    await expect(this.submitDepositButton).toBeVisible();
    await this.submitDepositButton.click();
  }

  async confirmWithdraw(){
    await expect(this.submitWithdrawButton).toBeVisible();
    await this.submitWithdrawButton.click();
  }

  async getMessage(): Promise<string> {
    await expect(this.message).toBeVisible();
    return (await this.message.innerText()) ?? '';
  }

  async depositAmount(amount:string){
    await this.inputAmount(amount);
    await this.confirmDeposit();
    await this.page.waitForTimeout(1000);
    const expectedMessage = await this.getMessage();
    await expect(expectedMessage).toBe("Deposit Successful")
  }  

  async withdrawAmount(amount:string){
    await this.inputAmount(amount);
    await this.confirmWithdraw();
    await this.page.waitForTimeout(1000);
    const expectedMessage = await this.getMessage();
    await expect(expectedMessage).toBe("Transaction successful")
  }  
}