/**
 * @file testFixtures.ts
 * @description
 * Custom Playwright Test Fixture Configuration and Dependency Injection Module.
 */

import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { NavigationPage } from '../pages/NavigationPage';
import { DashboardPage } from '../pages/DashboardPage';
import { MasterSetupPage } from '../pages/MasterSetupPage';
import { RosterSchedulesPage } from '../pages/RosterSchedulesPage';
import { ControlsPage } from '../pages/ControlsPage';
import { ReportsPage } from '../pages/ReportsPage';
import { AiInsightsPage } from '../pages/AiInsightsPage';
import { KnowledgeBasePage } from '../pages/KnowledgeBasePage';
import { SettingsPage } from '../pages/SettingsPage';
import { AvailabilityPage } from '../pages/AvailabilityPage';
import { PatientsPage } from '../pages/PatientsPage';
import { PharmacyInventoryPage } from '../pages/PharmacyInventoryPage';
import { PatientQueuePage } from '../pages/PatientQueuePage';
import { ReportUploadPage } from '../pages/ReportUploadPage';
import { ReportsEmrPage } from '../pages/ReportsEmrPage';
import { PaymentsPage } from '../pages/PaymentsPage';
import { AnalyticsPage } from '../pages/AnalyticsPage';
import { TestCataloguePage } from '../pages/TestCataloguePage';
import { getEnvConfig, EnvConfig } from '../utils/env';
import { setupAllureEnvironment } from '../utils/allureSetup';
import { ApiClient } from '../api/core/ApiClient';
import { getScenarioData } from '../utils/testDataLoader';
import { logger } from '../utils/logger';

export type PageFixtures = {
  loginPage: LoginPage;
  navigationPage: NavigationPage;
  dashboardPage: DashboardPage;
  masterSetupPage: MasterSetupPage;
  rosterPage: RosterSchedulesPage;
  controlsPage: ControlsPage;
  reportsPage: ReportsPage;
  aiInsightsPage: AiInsightsPage;
  knowledgeBasePage: KnowledgeBasePage;
  settingsPage: SettingsPage;
  availabilityPage: AvailabilityPage;
  patientsPage: PatientsPage;
  pharmacyPage: PharmacyInventoryPage;
  queuePage: PatientQueuePage;
  uploadPage: ReportUploadPage;
  emrPage: ReportsEmrPage;
  paymentsPage: PaymentsPage;
  analyticsPage: AnalyticsPage;
  cataloguePage: TestCataloguePage;
  config: EnvConfig;
  apiClient: ApiClient;
  excelPreconditions: void;
};

export const test = baseTest.extend<PageFixtures>({
  config: async ({}, use) => {
    setupAllureEnvironment();
    const cfg = getEnvConfig();
    await use(cfg);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  navigationPage: async ({ page }, use) => {
    await use(new NavigationPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  masterSetupPage: async ({ page }, use) => {
    await use(new MasterSetupPage(page));
  },

  rosterPage: async ({ page }, use) => {
    await use(new RosterSchedulesPage(page));
  },

  controlsPage: async ({ page }, use) => {
    await use(new ControlsPage(page));
  },

  reportsPage: async ({ page }, use) => {
    await use(new ReportsPage(page));
  },

  aiInsightsPage: async ({ page }, use) => {
    await use(new AiInsightsPage(page));
  },

  knowledgeBasePage: async ({ page }, use) => {
    await use(new KnowledgeBasePage(page));
  },

  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },

  availabilityPage: async ({ page }, use) => {
    await use(new AvailabilityPage(page));
  },

  patientsPage: async ({ page }, use) => {
    await use(new PatientsPage(page));
  },

  pharmacyPage: async ({ page }, use) => {
    await use(new PharmacyInventoryPage(page));
  },

  queuePage: async ({ page }, use) => {
    await use(new PatientQueuePage(page));
  },

  uploadPage: async ({ page }, use) => {
    await use(new ReportUploadPage(page));
  },

  emrPage: async ({ page }, use) => {
    await use(new ReportsEmrPage(page));
  },

  paymentsPage: async ({ page }, use) => {
    await use(new PaymentsPage(page));
  },

  analyticsPage: async ({ page }, use) => {
    await use(new AnalyticsPage(page));
  },

  cataloguePage: async ({ page }, use) => {
    await use(new TestCataloguePage(page));
  },

  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  excelPreconditions: [async ({}, use, testInfo) => {
    const match = testInfo.title.match(/\[(TC-[A-Z0-9-]+)\]/i);
    if (match) {
      try {
        const row = getScenarioData(match[1]);
        if (row.Preconditions) {
          logger.info(`[${match[1]}] Preconditions: ${row.Preconditions}`);
          testInfo.annotations.push({ type: 'Preconditions', description: row.Preconditions });
        }
        if (row.OverallExpectedResult || row.ExpectedResult) {
          testInfo.annotations.push({
            type: 'ExpectedResult',
            description: row.OverallExpectedResult || row.ExpectedResult,
          });
        }
      } catch {
        // Non-Excel or API-only test ID
      }
    }
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';
