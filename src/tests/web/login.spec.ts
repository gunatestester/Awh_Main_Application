/**
 * @file login.spec.ts
 * @description
 * Data-driven Web UI Login tests.
 * All credentials and expected URL patterns are loaded from `sample/web/login_testdata.xlsx`.
 */

import { test, expect } from '../../fixtures/testFixtures';
import { BasePage } from '../../pages/BasePage';
import { LoginPage } from '../../pages/LoginPage';
import { getLoginExcelData, ScenarioRecord } from '../../utils/testDataLoader';

async function executeLoginFlow(
  loginPage: LoginPage,
  baseURL: string,
  row: ScenarioRecord
): Promise<void> {
  await loginPage.open(baseURL);
  await loginPage.enterUsername(row.Email);
  await loginPage.enterPassword(row.Password);
  await loginPage.clickLogin();
}

async function verifyPostLogin(
  loginPage: LoginPage,
  page: import('@playwright/test').Page,
  row: ScenarioRecord
): Promise<void> {
  await expect(page).toHaveURL(new RegExp(row.ExpectedUrlPattern, 'i'));
  await loginPage.waitForAppHeader();
  const headerText = await loginPage.getAppHeaderText();
  expect(headerText).toMatch(new RegExp(row.ExpectedHeaderPattern, 'i'));
}

test.describe('Login Suite', () => {
  test('TC-LOGIN-001: Valid Admin Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-001');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-002: Valid Reception Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-002');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-003: Valid Duty Doctor Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-003');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-004: Valid Doctor Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-004');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-005: Valid Lab Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-005');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-006: Valid Pharmacy Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-006');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-007: Valid Nurse Login', async ({ loginPage, page, config }) => {
    const row = getLoginExcelData('TC-LOGIN-007');
    await executeLoginFlow(loginPage, config.baseURL, row);
    await verifyPostLogin(loginPage, page, row);
  });

  test('TC-LOGIN-008: Concurrent Multi-User Login (3 Users Simultaneously)', async ({ config }, testInfo) => {
    const userRows = [
      getLoginExcelData('TC-LOGIN-001'),
      getLoginExcelData('TC-LOGIN-004'),
      getLoginExcelData('TC-LOGIN-005'),
    ];

    const { pages, closeAll } = await BasePage.launchConcurrentPages(userRows.length, testInfo);
    try {
      await Promise.all(
        userRows.map(async (row, index) => {
          const userLoginPage = new LoginPage(pages[index]);
          await executeLoginFlow(userLoginPage, config.baseURL, row);
          await verifyPostLogin(userLoginPage, pages[index], row);
        })
      );
    } finally {
      await closeAll();
    }
  });
});
