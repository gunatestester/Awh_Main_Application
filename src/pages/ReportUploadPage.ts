/**
 * @file ReportUploadPage.ts
 * @description
 * Page Object for the Lab Report upload screen (`/app/lab/reports/upload`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ReportUploadPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Report upload']";
  private readonly tableRows = "//h1[text()='Report upload']/following::table//tbody//tr";

  private readonly uploadActionByContainsTemplate = "//h1[text()='Report upload']/following::table//tbody//tr[contains(.,'{0}')]//button[text()='Upload']";
  private readonly rowByContainsTemplate = "//h1[text()='Report upload']/following::table//tbody//tr[contains(.,'{0}')]";

  private readonly waitForPageLog = 'Waiting for Report upload heading to be visible';
  private readonly clickUploadRowLog = 'Clicking Upload button for report row';
  private readonly verifyRowVisibleLog = 'Verifying report upload row visibility';
  private readonly countRowsLog = 'Counting report upload rows';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickUploadForRecord(patientOrTest: string): Promise<void> {
    await this.clickDynamicRecordAction(this.uploadActionByContainsTemplate, this.clickUploadRowLog, patientOrTest);
  }

  async isRecordVisible(patientOrTest: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.rowByContainsTemplate, patientOrTest, this.verifyRowVisibleLog);
  }

  async getRecordCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countRowsLog);
  }
}
