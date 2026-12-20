/**
 * @file ReportsEmrPage.ts
 * @description
 * Page Object for the Lab Reports in EMR screen (`/app/lab/reports`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ReportsEmrPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Reports in EMR']";
  private readonly todayFilterButton = "//h1[text()='Reports in EMR']/following::button[text()='Today']";
  private readonly last7DaysFilterButton = "//h1[text()='Reports in EMR']/following::button[text()='Last 7 days']";
  private readonly allFilterButton = "//h1[text()='Reports in EMR']/following::button[text()='All']";
  private readonly tableRows = "//h2[text()='Reports']/following::table//tbody//tr";

  private readonly rowActionByContainsTemplate = "//h1[text()='Reports in EMR']/following::table//tbody//tr[contains(.,'{0}')]//button[text()='{1}']";

  private readonly waitForPageLog = 'Waiting for Reports in EMR heading to be visible';
  private readonly clickTodayFilterLog = 'Clicking Today filter on Reports in EMR';
  private readonly clickLast7DaysFilterLog = 'Clicking Last 7 days filter on Reports in EMR';
  private readonly clickAllFilterLog = 'Clicking All filter on Reports in EMR';
  private readonly clickRowActionLog = 'Clicking action button on EMR report row';
  private readonly countRowsLog = 'Counting EMR report rows';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickTodayFilter(): Promise<void> {
    await this.clickOnElement(this.todayFilterButton, this.clickTodayFilterLog);
  }

  async clickLast7DaysFilter(): Promise<void> {
    await this.clickOnElement(this.last7DaysFilterButton, this.clickLast7DaysFilterLog);
  }

  async clickAllFilter(): Promise<void> {
    await this.clickOnElement(this.allFilterButton, this.clickAllFilterLog);
  }

  async clickReportAction(patientOrTest: string, actionLabel: string): Promise<void> {
    await this.clickDynamicRecordAction(this.rowActionByContainsTemplate, this.clickRowActionLog, patientOrTest, actionLabel);
  }

  async getReportCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countRowsLog);
  }
}
