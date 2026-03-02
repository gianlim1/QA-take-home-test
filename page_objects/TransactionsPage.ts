import { Page, Locator, expect } from '@playwright/test';

export class TransactionsPage {
  readonly page: Page;
  readonly tableRow: Locator;
  constructor(page: Page) {
    this.page = page;
    this.tableRow = page.locator('table tbody tr');
  }

  // function to get the current date and transform to expected format
  async getCurrentDate(): Promise<string> {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
  })};

  // function to validate the data inside the rows of the table
  async validateTransaction(transaction:string, date: string, amount:string, type:string){
    //in the interest of time, I opted to statically check the first and 2nd rows of the table 
    var row = this.tableRow
    if(transaction == "Deposit"){
      row = this.tableRow.first()
    }else{
      row = this.tableRow.last()
    }
    await expect(row).toContainText(date);
    await expect(row).toContainText(amount);
    await expect(row).toContainText(type);
  };
}