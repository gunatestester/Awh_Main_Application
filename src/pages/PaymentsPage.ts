/**
 * @file PaymentsPage.ts
 * @description
 * Page Object for the Lab Payments screen (`/app/lab/payments`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PaymentsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Payments']";
  private readonly exportButton = "//h1[text()='Payments']/following::button[text()='Export']";
  private readonly transactionsTab = "//h1[text()='Payments']/following::button[text()='Transactions']";
  private readonly patientWiseLedgerTab = "//h1[text()='Payments']/following::button[text()='Patient-wise ledger']";
  private readonly collectionReportTab = "//h1[text()='Payments']/following::button[text()='Collection report']";

  private readonly waitForPageLog = 'Waiting for Payments heading to be visible';
  private readonly clickExportLog = 'Clicking Export button on Payments page';
  private readonly clickTransactionsTabLog = 'Clicking Transactions tab';
  private readonly clickPatientWiseLedgerTabLog = 'Clicking Patient-wise ledger tab';
  private readonly clickCollectionReportTabLog = 'Clicking Collection report tab';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickExport(): Promise<void> {
    await this.clickOnElement(this.exportButton, this.clickExportLog);
  }

  async clickTransactionsTab(): Promise<void> {
    await this.clickOnElement(this.transactionsTab, this.clickTransactionsTabLog);
  }

  async clickPatientWiseLedgerTab(): Promise<void> {
    await this.clickOnElement(this.patientWiseLedgerTab, this.clickPatientWiseLedgerTabLog);
  }

  async clickCollectionReportTab(): Promise<void> {
    await this.clickOnElement(this.collectionReportTab, this.clickCollectionReportTabLog);
  }
}
