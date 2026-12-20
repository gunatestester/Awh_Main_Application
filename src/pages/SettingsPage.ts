/**
 * @file SettingsPage.ts
 * @description
 * Page Object for the Settings screen and its Organisation profile form with label-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsPage extends BasePage {
  private readonly pageHeading = "//h1[text()='Settings']";
  private readonly generalTab = "//h1[text()='Settings']/following::nav//button[span[text()='General']]";
  private readonly documentsTab = "//h1[text()='Settings']/following::button[span[text()='Documents']]";
  private readonly modulesTab = "//h1[text()='Settings']/following::button[span[text()='Modules']]";
  private readonly patientClinicalTab = "//h1[text()='Settings']/following::button[span[text()='Patient & clinical']]";
  private readonly billingTab = "//h1[text()='Settings']/following::button[span[text()='Billing']]";
  private readonly communicationTab = "//h1[text()='Settings']/following::button[span[text()='Communication']]";
  private readonly assistantContentTab = "//h1[text()='Settings']/following::button[span[text()='Assistant content']]";
  private readonly channelsTab = "//h1[text()='Settings']/following::button[span[text()='Channels']]";
  private readonly securityTab = "//h1[text()='Settings']/following::button[span[text()='Security']]";
  private readonly dataPrivacyTab = "//h1[text()='Settings']/following::button[span[text()='Data & privacy']]";
  private readonly integrationsTab = "//h1[text()='Settings']/following::button[span[text()='Integrations']]";
  private readonly myAccountTab = "//h1[text()='Settings']/following::button[span[text()='My account']]";
  private readonly organisationTab = "//h1[text()='Settings']/following::button[text()='Organisation']";
  private readonly brandingRegionTab = "//h1[text()='Settings']/following::button[text()='Branding & region']";
  private readonly masterSetupLink = "//h2[text()='Organisation profile']/following::a[text()='Master setup']";
  private readonly legalNameInput = "//label[text()='Legal name']/following-sibling::span//input";
  private readonly displayNameInput = "//label[contains(text(),'Display name')]/following-sibling::span//input";
  private readonly medicalDirectorInput = "//label[text()='Clinic owner / Medical director']/following-sibling::span//input";
  private readonly establishmentRegNoInput = "//label[text()='Clinical establishment reg. no.']/following-sibling::span//input";
  private readonly gstinInput = "//label[text()='GSTIN']/following-sibling::span//input";
  private readonly drugLicenceNoInput = "//label[text()='Drug licence no. (pharmacy)']/following-sibling::span//input";
  private readonly panInput = "//label[text()='PAN']/following::input[@placeholder='Not available yet']";
  private readonly registeredAddressTextarea = "//label[text()='Registered address']/following::textarea";
  private readonly cityInput = "//label[contains(text(),'City')]/following::input[@placeholder='e.g. Hyderabad']";
  private readonly pincodeInput = "//label[contains(text(),'PIN code')]/following::input[@placeholder='e.g. 500033']";
  private readonly frontDeskPhoneInput = "//label[contains(text(),'Front desk phone')]/following::input[@placeholder='10-digit mobile or landline']";
  private readonly clinicEmailInput = "//label[contains(text(),'Clinic email')]/following::input";
  private readonly stateDropdownButton = "//label[text()='State']/following-sibling::button";

  private readonly waitForPageLog = 'Waiting for Settings heading to be visible';
  private readonly clickGeneralLog = 'Clicking General settings tab';
  private readonly clickDocumentsLog = 'Clicking Documents settings tab';
  private readonly clickModulesLog = 'Clicking Modules settings tab';
  private readonly clickPatientClinicalLog = 'Clicking Patient & clinical settings tab';
  private readonly clickBillingLog = 'Clicking Billing settings tab';
  private readonly clickCommunicationLog = 'Clicking Communication settings tab';
  private readonly clickAssistantContentLog = 'Clicking Assistant content settings tab';
  private readonly clickChannelsLog = 'Clicking Channels settings tab';
  private readonly clickSecurityLog = 'Clicking Security settings tab';
  private readonly clickDataPrivacyLog = 'Clicking Data & privacy settings tab';
  private readonly clickIntegrationsLog = 'Clicking Integrations settings tab';
  private readonly clickMyAccountLog = 'Clicking My account settings tab';
  private readonly clickOrganisationLog = 'Clicking Organisation sub-tab';
  private readonly clickBrandingRegionLog = 'Clicking Branding & region sub-tab';
  private readonly clickMasterSetupLinkLog = 'Clicking Master setup link';
  private readonly enterLegalNameLog = 'Entering Legal name';
  private readonly enterDisplayNameLog = 'Entering Display name';
  private readonly enterMedicalDirectorLog = 'Entering Clinic owner / Medical director';
  private readonly enterEstablishmentRegNoLog = 'Entering Clinical establishment reg. no.';
  private readonly enterGstinLog = 'Entering GSTIN';
  private readonly enterDrugLicenceNoLog = 'Entering Drug licence no.';
  private readonly enterPanLog = 'Entering PAN';
  private readonly enterRegisteredAddressLog = 'Entering Registered address';
  private readonly enterCityLog = 'Entering City';
  private readonly enterPincodeLog = 'Entering PIN code';
  private readonly enterFrontDeskPhoneLog = 'Entering Front desk phone';
  private readonly enterClinicEmailLog = 'Entering Clinic email';
  private readonly clickStateDropdownLog = 'Clicking State selector in Organisation profile';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickGeneralTab(): Promise<void> {
    await this.clickOnElement(this.generalTab, this.clickGeneralLog);
  }

  async clickDocumentsTab(): Promise<void> {
    await this.clickOnElement(this.documentsTab, this.clickDocumentsLog);
  }

  async clickModulesTab(): Promise<void> {
    await this.clickOnElement(this.modulesTab, this.clickModulesLog);
  }

  async clickPatientClinicalTab(): Promise<void> {
    await this.clickOnElement(this.patientClinicalTab, this.clickPatientClinicalLog);
  }

  async clickBillingTab(): Promise<void> {
    await this.clickOnElement(this.billingTab, this.clickBillingLog);
  }

  async clickCommunicationTab(): Promise<void> {
    await this.clickOnElement(this.communicationTab, this.clickCommunicationLog);
  }

  async clickAssistantContentTab(): Promise<void> {
    await this.clickOnElement(this.assistantContentTab, this.clickAssistantContentLog);
  }

  async clickChannelsTab(): Promise<void> {
    await this.clickOnElement(this.channelsTab, this.clickChannelsLog);
  }

  async clickSecurityTab(): Promise<void> {
    await this.clickOnElement(this.securityTab, this.clickSecurityLog);
  }

  async clickDataPrivacyTab(): Promise<void> {
    await this.clickOnElement(this.dataPrivacyTab, this.clickDataPrivacyLog);
  }

  async clickIntegrationsTab(): Promise<void> {
    await this.clickOnElement(this.integrationsTab, this.clickIntegrationsLog);
  }

  async clickMyAccountTab(): Promise<void> {
    await this.clickOnElement(this.myAccountTab, this.clickMyAccountLog);
  }

  async clickOrganisationTab(): Promise<void> {
    await this.clickOnElement(this.organisationTab, this.clickOrganisationLog);
  }

  async clickBrandingRegionTab(): Promise<void> {
    await this.clickOnElement(this.brandingRegionTab, this.clickBrandingRegionLog);
  }

  async clickMasterSetupLink(): Promise<void> {
    await this.clickOnElement(this.masterSetupLink, this.clickMasterSetupLinkLog);
  }

  async enterLegalName(value: string): Promise<void> {
    await this.enterValueForInputElement(this.legalNameInput, value, this.enterLegalNameLog);
  }

  async enterDisplayName(value: string): Promise<void> {
    await this.enterValueForInputElement(this.displayNameInput, value, this.enterDisplayNameLog);
  }

  async enterMedicalDirector(value: string): Promise<void> {
    await this.enterValueForInputElement(this.medicalDirectorInput, value, this.enterMedicalDirectorLog);
  }

  async enterEstablishmentRegNo(value: string): Promise<void> {
    await this.enterValueForInputElement(this.establishmentRegNoInput, value, this.enterEstablishmentRegNoLog);
  }

  async enterGstin(value: string): Promise<void> {
    await this.enterValueForInputElement(this.gstinInput, value, this.enterGstinLog);
  }

  async enterDrugLicenceNo(value: string): Promise<void> {
    await this.enterValueForInputElement(this.drugLicenceNoInput, value, this.enterDrugLicenceNoLog);
  }

  async enterPan(value: string): Promise<void> {
    await this.enterValueForInputElement(this.panInput, value, this.enterPanLog);
  }

  async enterRegisteredAddress(value: string): Promise<void> {
    await this.enterValueForInputElement(this.registeredAddressTextarea, value, this.enterRegisteredAddressLog);
  }

  async enterCity(value: string): Promise<void> {
    await this.enterValueForInputElement(this.cityInput, value, this.enterCityLog);
  }

  async enterPincode(value: string): Promise<void> {
    await this.enterValueForInputElement(this.pincodeInput, value, this.enterPincodeLog);
  }

  async enterFrontDeskPhone(value: string): Promise<void> {
    await this.enterValueForInputElement(this.frontDeskPhoneInput, value, this.enterFrontDeskPhoneLog);
  }

  async enterClinicEmail(value: string): Promise<void> {
    await this.enterValueForInputElement(this.clinicEmailInput, value, this.enterClinicEmailLog);
  }

  async clickStateDropdown(): Promise<void> {
    await this.clickOnElement(this.stateDropdownButton, this.clickStateDropdownLog);
  }
}
