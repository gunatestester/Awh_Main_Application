/**
 * @file ControlsPage.ts
 * @description
 * Page Object for the Admin controls screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ControlsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Admin controls']";
  private readonly approvalsTab = "//h1[text()='Admin controls']/following::button[text()='Approvals']";
  private readonly auditTrailTab = "//h1[text()='Admin controls']/following::button[text()='Audit trail']";
  private readonly notificationsTab = "//h1[text()='Admin controls']/following::button[text()='Notifications']";
  private readonly dataImportTab = "//h1[text()='Admin controls']/following::button[text()='Data import']";
  private readonly labCatalogueTab = "//h1[text()='Admin controls']/following::button[text()='Lab catalogue']";
  private readonly backupExportTab = "//h1[text()='Admin controls']/following::button[text()='Backup & export']";
  private readonly pendingFilterButton = "//h2[text()='Pending approvals']/following::button[text()='Pending']";
  private readonly allFilterButton = "//h2[text()='Pending approvals']/following::button[text()='All']";
  private readonly tableRows = "//h1[text()='Admin controls']/following::table//tbody//tr";

  private readonly rowByContainsTemplate = "//h1[text()='Admin controls']/following::table//tbody//tr[contains(.,'{0}')]";
  private readonly rowActionByContainsTemplate = "//h1[text()='Admin controls']/following::table//tbody//tr[contains(.,'{0}')]//button[contains(.,'{1}')]";

  private readonly waitForPageLog = 'Waiting for Admin controls heading to be visible';
  private readonly clickApprovalsLog = 'Clicking Approvals tab';
  private readonly clickAuditTrailLog = 'Clicking Audit trail tab';
  private readonly clickNotificationsLog = 'Clicking Notifications tab';
  private readonly clickDataImportLog = 'Clicking Data import tab';
  private readonly clickLabCatalogueLog = 'Clicking Lab catalogue tab';
  private readonly clickBackupExportLog = 'Clicking Backup & export tab';
  private readonly clickPendingFilterLog = 'Clicking Pending filter button';
  private readonly clickAllFilterLog = 'Clicking All filter button';
  private readonly verifyRecordVisibleLog = 'Verifying Admin controls table record visibility';
  private readonly clickRecordActionLog = 'Clicking action button on Admin controls row';
  private readonly countRowsLog = 'Counting Admin controls table rows';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickApprovalsTab(): Promise<void> {
    await this.clickOnElement(this.approvalsTab, this.clickApprovalsLog);
  }

  async clickAuditTrailTab(): Promise<void> {
    await this.clickOnElement(this.auditTrailTab, this.clickAuditTrailLog);
  }

  async clickNotificationsTab(): Promise<void> {
    await this.clickOnElement(this.notificationsTab, this.clickNotificationsLog);
  }

  async clickDataImportTab(): Promise<void> {
    await this.clickOnElement(this.dataImportTab, this.clickDataImportLog);
  }

  async clickLabCatalogueTab(): Promise<void> {
    await this.clickOnElement(this.labCatalogueTab, this.clickLabCatalogueLog);
  }

  async clickBackupExportTab(): Promise<void> {
    await this.clickOnElement(this.backupExportTab, this.clickBackupExportLog);
  }

  async clickPendingFilter(): Promise<void> {
    await this.clickOnElement(this.pendingFilterButton, this.clickPendingFilterLog);
  }

  async clickAllFilter(): Promise<void> {
    await this.clickOnElement(this.allFilterButton, this.clickAllFilterLog);
  }

  async isRecordVisible(recordText: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.rowByContainsTemplate, recordText, this.verifyRecordVisibleLog);
  }

  async clickRecordAction(recordText: string, actionLabel: string): Promise<void> {
    await this.clickDynamicRecordAction(this.rowActionByContainsTemplate, this.clickRecordActionLog, recordText, actionLabel);
  }

  async getRecordCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countRowsLog);
  }
}
