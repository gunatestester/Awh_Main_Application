/**
 * @file AnalyticsPage.ts
 * @description
 * Page Object for the Lab Analytics screen (`/app/lab/analytics`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AnalyticsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Analytics']";
  private readonly exportButton = "//h1[text()='Analytics']/following::button[text()='Export']";
  private readonly testAnalyticsTab = "//h1[text()='Analytics']/following::button[text()='Test analytics']";
  private readonly revenueAnalyticsTab = "//h1[text()='Analytics']/following::button[text()='Revenue analytics']";
  private readonly aiInsightsTab = "//h1[text()='Analytics']/following::button[text()='AI insights']";
  private readonly seeThemButton = "//h1[text()='Analytics']/following::button[text()='See them']";

  private readonly waitForPageLog = 'Waiting for Analytics heading to be visible';
  private readonly clickExportLog = 'Clicking Export button on Analytics page';
  private readonly clickTestAnalyticsTabLog = 'Clicking Test analytics tab';
  private readonly clickRevenueAnalyticsTabLog = 'Clicking Revenue analytics tab';
  private readonly clickAiInsightsTabLog = 'Clicking AI insights tab on Analytics page';
  private readonly clickSeeThemLog = 'Clicking See them button on Analytics page';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickExport(): Promise<void> {
    await this.clickOnElement(this.exportButton, this.clickExportLog);
  }

  async clickTestAnalyticsTab(): Promise<void> {
    await this.clickOnElement(this.testAnalyticsTab, this.clickTestAnalyticsTabLog);
  }

  async clickRevenueAnalyticsTab(): Promise<void> {
    await this.clickOnElement(this.revenueAnalyticsTab, this.clickRevenueAnalyticsTabLog);
  }

  async clickAiInsightsTab(): Promise<void> {
    await this.clickOnElement(this.aiInsightsTab, this.clickAiInsightsTabLog);
  }

  async clickSeeThem(): Promise<void> {
    await this.clickOnElement(this.seeThemButton, this.clickSeeThemLog);
  }
}
