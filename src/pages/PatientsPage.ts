/**
 * @file PatientsPage.ts
 * @description
 * Page Object for the Patient’s List screen (`/app/patients`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PatientsPage extends BasePage {
  private readonly pageHeading = "//h1[contains(text(),'Patient')]";
  private readonly searchInput = "//h1[contains(text(),'Patient')]/following::input[@placeholder='Search by name, phone or patient ID']";
  private readonly previousButton = "//h1[contains(text(),'Patient')]/following::button[text()='Previous']";
  private readonly nextButton = "//h1[contains(text(),'Patient')]/following::button[text()='Next']";
  private readonly tableRows = "//h1[contains(text(),'Patient')]/following::table//tbody//tr";

  private readonly patientRowByContainsTemplate = "//h1[contains(text(),'Patient')]/following::table//tbody//tr[contains(.,'{0}')]";

  private readonly waitForPageLog = 'Waiting for Patients list heading to be visible';
  private readonly enterSearchLog = 'Entering patient search query';
  private readonly clickPreviousLog = 'Clicking Previous page button';
  private readonly clickNextLog = 'Clicking Next page button';
  private readonly countPatientsLog = 'Counting patient rows in table';
  private readonly verifyPatientRowLog = 'Verifying patient record visibility in table';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async enterSearch(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchInput, query, this.enterSearchLog);
  }

  async clickPrevious(): Promise<void> {
    await this.clickOnElement(this.previousButton, this.clickPreviousLog);
  }

  async clickNext(): Promise<void> {
    await this.clickOnElement(this.nextButton, this.clickNextLog);
  }

  async getPatientCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countPatientsLog);
  }

  async isPatientVisible(searchText: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.patientRowByContainsTemplate, searchText, this.verifyPatientRowLog);
  }
}
