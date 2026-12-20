/**
 * @file TestCataloguePage.ts
 * @description
 * Page Object for the Lab Test catalogue screen (`/app/lab/catalogue`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TestCataloguePage extends BasePage {
  private readonly pageHeading = "//h1[text()='Test catalogue']";
  private readonly searchInput = "//h1[text()='Test catalogue']/following::input[@placeholder='Search test name']";
  private readonly allFilterButton = "//h1[text()='Test catalogue']/following::button[starts-with(text(),'All')]";
  private readonly sameDayFilterButton = "//h1[text()='Test catalogue']/following::button[starts-with(text(),'Same day')]";
  private readonly within3DaysFilterButton = "//h1[text()='Test catalogue']/following::button[starts-with(text(),'Within 3 days')]";
  private readonly moreThan3DaysFilterButton = "//h1[text()='Test catalogue']/following::button[starts-with(text(),'More than 3 days')]";
  private readonly tableRows = "//h1[text()='Test catalogue']/following::table//tbody//tr";

  private readonly testRowByContainsTemplate = "//h1[text()='Test catalogue']/following::table//tbody//tr[contains(.,'{0}')]";

  private readonly waitForPageLog = 'Waiting for Test catalogue heading to be visible';
  private readonly enterSearchLog = 'Entering test name search query';
  private readonly clickAllFilterLog = 'Clicking All tests filter';
  private readonly clickSameDayFilterLog = 'Clicking Same day filter';
  private readonly clickWithin3DaysFilterLog = 'Clicking Within 3 days filter';
  private readonly clickMoreThan3DaysFilterLog = 'Clicking More than 3 days filter';
  private readonly countTestsLog = 'Counting tests in Test catalogue table';
  private readonly verifyTestVisibleLog = 'Verifying test record visibility in Test catalogue';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async enterSearch(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchInput, query, this.enterSearchLog);
  }

  async clickAllFilter(): Promise<void> {
    await this.clickOnElement(this.allFilterButton, this.clickAllFilterLog);
  }

  async clickSameDayFilter(): Promise<void> {
    await this.clickOnElement(this.sameDayFilterButton, this.clickSameDayFilterLog);
  }

  async clickWithin3DaysFilter(): Promise<void> {
    await this.clickOnElement(this.within3DaysFilterButton, this.clickWithin3DaysFilterLog);
  }

  async clickMoreThan3DaysFilter(): Promise<void> {
    await this.clickOnElement(this.moreThan3DaysFilterButton, this.clickMoreThan3DaysFilterLog);
  }

  async getTestCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countTestsLog);
  }

  async isTestVisible(testName: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.testRowByContainsTemplate, testName, this.verifyTestVisibleLog);
  }
}
