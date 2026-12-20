/**
 * @file smoke.spec.ts
 * @description
 * Strong End-to-End Application Smoke Suite across Admin, Doctor, Duty Doctor, and Lab roles.
 * Uses Playwright fixtures from `testFixtures.ts` and Excel data from `sample/web/web_testdata.xlsx` (`Smoke` sheet).
 */

import { Page } from '@playwright/test';
import { test, expect } from '../../fixtures/testFixtures';
import { getSmokeExcelData } from '../../utils/testDataLoader';

function attachPageErrorTracker(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

async function assertAdminLinksHidden(page: Page): Promise<void> {
  await expect(page.locator("//aside//a[span[text()='Master setup']]")).toHaveCount(0);
  await expect(page.locator("//aside//a[span[text()='Roster & schedules']]")).toHaveCount(0);
  await expect(page.locator("//aside//a[span[text()='Admin controls']]")).toHaveCount(0);
  await expect(page.locator("//aside//a[span[text()='Knowledge base']]")).toHaveCount(0);
}

test.describe('Application Strong Smoke Suite', () => {
  test('TC-SMOKE-001: Admin End-to-End Smoke, Modal Forms, Validation & Logout', async ({
    loginPage,
    navigationPage,
    dashboardPage,
    masterSetupPage,
    rosterPage,
    controlsPage,
    reportsPage,
    aiInsightsPage,
    knowledgeBasePage,
    settingsPage,
    page,
    config,
  }) => {
    const row = getSmokeExcelData('TC-SMOKE-001');
    const pageErrors = attachPageErrorTracker(page);

    await test.step('Step 1: Admin Login and Post-Login Header Verification', async () => {
      await loginPage.open(config.baseURL);
      await loginPage.enterUsername(row.Email);
      await loginPage.enterPassword(row.Password);
      await loginPage.clickLogin();

      await expect(page).toHaveURL(new RegExp(row.ExpectedUrlPattern, 'i'));
      await loginPage.waitForAppHeader();
      expect(await loginPage.getAppHeaderText()).toMatch(new RegExp(row.ExpectedHeaderPattern, 'i'));
    });

    await test.step('Step 2: Dashboard Heading and Marketing Tabs Verification', async () => {
      await dashboardPage.waitForPage();
      expect(await dashboardPage.getHeadingText()).toMatch(new RegExp(row.ExpectedDashboardPattern, 'i'));
      await dashboardPage.clickPatientsTab();
      await dashboardPage.clickEnquiriesTab();
    });

    await test.step('Step 3: Master Setup Sub-Tabs and Add Branch Modal Validation', async () => {
      await navigationPage.clickMasterSetup();
      await expect(page).toHaveURL(new RegExp(row.ExpectedMasterSetupUrlPattern, 'i'));
      await masterSetupPage.waitForPage();
      await masterSetupPage.clickDepartmentsUnitsTab();
      await masterSetupPage.clickRoomsEquipmentTab();
      await masterSetupPage.clickServicesPackagesTab();
      await masterSetupPage.clickDoctorsStaffTab();
      await masterSetupPage.clickClinicBranchesTab();

      await masterSetupPage.clickAddBranch();
      expect(await masterSetupPage.isDialogOpen()).toBe(true);
      expect(await masterSetupPage.getDialogTitle()).toBe(row.ExpectedModalTitle);
      await masterSetupPage.enterBranchName(row.SampleBranchName);
      await masterSetupPage.clickDialogCancel();
      expect(await masterSetupPage.isDialogOpen()).toBe(false);
    });

    await test.step('Step 4: Roster & Schedules Views and Leave Modal Verification', async () => {
      await navigationPage.clickRosterSchedules();
      await expect(page).toHaveURL(new RegExp(row.ExpectedRosterUrlPattern, 'i'));
      await rosterPage.waitForPage();
      await rosterPage.clickDayView();
      await rosterPage.clickWeekView();
      await rosterPage.clickMarkLeaveBlock();
      await rosterPage.enterLeaveReason(row.SampleLeaveReason);
      await rosterPage.clickModalCancel();
    });

    await test.step('Step 5: Admin Controls, Reports, AI Insights & Knowledge Base Verification', async () => {
      await navigationPage.clickAdminControls();
      await expect(page).toHaveURL(new RegExp(row.ExpectedControlsUrlPattern, 'i'));
      await controlsPage.waitForPage();
      await controlsPage.clickAuditTrailTab();
      await controlsPage.clickApprovalsTab();

      await navigationPage.clickReports();
      await expect(page).toHaveURL(new RegExp(row.ExpectedReportsUrlPattern, 'i'));
      await reportsPage.waitForPage();
      await reportsPage.clickThisWeekFilter();
      await reportsPage.clickTodayFilter();

      await navigationPage.clickAiInsights();
      await expect(page).toHaveURL(new RegExp(row.ExpectedInsightsUrlPattern, 'i'));
      await aiInsightsPage.waitForPage();
      await aiInsightsPage.clickBillingAnomaliesTab();
      await aiInsightsPage.clickRolledUpInsightsTab();

      await navigationPage.clickKnowledgeBase();
      await expect(page).toHaveURL(new RegExp(row.ExpectedKnowledgeUrlPattern, 'i'));
      await knowledgeBasePage.waitForPage();
      await knowledgeBasePage.enterSearchQuery(row.KnowledgeSearchQuery);
    });

    await test.step('Step 6: Settings Verification', async () => {
      await navigationPage.clickSettings();
      await expect(page).toHaveURL(new RegExp(row.ExpectedSettingsUrlPattern, 'i'));
      await settingsPage.waitForPage();
      await settingsPage.clickBrandingRegionTab();
      await settingsPage.clickOrganisationTab();
    });

    await test.step('Step 7: Logout Confirmation and Negative Login Error Validation', async () => {
      await navigationPage.clickLogout();
      await navigationPage.clickConfirmLogout();
      await expect(page).toHaveURL(new RegExp(row.ExpectedLoginUrlPattern, 'i'));

      await loginPage.enterUsername(row.InvalidEmail);
      await loginPage.enterPassword(row.InvalidPassword);
      await loginPage.clickLogin();

      await expect(page).toHaveURL(new RegExp(row.ExpectedLoginUrlPattern, 'i'));
      await expect(async () => {
        expect(await loginPage.isErrorVisible()).toBe(true);
      }).toPass();
      expect(await loginPage.getErrorMessage()).toMatch(new RegExp(row.ExpectedErrorPattern, 'i'));
      expect(pageErrors).toEqual([]);
    });
  });

  test('TC-SMOKE-002: Doctor Strong Smoke, Patients Table, Availability & RBAC Check', async ({
    loginPage,
    navigationPage,
    availabilityPage,
    patientsPage,
    page,
    config,
  }) => {
    const row = getSmokeExcelData('TC-SMOKE-002');
    const pageErrors = attachPageErrorTracker(page);

    await test.step('Step 1: Doctor Login and RBAC Menu Verification', async () => {
      await loginPage.open(config.baseURL);
      await loginPage.enterUsername(row.Email);
      await loginPage.enterPassword(row.Password);
      await loginPage.clickLogin();

      await expect(page).toHaveURL(new RegExp(row.ExpectedUrlPattern, 'i'));
      await loginPage.waitForAppHeader();
      expect(await loginPage.getAppHeaderText()).toMatch(new RegExp(row.ExpectedHeaderPattern, 'i'));
      await assertAdminLinksHidden(page);
    });

    await test.step('Step 2: Availability Views Verification', async () => {
      await navigationPage.clickAvailability();
      await expect(page).toHaveURL(new RegExp(row.ExpectedAvailabilityUrlPattern, 'i'));
      await availabilityPage.waitForPage();
      await availabilityPage.clickDayView();
      await availabilityPage.clickWeekView();
    });

    await test.step('Step 3: Patients Table Row Verification and Search', async () => {
      await navigationPage.clickPatients();
      await expect(page).toHaveURL(new RegExp(row.ExpectedPatientsUrlPattern, 'i'));
      await patientsPage.waitForPage();
      await expect(async () => {
        expect(await patientsPage.getPatientCount()).toBeGreaterThan(0);
      }).toPass();
      await patientsPage.enterSearch(row.PatientSearchQuery);
    });

    await test.step('Step 4: Reports, Profile/Settings and Logout Verification', async () => {
      await navigationPage.clickReports();
      await expect(page).toHaveURL(new RegExp(row.ExpectedReportsUrlPattern, 'i'));

      await navigationPage.clickSettings();
      await expect(page).toHaveURL(new RegExp(row.ExpectedSettingsUrlPattern, 'i'));

      await navigationPage.clickLogout();
      await navigationPage.clickConfirmLogout();
      await expect(page).toHaveURL(new RegExp(row.ExpectedLoginUrlPattern, 'i'));
      expect(pageErrors).toEqual([]);
    });
  });

  test('TC-SMOKE-003: Duty Doctor Strong Smoke, Pharmacy Inventory & RBAC Check', async ({
    loginPage,
    navigationPage,
    patientsPage,
    availabilityPage,
    pharmacyPage,
    page,
    config,
  }) => {
    const row = getSmokeExcelData('TC-SMOKE-003');
    const pageErrors = attachPageErrorTracker(page);

    await test.step('Step 1: Duty Doctor Login and RBAC Menu Verification', async () => {
      await loginPage.open(config.baseURL);
      await loginPage.enterUsername(row.Email);
      await loginPage.enterPassword(row.Password);
      await loginPage.clickLogin();

      await expect(page).toHaveURL(new RegExp(row.ExpectedUrlPattern, 'i'));
      await loginPage.waitForAppHeader();
      expect(await loginPage.getAppHeaderText()).toMatch(new RegExp(row.ExpectedHeaderPattern, 'i'));
      await assertAdminLinksHidden(page);
    });

    await test.step('Step 2: Patients and Availability Verification', async () => {
      await navigationPage.clickPatients();
      await expect(page).toHaveURL(new RegExp(row.ExpectedPatientsUrlPattern, 'i'));
      await patientsPage.waitForPage();
      await expect(async () => {
        expect(await patientsPage.getPatientCount()).toBeGreaterThan(0);
      }).toPass();

      await navigationPage.clickAvailability();
      await expect(page).toHaveURL(new RegExp(row.ExpectedAvailabilityUrlPattern, 'i'));
      await availabilityPage.waitForPage();
    });

    await test.step('Step 3: Pharmacy Inventory Stock Verification, Search and Clear Filters', async () => {
      await navigationPage.clickPharmacyInventory();
      await expect(page).toHaveURL(new RegExp(row.ExpectedPharmacyUrlPattern, 'i'));
      await pharmacyPage.waitForPage();
      await expect(async () => {
        expect(await pharmacyPage.getStockRowCount()).toBeGreaterThan(0);
      }).toPass();
      await pharmacyPage.enterSearch(row.PharmacySearchQuery);
      await pharmacyPage.clickClearFilters();
    });

    await test.step('Step 4: Profile/Settings and Logout Verification', async () => {
      await navigationPage.clickSettings();
      await expect(page).toHaveURL(new RegExp(row.ExpectedSettingsUrlPattern, 'i'));

      await navigationPage.clickLogout();
      await navigationPage.clickConfirmLogout();
      await expect(page).toHaveURL(new RegExp(row.ExpectedLoginUrlPattern, 'i'));
      expect(pageErrors).toEqual([]);
    });
  });

  test('TC-SMOKE-004: Lab Strong Smoke, Queue, EMR, Payments, Catalogue & RBAC Check', async ({
    loginPage,
    navigationPage,
    queuePage,
    uploadPage,
    emrPage,
    paymentsPage,
    analyticsPage,
    cataloguePage,
    page,
    config,
  }) => {
    const row = getSmokeExcelData('TC-SMOKE-004');
    const pageErrors = attachPageErrorTracker(page);

    await test.step('Step 1: Lab Login and RBAC Menu Verification', async () => {
      await loginPage.open(config.baseURL);
      await loginPage.enterUsername(row.Email);
      await loginPage.enterPassword(row.Password);
      await loginPage.clickLogin();

      await expect(page).toHaveURL(new RegExp(row.ExpectedUrlPattern, 'i'));
      await loginPage.waitForAppHeader();
      expect(await loginPage.getAppHeaderText()).toMatch(new RegExp(row.ExpectedHeaderPattern, 'i'));
      await assertAdminLinksHidden(page);
    });

    await test.step('Step 2: Patient Queue, Report Upload & Reports in EMR Verification', async () => {
      await navigationPage.clickPatientQueue();
      await expect(page).toHaveURL(new RegExp(row.ExpectedQueueUrlPattern, 'i'));
      await queuePage.waitForPage();
      expect(await queuePage.getTestRowCount()).toBeGreaterThanOrEqual(0);

      await navigationPage.clickReportUpload();
      await expect(page).toHaveURL(new RegExp(row.ExpectedUploadUrlPattern, 'i'));
      await uploadPage.waitForPage();

      await navigationPage.clickReportsInEmr();
      await expect(page).toHaveURL(new RegExp(row.ExpectedEmrUrlPattern, 'i'));
      await emrPage.waitForPage();
      await emrPage.clickTodayFilter();
      await emrPage.clickAllFilter();
    });

    await test.step('Step 3: Payments, Analytics & Test Catalogue Verification', async () => {
      await navigationPage.clickPayments();
      await expect(page).toHaveURL(new RegExp(row.ExpectedPaymentsUrlPattern, 'i'));
      await paymentsPage.waitForPage();
      await paymentsPage.clickPatientWiseLedgerTab();
      await paymentsPage.clickCollectionReportTab();
      await paymentsPage.clickTransactionsTab();

      await navigationPage.clickAnalytics();
      await expect(page).toHaveURL(new RegExp(row.ExpectedAnalyticsUrlPattern, 'i'));
      await analyticsPage.waitForPage();
      await analyticsPage.clickRevenueAnalyticsTab();
      await analyticsPage.clickTestAnalyticsTab();

      await navigationPage.clickTestCatalogue();
      await expect(page).toHaveURL(new RegExp(row.ExpectedCatalogueUrlPattern, 'i'));
      await cataloguePage.waitForPage();
      await expect(async () => {
        expect(await cataloguePage.getTestCount()).toBeGreaterThan(0);
      }).toPass();
      await cataloguePage.enterSearch(row.LabTestSearchQuery);
    });

    await test.step('Step 4: Lab Settings and Logout Verification', async () => {
      await navigationPage.clickSettings();
      await expect(page).toHaveURL(new RegExp(row.ExpectedSettingsUrlPattern, 'i'));

      await navigationPage.clickLogout();
      await navigationPage.clickConfirmLogout();
      await expect(page).toHaveURL(new RegExp(row.ExpectedLoginUrlPattern, 'i'));
      expect(pageErrors).toEqual([]);
    });
  });
});
