/**
 * @file ReportsPage.ts
 * @description
 * Page Object for the Reports screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ReportsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Reports']";
  private readonly branchSelectorButton = "//h1[text()='Reports']/following::button[span[starts-with(text(),'Branch:')]]";
  private readonly exportButton = "//h1[text()='Reports']/following::button[text()='Export']";
  private readonly adminReportsTab = "//h1[text()='Reports']/following::button[text()='Admin reports']";
  private readonly clinicianReportsTab = "//h1[text()='Reports']/following::button[text()='Clinician reports']";
  private readonly operationsTab = "//h1[text()='Reports']/following::button[text()='Operations']";
  private readonly patientsAppointmentsTab = "//h1[text()='Reports']/following::button[text()='Patients & appointments']";
  private readonly servicesByVerticalTab = "//h1[text()='Reports']/following::button[text()='Services by vertical']";
  private readonly revenueCollectionsTab = "//h1[text()='Reports']/following::button[text()='Revenue & collections']";
  private readonly todayFilterButton = "//h1[text()='Reports']/following::button[text()='Today']";
  private readonly thisWeekFilterButton = "//h1[text()='Reports']/following::button[text()='This week']";
  private readonly thisMonthFilterButton = "//h1[text()='Reports']/following::button[text()='This month']";

  private readonly waitForPageLog = 'Waiting for Reports heading to be visible';
  private readonly clickBranchSelectorLog = 'Clicking Branch selector on Reports page';
  private readonly clickExportLog = 'Clicking Export button';
  private readonly clickAdminReportsLog = 'Clicking Admin reports tab';
  private readonly clickClinicianReportsLog = 'Clicking Clinician reports tab';
  private readonly clickOperationsLog = 'Clicking Operations tab';
  private readonly clickPatientsAppointmentsLog = 'Clicking Patients & appointments tab';
  private readonly clickServicesByVerticalLog = 'Clicking Services by vertical tab';
  private readonly clickRevenueCollectionsLog = 'Clicking Revenue & collections tab';
  private readonly clickTodayFilterLog = 'Clicking Today filter button';
  private readonly clickThisWeekFilterLog = 'Clicking This week filter button';
  private readonly clickThisMonthFilterLog = 'Clicking This month filter button';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickBranchSelector(): Promise<void> {
    await this.clickOnElement(this.branchSelectorButton, this.clickBranchSelectorLog);
  }

  async clickExport(): Promise<void> {
    await this.clickOnElement(this.exportButton, this.clickExportLog);
  }

  async clickAdminReportsTab(): Promise<void> {
    await this.clickOnElement(this.adminReportsTab, this.clickAdminReportsLog);
  }

  async clickClinicianReportsTab(): Promise<void> {
    await this.clickOnElement(this.clinicianReportsTab, this.clickClinicianReportsLog);
  }

  async clickOperationsTab(): Promise<void> {
    await this.clickOnElement(this.operationsTab, this.clickOperationsLog);
  }

  async clickPatientsAppointmentsTab(): Promise<void> {
    await this.clickOnElement(this.patientsAppointmentsTab, this.clickPatientsAppointmentsLog);
  }

  async clickServicesByVerticalTab(): Promise<void> {
    await this.clickOnElement(this.servicesByVerticalTab, this.clickServicesByVerticalLog);
  }

  async clickRevenueCollectionsTab(): Promise<void> {
    await this.clickOnElement(this.revenueCollectionsTab, this.clickRevenueCollectionsLog);
  }

  async clickTodayFilter(): Promise<void> {
    await this.clickOnElement(this.todayFilterButton, this.clickTodayFilterLog);
  }

  async clickThisWeekFilter(): Promise<void> {
    await this.clickOnElement(this.thisWeekFilterButton, this.clickThisWeekFilterLog);
  }

  async clickThisMonthFilter(): Promise<void> {
    await this.clickOnElement(this.thisMonthFilterButton, this.clickThisMonthFilterLog);
  }
}
