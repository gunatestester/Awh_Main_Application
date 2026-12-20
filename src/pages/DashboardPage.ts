/**
 * @file DashboardPage.ts
 * @description
 * Page Object for the Dashboard screen with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  private readonly pageHeading = "//h1[contains(text(),'Good')]";
  private readonly exportReportButton = "//h1[contains(text(),'Good')]/ancestor::header//button[text()='Export report']";
  private readonly finishSetupLink = "//h2[contains(text(),'Hospital setup')]/ancestor::article//a[contains(text(),'Finish setup')]";
  private readonly schedulingFixNowLink = "//h2[text()=\"What's left to set up\"]/following::a[text()='Fix now' and contains(@href,'scheduling')]";
  private readonly rosterFixNowLink = "//h2[text()=\"What's left to set up\"]/following::a[text()='Fix now' and contains(@href,'roster')]";
  private readonly notificationsFixNowLink = "//h2[text()=\"What's left to set up\"]/following::a[text()='Fix now' and contains(@href,'notifications')]";
  private readonly manageInMasterSetupLink = "//h2[text()='Clinic profile']/following::a[text()='Manage in Master setup']";
  private readonly patientsTab = "//h2[text()='Marketing metrics']/following::button[text()='Patients']";
  private readonly enquiriesTab = "//h2[text()='Marketing metrics']/following::button[text()='Enquiries']";

  private readonly waitForDashboardLog = 'Waiting for Dashboard heading to be visible';
  private readonly readHeadingLog = 'Reading Dashboard heading';
  private readonly clickExportReportLog = 'Clicking Export report button';
  private readonly clickFinishSetupLog = 'Clicking Finish setup link under Hospital setup readiness';
  private readonly clickSchedulingFixNowLog = 'Clicking Scheduling Fix now link';
  private readonly clickRosterFixNowLog = 'Clicking Roster Fix now link';
  private readonly clickNotificationsFixNowLog = 'Clicking Notifications Fix now link';
  private readonly clickManageInMasterSetupLog = 'Clicking Manage in Master setup link under Clinic profile';
  private readonly clickPatientsTabLog = 'Clicking Patients tab under Marketing metrics';
  private readonly clickEnquiriesTabLog = 'Clicking Enquiries tab under Marketing metrics';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForDashboardLog);
  }

  async getHeadingText(): Promise<string> {
    return this.getElementText(this.pageHeading, this.readHeadingLog);
  }

  async clickExportReport(): Promise<void> {
    await this.clickOnElement(this.exportReportButton, this.clickExportReportLog);
  }

  async clickFinishSetup(): Promise<void> {
    await this.clickOnElement(this.finishSetupLink, this.clickFinishSetupLog);
  }

  async clickSchedulingFixNow(): Promise<void> {
    await this.clickOnElement(this.schedulingFixNowLink, this.clickSchedulingFixNowLog);
  }

  async clickRosterFixNow(): Promise<void> {
    await this.clickOnElement(this.rosterFixNowLink, this.clickRosterFixNowLog);
  }

  async clickNotificationsFixNow(): Promise<void> {
    await this.clickOnElement(this.notificationsFixNowLink, this.clickNotificationsFixNowLog);
  }

  async clickManageInMasterSetup(): Promise<void> {
    await this.clickOnElement(this.manageInMasterSetupLink, this.clickManageInMasterSetupLog);
  }

  async clickPatientsTab(): Promise<void> {
    await this.clickOnElement(this.patientsTab, this.clickPatientsTabLog);
  }

  async clickEnquiriesTab(): Promise<void> {
    await this.clickOnElement(this.enquiriesTab, this.clickEnquiriesTabLog);
  }
}
