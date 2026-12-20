/**
 * @file MasterSetupPage.ts
 * @description
 * Page Object for the Master setup screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MasterSetupPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Master setup']";
  private readonly addBranchButton = "//h1[text()='Master setup']/ancestor::header//button[contains(.,'Add branch')]";
  private readonly setupSectionSelect = "//h1[text()='Master setup']/following::select";
  private readonly searchBranchesInput = "//h1[text()='Master setup']/following::input[@placeholder='Search branches by name, code or city…']";
  private readonly allFilterButton = "//h1[text()='Master setup']/following::button[starts-with(text(),'All')]";
  private readonly activeFilterButton = "//h1[text()='Master setup']/following::button[starts-with(text(),'Active')]";
  private readonly inactiveFilterButton = "//h1[text()='Master setup']/following::button[starts-with(text(),'Inactive')]";
  private readonly editBranchButton = "//h1[text()='Master setup']/following::button[text()='Edit branch']";
  private readonly clinicBranchesTab = "//h1[text()='Master setup']/following::button[text()='Clinic & branches']";
  private readonly departmentsUnitsTab = "//h1[text()='Master setup']/following::button[text()='Departments & units']";
  private readonly roomsEquipmentTab = "//h1[text()='Master setup']/following::button[text()='Rooms & equipment']";
  private readonly servicesPackagesTab = "//h1[text()='Master setup']/following::button[text()='Services & packages']";
  private readonly doctorsStaffTab = "//h1[text()='Master setup']/following::button[text()='Doctors & staff']";
  private readonly appointmentsTab = "//h1[text()='Master setup']/following::button[text()='Appointments']";
  private readonly schedulingRulesTab = "//h1[text()='Master setup']/following::button[text()='Scheduling rules']";
  private readonly templatesTab = "//h1[text()='Master setup']/following::button[text()='Templates']";
  private readonly protocolTemplatesTab = "//h1[text()='Master setup']/following::button[text()='Protocol templates']";
  private readonly consentFormsTab = "//h1[text()='Master setup']/following::button[text()='Consent forms']";
  private readonly addDepartmentButton = "//h1[text()='Master setup']/following::button[contains(.,'Add department')]";
  private readonly addRoomButton = "//h1[text()='Master setup']/following::button[contains(.,'Add room')]";
  private readonly addServiceButton = "//h1[text()='Master setup']/following::button[contains(.,'Add service')]";
  private readonly addDoctorStaffButton = "//h1[text()='Master setup']/following::button[contains(.,'Add doctor / staff')]";
  private readonly addAppointmentTypeButton = "//h1[text()='Master setup']/following::button[contains(.,'Add appointment type')]";
  private readonly addHolidayButton = "//h1[text()='Master setup']/following::button[contains(.,'Add holiday')]";
  private readonly roomsSubTab = "//h1[text()='Master setup']/following::button[text()='Rooms']";
  private readonly equipmentSubTab = "//h1[text()='Master setup']/following::button[text()='Equipment']";
  private readonly ambulancesSubTab = "//h1[text()='Master setup']/following::button[text()='Ambulances']";
  private readonly servicesByVerticalSubTab = "//h1[text()='Master setup']/following::button[text()='Services by vertical']";
  private readonly treatmentsByTierSubTab = "//h1[text()='Master setup']/following::button[text()='Treatments by tier']";
  private readonly packagesSubTab = "//h1[text()='Master setup']/following::button[text()='Packages & mini packages']";
  private readonly usersAccessSubTab = "//h1[text()='Master setup']/following::button[text()='Users & access']";
  private readonly branchNameInput = "//*[@role='dialog']//label[contains(text(),'Branch name')]/following-sibling::span//input";
  private readonly branchCodeInput = "//*[@role='dialog']//label[contains(text(),'Branch code')]/following-sibling::span//input";
  private readonly branchShortCodeInput = "//*[@role='dialog']//label[contains(text(),'Branch short code')]/following-sibling::span//input";
  private readonly branchAddressInput = "//*[@role='dialog']//label[contains(text(),'Address')]/following-sibling::span//input";
  private readonly branchCityInput = "//*[@role='dialog']//label[contains(text(),'City')]/following-sibling::span//input";
  private readonly branchPincodeInput = "//*[@role='dialog']//label[contains(text(),'Pincode')]/following-sibling::span//input";
  private readonly branchPrimaryPhoneInput = "//*[@role='dialog']//label[contains(text(),'Primary phone')]/following-sibling::span//input";
  private readonly branchEmailInput = "//*[@role='dialog']//label[contains(text(),'Email')]/following-sibling::span//input";
  private readonly tableRows = "//h1[text()='Master setup']/following::table//tbody//tr";
  private readonly modalDialog = "//*[@role='dialog']";
  private readonly modalTitle = "//*[@role='dialog']//h2";
  private readonly modalSaveButton = "//*[@role='dialog']//button[@type='submit' or contains(text(),'Save')]";
  private readonly modalCancelButton = "//*[@role='dialog']//button[text()='Cancel' or text()='Close']";
  private readonly validationAlert = "//*[@role='alert']";

  private readonly recordRowByContainsTemplate = "//table//tbody//tr[contains(.,'{0}')]";
  private readonly recordActionByContainsTemplate = "//table//tbody//tr[contains(.,'{0}')]//button[contains(.,'{1}')]";

  private readonly waitForPageLog = 'Waiting for Master setup heading to be visible';
  private readonly clickAddBranchLog = 'Clicking Add branch button';
  private readonly selectSetupSectionLog = 'Selecting Setup section';
  private readonly enterSearchBranchesLog = 'Entering branch search query';
  private readonly clickAllFilterLog = 'Clicking All branches filter';
  private readonly clickActiveFilterLog = 'Clicking Active branches filter';
  private readonly clickInactiveFilterLog = 'Clicking Inactive branches filter';
  private readonly clickEditBranchLog = 'Clicking Edit branch button';
  private readonly clickClinicBranchesLog = 'Clicking Clinic & branches tab';
  private readonly clickDepartmentsUnitsLog = 'Clicking Departments & units tab';
  private readonly clickRoomsEquipmentLog = 'Clicking Rooms & equipment tab';
  private readonly clickServicesPackagesLog = 'Clicking Services & packages tab';
  private readonly clickDoctorsStaffLog = 'Clicking Doctors & staff tab';
  private readonly clickAppointmentsLog = 'Clicking Appointments tab';
  private readonly clickSchedulingRulesLog = 'Clicking Scheduling rules tab';
  private readonly clickTemplatesLog = 'Clicking Templates tab';
  private readonly clickProtocolTemplatesLog = 'Clicking Protocol templates tab';
  private readonly clickConsentFormsLog = 'Clicking Consent forms tab';
  private readonly clickAddDepartmentLog = 'Clicking Add department button';
  private readonly clickAddRoomLog = 'Clicking Add room button';
  private readonly clickAddServiceLog = 'Clicking Add service button';
  private readonly clickAddDoctorStaffLog = 'Clicking Add doctor / staff button';
  private readonly clickAddAppointmentTypeLog = 'Clicking Add appointment type button';
  private readonly clickAddHolidayLog = 'Clicking Add holiday button';
  private readonly clickRoomsSubTabLog = 'Clicking Rooms sub-tab';
  private readonly clickEquipmentSubTabLog = 'Clicking Equipment sub-tab';
  private readonly clickAmbulancesSubTabLog = 'Clicking Ambulances sub-tab';
  private readonly clickServicesByVerticalSubTabLog = 'Clicking Services by vertical sub-tab';
  private readonly clickTreatmentsByTierSubTabLog = 'Clicking Treatments by tier sub-tab';
  private readonly clickPackagesSubTabLog = 'Clicking Packages & mini packages sub-tab';
  private readonly clickUsersAccessSubTabLog = 'Clicking Users & access sub-tab';
  private readonly enterBranchNameLog = 'Entering Branch name in modal';
  private readonly enterBranchCodeLog = 'Entering Branch code in modal';
  private readonly enterBranchShortCodeLog = 'Entering Branch short code in modal';
  private readonly enterBranchAddressLog = 'Entering Branch address in modal';
  private readonly enterBranchCityLog = 'Entering Branch city in modal';
  private readonly enterBranchPincodeLog = 'Entering Branch pincode in modal';
  private readonly enterBranchPrimaryPhoneLog = 'Entering Branch primary phone in modal';
  private readonly enterBranchEmailLog = 'Entering Branch email in modal';
  private readonly verifyRecordVisibleLog = 'Verifying Master setup table record visibility';
  private readonly readRecordRowLog = 'Reading Master setup table record text';
  private readonly clickRecordActionLog = 'Clicking action button on Master setup table record';
  private readonly countTableRowsLog = 'Counting Master setup table rows';
  private readonly verifyModalVisibleLog = 'Verifying Master setup modal dialog visibility';
  private readonly readModalTitleLog = 'Reading Master setup modal dialog title';
  private readonly clickModalSaveLog = 'Clicking Save button in modal dialog';
  private readonly clickModalCancelLog = 'Clicking Cancel button in modal dialog';
  private readonly readValidationLog = 'Reading validation or toast message';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickAddBranch(): Promise<void> {
    await this.clickOnElement(this.addBranchButton, this.clickAddBranchLog);
  }

  async selectSetupSection(sectionLabel: string): Promise<void> {
    await this.selectDropdownOption(this.setupSectionSelect, sectionLabel, this.selectSetupSectionLog);
  }

  async enterSearchBranch(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchBranchesInput, query, this.enterSearchBranchesLog);
  }

  async clickAllFilter(): Promise<void> {
    await this.clickOnElement(this.allFilterButton, this.clickAllFilterLog);
  }

  async clickActiveFilter(): Promise<void> {
    await this.clickOnElement(this.activeFilterButton, this.clickActiveFilterLog);
  }

  async clickInactiveFilter(): Promise<void> {
    await this.clickOnElement(this.inactiveFilterButton, this.clickInactiveFilterLog);
  }

  async clickEditBranch(): Promise<void> {
    await this.clickOnElement(this.editBranchButton, this.clickEditBranchLog);
  }

  async clickClinicBranchesTab(): Promise<void> {
    await this.clickOnElement(this.clinicBranchesTab, this.clickClinicBranchesLog);
  }

  async clickDepartmentsUnitsTab(): Promise<void> {
    await this.clickOnElement(this.departmentsUnitsTab, this.clickDepartmentsUnitsLog);
  }

  async clickRoomsEquipmentTab(): Promise<void> {
    await this.clickOnElement(this.roomsEquipmentTab, this.clickRoomsEquipmentLog);
  }

  async clickServicesPackagesTab(): Promise<void> {
    await this.clickOnElement(this.servicesPackagesTab, this.clickServicesPackagesLog);
  }

  async clickDoctorsStaffTab(): Promise<void> {
    await this.clickOnElement(this.doctorsStaffTab, this.clickDoctorsStaffLog);
  }

  async clickAppointmentsTab(): Promise<void> {
    await this.clickOnElement(this.appointmentsTab, this.clickAppointmentsLog);
  }

  async clickSchedulingRulesTab(): Promise<void> {
    await this.clickOnElement(this.schedulingRulesTab, this.clickSchedulingRulesLog);
  }

  async clickTemplatesTab(): Promise<void> {
    await this.clickOnElement(this.templatesTab, this.clickTemplatesLog);
  }

  async clickProtocolTemplatesTab(): Promise<void> {
    await this.clickOnElement(this.protocolTemplatesTab, this.clickProtocolTemplatesLog);
  }

  async clickConsentFormsTab(): Promise<void> {
    await this.clickOnElement(this.consentFormsTab, this.clickConsentFormsLog);
  }

  async clickAddDepartment(): Promise<void> {
    await this.clickOnElement(this.addDepartmentButton, this.clickAddDepartmentLog);
  }

  async clickAddRoom(): Promise<void> {
    await this.clickOnElement(this.addRoomButton, this.clickAddRoomLog);
  }

  async clickAddService(): Promise<void> {
    await this.clickOnElement(this.addServiceButton, this.clickAddServiceLog);
  }

  async clickAddDoctorStaff(): Promise<void> {
    await this.clickOnElement(this.addDoctorStaffButton, this.clickAddDoctorStaffLog);
  }

  async clickAddAppointmentType(): Promise<void> {
    await this.clickOnElement(this.addAppointmentTypeButton, this.clickAddAppointmentTypeLog);
  }

  async clickAddHoliday(): Promise<void> {
    await this.clickOnElement(this.addHolidayButton, this.clickAddHolidayLog);
  }

  async clickRoomsSubTab(): Promise<void> {
    await this.clickOnElement(this.roomsSubTab, this.clickRoomsSubTabLog);
  }

  async clickEquipmentSubTab(): Promise<void> {
    await this.clickOnElement(this.equipmentSubTab, this.clickEquipmentSubTabLog);
  }

  async clickAmbulancesSubTab(): Promise<void> {
    await this.clickOnElement(this.ambulancesSubTab, this.clickAmbulancesSubTabLog);
  }

  async clickServicesByVerticalSubTab(): Promise<void> {
    await this.clickOnElement(this.servicesByVerticalSubTab, this.clickServicesByVerticalSubTabLog);
  }

  async clickTreatmentsByTierSubTab(): Promise<void> {
    await this.clickOnElement(this.treatmentsByTierSubTab, this.clickTreatmentsByTierSubTabLog);
  }

  async clickPackagesSubTab(): Promise<void> {
    await this.clickOnElement(this.packagesSubTab, this.clickPackagesSubTabLog);
  }

  async clickUsersAccessSubTab(): Promise<void> {
    await this.clickOnElement(this.usersAccessSubTab, this.clickUsersAccessSubTabLog);
  }

  async enterBranchName(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchNameInput, value, this.enterBranchNameLog);
  }

  async enterBranchCode(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchCodeInput, value, this.enterBranchCodeLog);
  }

  async enterBranchShortCode(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchShortCodeInput, value, this.enterBranchShortCodeLog);
  }

  async enterBranchAddress(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchAddressInput, value, this.enterBranchAddressLog);
  }

  async enterBranchCity(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchCityInput, value, this.enterBranchCityLog);
  }

  async enterBranchPincode(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchPincodeInput, value, this.enterBranchPincodeLog);
  }

  async enterBranchPrimaryPhone(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchPrimaryPhoneInput, value, this.enterBranchPrimaryPhoneLog);
  }

  async enterBranchEmail(value: string): Promise<void> {
    await this.enterValueForInputElement(this.branchEmailInput, value, this.enterBranchEmailLog);
  }

  async isRecordVisible(recordText: string): Promise<boolean> {
    return this.isDynamicRecordVisible(this.recordRowByContainsTemplate, recordText, this.verifyRecordVisibleLog);
  }

  async getRecordRowText(recordText: string): Promise<string> {
    return this.getDynamicRecordText(this.recordRowByContainsTemplate, recordText, this.readRecordRowLog);
  }

  async clickRecordAction(recordText: string, actionLabel: string): Promise<void> {
    await this.clickDynamicRecordAction(this.recordActionByContainsTemplate, this.clickRecordActionLog, recordText, actionLabel);
  }

  async getRecordCount(): Promise<number> {
    return this.getTableRowCount(this.tableRows, this.countTableRowsLog);
  }

  async isDialogOpen(): Promise<boolean> {
    return this.isModalVisible(this.modalDialog, this.verifyModalVisibleLog);
  }

  async getDialogTitle(): Promise<string> {
    return this.getModalTitleText(this.modalTitle, this.readModalTitleLog);
  }

  async clickDialogSave(): Promise<void> {
    await this.clickOnElement(this.modalSaveButton, this.clickModalSaveLog);
  }

  async clickDialogCancel(): Promise<void> {
    await this.clickOnElement(this.modalCancelButton, this.clickModalCancelLog);
  }

  async getValidationOrToastMessage(): Promise<string> {
    return this.getPopupOrValidationMessage(this.validationAlert, this.readValidationLog);
  }
}
