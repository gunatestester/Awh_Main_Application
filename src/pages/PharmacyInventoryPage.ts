/**
 * @file PharmacyInventoryPage.ts
 * @description
 * Page Object for the Pharmacy inventory screen (`/app/duty-doctor/pharmacy-inventory`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PharmacyInventoryPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Pharmacy inventory']";
  private readonly searchInput = "//h1[text()='Pharmacy inventory']/following::input[@placeholder='Search medicine or generic name']";
  private readonly clearFiltersButton = "//h2[text()='Stock list']/ancestor::header//button[text()='Clear filters']";
  private readonly tableRows = "//h2[text()='Stock list']/following::table//tbody//tr";

  private readonly itemRowByContainsTemplate = "//h2[text()='Stock list']/following::table//tbody//tr[contains(.,'{0}')]";

  private readonly waitForPageLog = 'Waiting for Pharmacy inventory heading to be visible';
  private readonly enterSearchLog = 'Entering medicine or generic name search query';
  private readonly clickClearFiltersLog = 'Clicking Clear filters button';
  private readonly countStockRowsLog = 'Counting stock list rows';
  private readonly verifyItemVisibleLog = 'Verifying pharmacy stock item visibility';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async enterSearch(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchInput, query, this.enterSearchLog);
  }

  async clickClearFilters(): Promise<void> {
    await this.clickOnElement(this.clearFiltersButton, this.clickClearFiltersLog);
  }

  async getStockRowCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countStockRowsLog);
  }

  async isStockItemVisible(itemName: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.itemRowByContainsTemplate, itemName, this.verifyItemVisibleLog);
  }
}
