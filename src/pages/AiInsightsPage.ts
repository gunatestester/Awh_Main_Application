/**
 * @file AiInsightsPage.ts
 * @description
 * Page Object for the AI insights screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AiInsightsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='AI insights']";
  private readonly rolledUpInsightsTab = "//h1[text()='AI insights']/following::button[text()='Rolled-up insights']";
  private readonly billingAnomaliesTab = "//h1[text()='AI insights']/following::button[text()='Billing anomalies']";
  private readonly capacityForecastTab = "//h1[text()='AI insights']/following::button[text()='Capacity forecast']";
  private readonly staffingGapPredictionTab = "//h1[text()='AI insights']/following::button[text()='Staffing gap prediction']";
  private readonly addMorningCoverButton = "//h2[text()='Late check-ins are rising']/following::button[text()='Add morning cover']";
  private readonly reviewBayAStockButton = "//h2[text()='Dressings repeated on the same day']/following::button[text()='Review bay A stock']";
  private readonly rebalanceRosterButton = "//h2[text()='Consult load is uneven']/following::button[text()='Rebalance roster']";
  private readonly setFourPmCutoffButton = "//h2[text()='Reports are running late']/following::button[text()='Set a 4 PM cutoff']";
  private readonly dismissButton = "//h2[text()='Late check-ins are rising']/following::button[text()='Add morning cover']/parent::*//button[text()='Dismiss']";
  private readonly whyButton = "//h2[text()='Late check-ins are rising']/following::button[text()='Add morning cover']/parent::*//button[text()='Why?']";

  private readonly waitForPageLog = 'Waiting for AI insights heading to be visible';
  private readonly clickRolledUpInsightsLog = 'Clicking Rolled-up insights tab';
  private readonly clickBillingAnomaliesLog = 'Clicking Billing anomalies tab';
  private readonly clickCapacityForecastLog = 'Clicking Capacity forecast tab';
  private readonly clickStaffingGapPredictionLog = 'Clicking Staffing gap prediction tab';
  private readonly clickAddMorningCoverLog = 'Clicking Add morning cover button';
  private readonly clickReviewBayAStockLog = 'Clicking Review bay A stock button';
  private readonly clickRebalanceRosterLog = 'Clicking Rebalance roster button';
  private readonly clickSetFourPmCutoffLog = 'Clicking Set a 4 PM cutoff button';
  private readonly clickDismissLog = 'Clicking Dismiss insight button';
  private readonly clickWhyLog = 'Clicking Why insight button';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickRolledUpInsightsTab(): Promise<void> {
    await this.clickOnElement(this.rolledUpInsightsTab, this.clickRolledUpInsightsLog);
  }

  async clickBillingAnomaliesTab(): Promise<void> {
    await this.clickOnElement(this.billingAnomaliesTab, this.clickBillingAnomaliesLog);
  }

  async clickCapacityForecastTab(): Promise<void> {
    await this.clickOnElement(this.capacityForecastTab, this.clickCapacityForecastLog);
  }

  async clickStaffingGapPredictionTab(): Promise<void> {
    await this.clickOnElement(this.staffingGapPredictionTab, this.clickStaffingGapPredictionLog);
  }

  async clickAddMorningCover(): Promise<void> {
    await this.clickOnElement(this.addMorningCoverButton, this.clickAddMorningCoverLog);
  }

  async clickReviewBayAStock(): Promise<void> {
    await this.clickOnElement(this.reviewBayAStockButton, this.clickReviewBayAStockLog);
  }

  async clickRebalanceRoster(): Promise<void> {
    await this.clickOnElement(this.rebalanceRosterButton, this.clickRebalanceRosterLog);
  }

  async clickSetFourPmCutoff(): Promise<void> {
    await this.clickOnElement(this.setFourPmCutoffButton, this.clickSetFourPmCutoffLog);
  }

  async clickDismiss(): Promise<void> {
    await this.clickOnElement(this.dismissButton, this.clickDismissLog);
  }

  async clickWhy(): Promise<void> {
    await this.clickOnElement(this.whyButton, this.clickWhyLog);
  }
}
