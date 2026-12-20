/**
 * @file PatientQueuePage.ts
 * @description
 * Page Object for the Lab Patient queue screen (`/app/lab/queue`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PatientQueuePage extends BasePage {
  private readonly pageHeading = "//h1[text()='Patient queue']";
  private readonly searchInput = "//h1[text()='Patient queue']/following::input[@placeholder='Name, phone, patient ID or test']";
  private readonly tableRows = "//h2[text()='Tests, samples & reports']/following::table//tbody//tr";

  private readonly patientCardByContainsTemplate = "//h2[contains(text(),'All open patients')]/following::button[contains(.,'{0}')]";
  private readonly testRowActionByContainsTemplate = "//h2[text()='Tests, samples & reports']/following::table//tbody//tr[contains(.,'{0}')]//button[text()='{1}']";

  private readonly waitForPageLog = 'Waiting for Patient queue heading to be visible';
  private readonly enterSearchLog = 'Entering patient queue search query';
  private readonly selectPatientCardLog = 'Selecting patient card in queue';
  private readonly clickTestActionLog = 'Clicking action button on test row';
  private readonly countTestsLog = 'Counting tests in selected patient queue';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async enterSearch(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchInput, query, this.enterSearchLog);
  }

  async selectPatient(patientNameOrId: string): Promise<void> {
    await this.clickDynamicRecordAction(this.patientCardByContainsTemplate, this.selectPatientCardLog, patientNameOrId);
  }

  async clickTestRowAction(testName: string, actionLabel: string): Promise<void> {
    await this.clickDynamicRecordAction(this.testRowActionByContainsTemplate, this.clickTestActionLog, testName, actionLabel);
  }

  async getTestRowCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countTestsLog);
  }
}
