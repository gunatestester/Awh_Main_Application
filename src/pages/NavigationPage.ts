/**
 * @file NavigationPage.ts
 * @description
 * Page Object for the shared application sidebar navigation and logout control.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class NavigationPage extends BasePage {
  private readonly dashboardLink = "//span[text()='Dashboard']/ancestor::nav//a[span[text()='Dashboard']]";
  private readonly masterSetupLink = "//span[text()='Master setup']/ancestor::nav//a[span[text()='Master setup']]";
  private readonly rosterSchedulesLink = "//span[text()='Roster & schedules']/ancestor::nav//a[span[text()='Roster & schedules']]";
  private readonly adminControlsLink = "//span[text()='Admin controls']/ancestor::nav//a[span[text()='Admin controls']]";
  private readonly reportsLink = "//span[text()='Reports']/ancestor::nav//a[span[text()='Reports']]";
  private readonly aiInsightsLink = "//span[text()='AI insights']/ancestor::nav//a[span[text()='AI insights']]";
  private readonly knowledgeBaseLink = "//span[text()='Knowledge base']/ancestor::nav//a[span[text()='Knowledge base']]";
  private readonly settingsLink = "//span[text()='Settings']/ancestor::aside//a[span[text()='Settings']]";
  private readonly patientsLink = "//span[text()='Patients']/ancestor::nav//a[span[text()='Patients']]";
  private readonly availabilityLink = "//span[text()='Availability']/ancestor::nav//a[span[text()='Availability']]";
  private readonly patientQueueLink = "//span[text()='Patient queue']/ancestor::nav//a[span[text()='Patient queue']]";
  private readonly reportUploadLink = "//span[text()='Report upload']/ancestor::nav//a[span[text()='Report upload']]";
  private readonly reportsInEmrLink = "//span[text()='Reports in EMR']/ancestor::nav//a[span[text()='Reports in EMR']]";
  private readonly paymentsLink = "//span[text()='Payments']/ancestor::nav//a[span[text()='Payments']]";
  private readonly analyticsLink = "//span[text()='Analytics']/ancestor::nav//a[span[text()='Analytics']]";
  private readonly testCatalogueLink = "//span[text()='Test catalogue']/ancestor::nav//a[span[text()='Test catalogue']]";
  private readonly pharmacyInventoryLink = "//span[text()='Pharmacy inventory']/ancestor::nav//a[span[text()='Pharmacy inventory']]";
  private readonly notificationsBellButton = "//header[@class='app-header']//button[@aria-label='Notifications']";
  private readonly logoutButton = "//span[text()='Logout']/ancestor::aside//button[span[text()='Logout']]";
  private readonly confirmLogoutButton = "//*[@role='alertdialog']//button[text()='Log out']";
  private readonly cancelLogoutButton = "//*[@role='alertdialog']//button[text()='Cancel']";

  private readonly clickDashboardLog = 'Clicking Dashboard navigation link';
  private readonly clickMasterSetupLog = 'Clicking Master setup navigation link';
  private readonly clickRosterSchedulesLog = 'Clicking Roster & schedules navigation link';
  private readonly clickAdminControlsLog = 'Clicking Admin controls navigation link';
  private readonly clickReportsLog = 'Clicking Reports navigation link';
  private readonly clickAiInsightsLog = 'Clicking AI insights navigation link';
  private readonly clickKnowledgeBaseLog = 'Clicking Knowledge base navigation link';
  private readonly clickSettingsLog = 'Clicking Settings navigation link';
  private readonly clickPatientsLog = 'Clicking Patients navigation link';
  private readonly clickAvailabilityLog = 'Clicking Availability navigation link';
  private readonly clickPatientQueueLog = 'Clicking Patient queue navigation link';
  private readonly clickReportUploadLog = 'Clicking Report upload navigation link';
  private readonly clickReportsInEmrLog = 'Clicking Reports in EMR navigation link';
  private readonly clickPaymentsLog = 'Clicking Payments navigation link';
  private readonly clickAnalyticsLog = 'Clicking Analytics navigation link';
  private readonly clickTestCatalogueLog = 'Clicking Test catalogue navigation link';
  private readonly clickPharmacyInventoryLog = 'Clicking Pharmacy inventory navigation link';
  private readonly clickNotificationsBellLog = 'Clicking Notifications bell button';
  private readonly clickLogoutLog = 'Clicking Logout button';
  private readonly clickConfirmLogoutLog = 'Clicking Log out confirmation button in dialog';
  private readonly clickCancelLogoutLog = 'Clicking Cancel button in logout dialog';

  constructor(page: Page) {
    super(page);
}

  async clickDashboard(): Promise<void> {
    await this.clickOnElement(this.dashboardLink, this.clickDashboardLog);
  }

  async clickMasterSetup(): Promise<void> {
    await this.clickOnElement(this.masterSetupLink, this.clickMasterSetupLog);
  }

  async clickRosterSchedules(): Promise<void> {
    await this.clickOnElement(this.rosterSchedulesLink, this.clickRosterSchedulesLog);
  }

  async clickAdminControls(): Promise<void> {
    await this.clickOnElement(this.adminControlsLink, this.clickAdminControlsLog);
  }

  async clickReports(): Promise<void> {
    await this.clickOnElement(this.reportsLink, this.clickReportsLog);
  }

  async clickAiInsights(): Promise<void> {
    await this.clickOnElement(this.aiInsightsLink, this.clickAiInsightsLog);
  }

  async clickKnowledgeBase(): Promise<void> {
    await this.clickOnElement(this.knowledgeBaseLink, this.clickKnowledgeBaseLog);
  }

  async clickSettings(): Promise<void> {
    await this.clickOnElement(this.settingsLink, this.clickSettingsLog);
  }

  async clickPatients(): Promise<void> {
    await this.clickOnElement(this.patientsLink, this.clickPatientsLog);
  }

  async clickAvailability(): Promise<void> {
    await this.clickOnElement(this.availabilityLink, this.clickAvailabilityLog);
  }

  async clickPatientQueue(): Promise<void> {
    await this.clickOnElement(this.patientQueueLink, this.clickPatientQueueLog);
  }

  async clickReportUpload(): Promise<void> {
    await this.clickOnElement(this.reportUploadLink, this.clickReportUploadLog);
  }

  async clickReportsInEmr(): Promise<void> {
    await this.clickOnElement(this.reportsInEmrLink, this.clickReportsInEmrLog);
  }

  async clickPayments(): Promise<void> {
    await this.clickOnElement(this.paymentsLink, this.clickPaymentsLog);
  }

  async clickAnalytics(): Promise<void> {
    await this.clickOnElement(this.analyticsLink, this.clickAnalyticsLog);
  }

  async clickTestCatalogue(): Promise<void> {
    await this.clickOnElement(this.testCatalogueLink, this.clickTestCatalogueLog);
  }

  async clickPharmacyInventory(): Promise<void> {
    await this.clickOnElement(this.pharmacyInventoryLink, this.clickPharmacyInventoryLog);
  }

  async clickNotificationsBell(): Promise<void> {
    await this.clickOnElement(this.notificationsBellButton, this.clickNotificationsBellLog);
  }

  async clickLogout(): Promise<void> {
    await this.clickOnElement(this.logoutButton, this.clickLogoutLog);
  }

  async clickConfirmLogout(): Promise<void> {
    await this.clickOnElement(this.confirmLogoutButton, this.clickConfirmLogoutLog);
  }

  async clickCancelLogout(): Promise<void> {
    await this.clickOnElement(this.cancelLogoutButton, this.clickCancelLogoutLog);
  }
}
