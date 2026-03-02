import { test, expect } from '@playwright/test';
import {LoginPage} from '../page_objects/LoginPage'
import {CustomerLoginPage} from '../page_objects/CustomerLoginPage'
import {DashboardPage} from '../page_objects/DashboardPage'
import {TransactionsPage} from '../page_objects/TransactionsPage'


// added a beforeAll block so that every test start after Harry Potter is logged in
test.beforeEach(async ({ page }) => {
    // created instances of revelant page objects
  const loginPage = new LoginPage(page);
  const customerLoginPage = new CustomerLoginPage(page);

  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');

  await loginPage.clickCustomerLoginButton();
  await customerLoginPage.loginAsCustomer('Harry Potter');

  // take screenshot after successful login 
  await page.screenshot({
      path: `screenshots/loginView.png`,
      fullPage: true
    });
});

test('Should be able to deposit 100 to the account.', async ({ page }) => {
  // created instances of revelant page objects
  const dashboardPage = new DashboardPage(page);
  const transactionsPage = new TransactionsPage(page);

  //initialize relevant data for consumption and assertion
  const dateToday = await transactionsPage.getCurrentDate();
  const depositAmount = "100";

   // perform deposit
  await dashboardPage.clickDeposit();
  await dashboardPage.depositAmount(depositAmount);

  // take screenshot after successful deposit 
  await page.screenshot({
      path: `screenshots/depositView.png`,
      fullPage: true
  });

   // navigate to transactions page and validate the data
  await dashboardPage.clickTransactions();
  await transactionsPage.validateTransaction("Deposit", dateToday, depositAmount, "Credit");

  // take screenshot after successful validation of transaction list 
  await page.screenshot({
      path: `screenshots/transactionsView-Deposit.png`,
      fullPage: true
  });
});

test('Should be able to withdraw 50 to the account.', async ({ page }) => {
    // created instances of revelant page objects
  const dashboardPage = new DashboardPage(page);
  const transactionsPage = new TransactionsPage(page);

  //initialize relevant data for consumption and assertion
  const dateToday = await transactionsPage.getCurrentDate();
  const depositAmount = "100";
  const withdrawAmount = "50";

  // perform a deposit first so that user can withdraw
  await dashboardPage.clickDeposit();
  await dashboardPage.depositAmount(depositAmount);

  // perform withdrawal
  await dashboardPage.clickWithdraw();
  await dashboardPage.withdrawAmount(withdrawAmount);

  // take screenshot after successful withdrawal 
  await page.screenshot({
      path: `screenshots/withdrawView.png`,
      fullPage: true
  });

  // navigate to transactions page and validate the data
  await dashboardPage.clickTransactions();
  await transactionsPage.validateTransaction("Withdraw", dateToday, withdrawAmount, "Debit");

  // take screenshot after successful validation of transaction list 
  await page.screenshot({
      path: `screenshots/transactionsView-Withdraw.png`,
      fullPage: true
  });
});

test('Should be show error message on invalid inputs', async ({ page }) => {
  // created instances of revelant page objects
  const dashboardPage = new DashboardPage(page);
  const transactionsPage = new TransactionsPage(page);

  //initialize relevant data for consumption and assertion
  const dateToday = await transactionsPage.getCurrentDate();
  const depositAmount = "100";

   // leave the field blank
  await dashboardPage.clickDeposit();
  await dashboardPage.confirmDeposit();
  var validationMessage = await dashboardPage.amountField.evaluate((el: HTMLInputElement) => el.validationMessage);
  await expect(validationMessage).toBe("Please fill out this field.");

   // enter characters
  await dashboardPage.clickDeposit();
  await dashboardPage.inputAmount('hello');
  await dashboardPage.confirmDeposit();
  validationMessage = await dashboardPage.amountField.evaluate((el: HTMLInputElement) => el.validationMessage);
  await expect(validationMessage).toBe("Please enter a number.");
});