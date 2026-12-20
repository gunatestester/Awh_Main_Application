/**
 * @file RosterSchedulesPage.ts
 * @description
 * Page Object for the Roster & schedules screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RosterSchedulesPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Roster & schedules']";
  private readonly markLeaveBlockButton = "//h1[text()='Roster & schedules']/following::button[text()='Mark leave / block']";
  private readonly addSessionButton = "//h1[text()='Roster & schedules']/following::button[text()='Add session']";
  private readonly rosterTab = "//h1[text()='Roster & schedules']/following::button[text()='Roster']";
  private readonly doctorsTab = "//h1[text()='Roster & schedules']/following::button[text()='Doctors']";
  private readonly treatmentRoomsTab = "//h1[text()='Roster & schedules']/following::button[text()='Treatment Rooms']";
  private readonly equipmentTab = "//h1[text()='Roster & schedules']/following::button[text()='Equipment']";
  private readonly ambulancesTab = "//h1[text()='Roster & schedules']/following::button[text()='Ambulances']";
  private readonly dayViewButton = "//h1[text()='Roster & schedules']/following::button[text()='Day']";
  private readonly weekViewButton = "//h1[text()='Roster & schedules']/following::button[text()='Week']";
  private readonly monthViewButton = "//h1[text()='Roster & schedules']/following::button[text()='Month']";
  private readonly assignSubstituteButton = "//h2[text()='Leave & substitutions']/following::button[text()='Assign substitute']";
  private readonly cancelLeaveButton = "//h2[text()='Leave & substitutions']/following::button[text()='Cancel leave']";
  private readonly modalReasonInput = "//*[@role='dialog']//label[contains(text(),'Reason')]/following-sibling::span//input";
  private readonly modalSelectDoctorButton = "//*[@role='dialog']//button[text()='Select doctor or staff…']";
  private readonly modalOnCallCheckbox = "//*[@role='dialog']//input[@type='checkbox']";
  private readonly modalConfirmButton = "//*[@role='dialog']//button[text()='Confirm']";
  private readonly modalSaveButton = "//*[@role='dialog']//button[text()='Save']";
  private readonly modalCancelButton = "//*[@role='dialog']//button[text()='Cancel']";

  private readonly sessionDayButtonTemplate = "//*[@role='dialog']//button[text()='{0}']";

  private readonly waitForPageLog = 'Waiting for Roster & schedules heading to be visible';
  private readonly clickMarkLeaveBlockLog = 'Clicking Mark leave / block button';
  private readonly clickAddSessionLog = 'Clicking Add session button';
  private readonly clickRosterTabLog = 'Clicking Roster tab';
  private readonly clickDoctorsTabLog = 'Clicking Doctors tab';
  private readonly clickTreatmentRoomsTabLog = 'Clicking Treatment Rooms tab';
  private readonly clickEquipmentTabLog = 'Clicking Equipment tab';
  private readonly clickAmbulancesTabLog = 'Clicking Ambulances tab';
  private readonly clickDayViewLog = 'Clicking Day view button';
  private readonly clickWeekViewLog = 'Clicking Week view button';
  private readonly clickMonthViewLog = 'Clicking Month view button';
  private readonly clickAssignSubstituteLog = 'Clicking Assign substitute button';
  private readonly clickCancelLeaveLog = 'Clicking Cancel leave button';
  private readonly enterModalReasonLog = 'Entering leave or block reason';
  private readonly clickModalSelectDoctorLog = 'Clicking Doctor / staff selector in Roster modal';
  private readonly clickModalDayLog = 'Clicking weekday toggle in Add session modal';
  private readonly clickModalOnCallLog = 'Clicking On-call checkbox in Add session modal';
  private readonly clickModalConfirmLog = 'Clicking Confirm button in Roster modal';
  private readonly clickModalSaveLog = 'Clicking Save button in Roster modal';
  private readonly clickModalCancelLog = 'Clicking Cancel button in Roster modal';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickMarkLeaveBlock(): Promise<void> {
    await this.clickOnElement(this.markLeaveBlockButton, this.clickMarkLeaveBlockLog);
  }

  async clickAddSession(): Promise<void> {
    await this.clickOnElement(this.addSessionButton, this.clickAddSessionLog);
  }

  async clickRosterTab(): Promise<void> {
    await this.clickOnElement(this.rosterTab, this.clickRosterTabLog);
  }

  async clickDoctorsTab(): Promise<void> {
    await this.clickOnElement(this.doctorsTab, this.clickDoctorsTabLog);
  }

  async clickTreatmentRoomsTab(): Promise<void> {
    await this.clickOnElement(this.treatmentRoomsTab, this.clickTreatmentRoomsTabLog);
  }

  async clickEquipmentTab(): Promise<void> {
    await this.clickOnElement(this.equipmentTab, this.clickEquipmentTabLog);
  }

  async clickAmbulancesTab(): Promise<void> {
    await this.clickOnElement(this.ambulancesTab, this.clickAmbulancesTabLog);
  }

  async clickDayView(): Promise<void> {
    await this.clickOnElement(this.dayViewButton, this.clickDayViewLog);
  }

  async clickWeekView(): Promise<void> {
    await this.clickOnElement(this.weekViewButton, this.clickWeekViewLog);
  }

  async clickMonthView(): Promise<void> {
    await this.clickOnElement(this.monthViewButton, this.clickMonthViewLog);
  }

  async clickAssignSubstitute(): Promise<void> {
    await this.clickOnElement(this.assignSubstituteButton, this.clickAssignSubstituteLog);
  }

  async clickCancelLeave(): Promise<void> {
    await this.clickOnElement(this.cancelLeaveButton, this.clickCancelLeaveLog);
  }

  async enterLeaveReason(reason: string): Promise<void> {
    await this.enterValueForInputElement(this.modalReasonInput, reason, this.enterModalReasonLog);
  }

  async clickModalSelectDoctor(): Promise<void> {
    await this.clickOnElement(this.modalSelectDoctorButton, this.clickModalSelectDoctorLog);
  }

  async clickSessionDay(dayShortName: string): Promise<void> {
    await this.clickDynamicRecordAction(this.sessionDayButtonTemplate, this.clickModalDayLog, dayShortName);
  }

  async clickModalOnCall(): Promise<void> {
    await this.clickOnElement(this.modalOnCallCheckbox, this.clickModalOnCallLog);
  }

  async clickModalConfirm(): Promise<void> {
    await this.clickOnElement(this.modalConfirmButton, this.clickModalConfirmLog);
  }

  async clickModalSave(): Promise<void> {
    await this.clickOnElement(this.modalSaveButton, this.clickModalSaveLog);
  }

  async clickModalCancel(): Promise<void> {
    await this.clickOnElement(this.modalCancelButton, this.clickModalCancelLog);
  }
}
