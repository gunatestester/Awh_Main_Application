/**
 * @file testDataLoader.ts
 * @description
 * Generic Excel Test Data Loader for Web UI automation (`sample/web/*.xlsx`).
 * All test data and credentials are loaded strictly from Excel files.
 */

import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
import * as XLSX from 'xlsx';

dotenv.config();

/**
 * Resolves Excel file paths relative to both process.cwd() and __dirname.
 */
function resolveCandidatePaths(fileName: string): string[] {
  const customWebDir = process.env.SAMPLE_WEB_DIR ? [path.resolve(process.cwd(), process.env.SAMPLE_WEB_DIR, fileName)] : [];
  return [
    ...customWebDir,
    path.resolve(process.cwd(), 'sample', 'web', fileName),
    path.resolve(process.cwd(), 'sample', 'api', fileName),
    path.resolve(process.cwd(), 'sample', fileName),
    path.resolve(__dirname, '..', '..', 'sample', 'web', fileName),
    path.resolve(__dirname, '..', '..', 'sample', 'api', fileName),
    path.resolve(__dirname, '..', '..', 'sample', fileName),
    path.resolve(__dirname, '..', 'sample', 'web', fileName),
    path.resolve(__dirname, '..', 'sample', 'api', fileName),
    path.resolve(__dirname, '..', 'sample', fileName)
  ];
}

export interface ScenarioRecord {
  Scenario: string;
  TestCaseId: string;
  TestTitle?: string;
  Email: string;
  Password: string;
  Role?: string;
  ExpectedUrlPattern: string;
  ExpectedResult?: string;
  Preconditions?: string;
  OverallExpectedResult?: string;
  Priority?: string;
  [key: string]: any;
}

function unwrapExcelQuotedStrings(rawRow: Record<string, any>): Record<string, any> {
  const cleaned: Record<string, any> = {};
  for (const [k, v] of Object.entries(rawRow)) {
    cleaned[k] = typeof v === 'string' && /^".*"$/.test(v) ? v.slice(1, -1) : v;
  }
  return cleaned;
}

/**
 * Splits a pipe- or comma-delimited Excel cell value directly from `row.<Column>`.
 */
export function splitExcelList(rawValue: unknown): string[] {
  if (rawValue === undefined || rawValue === null) return [];
  const raw = String(rawValue).trim();
  if (!raw) return [];
  if (raw.includes('|')) {
    return raw.split('|').map((s) => s.trim().replace(/^"(.*)"$/, '$1'));
  }
  return raw.split(',').map((s) => s.trim().replace(/^"(.*)"$/, '$1')).filter(Boolean);
}

/**
 * Normalizes any raw Excel row object into a typed ScenarioRecord.
 */
function normalizeRecord(rawRow: Record<string, any>, defaultScenario: string = 'Scenario'): ScenarioRecord {
  const row = unwrapExcelQuotedStrings(rawRow);
  const scenario = String(row['Scenario'] || row['scenario'] || row['TestCaseId'] || defaultScenario).trim();
  const testCaseId = String(row['TestCaseId'] || row['testCaseId'] || scenario).trim();
  const email = String(row['Email'] || row['email'] || '').trim();
  const password = String(row['Password'] ?? row['password'] ?? '').trim();
  const expectedUrlPattern = String(row['ExpectedUrlPattern'] ?? row['expectedUrlPattern'] ?? '').trim();
  const testTitle = String(row['TestTitle'] || row['testTitle'] || row['title'] || '').trim();
  const expectedResult = String(row['ExpectedResult'] || row['expectedResult'] || '').trim();
  const preconditions = String(row['Preconditions'] || row['preconditions'] || '').trim();
  const overallExpectedResult = String(row['OverallExpectedResult'] || row['overallExpectedResult'] || expectedResult).trim();
  const priority = String(row['Priority'] || row['priority'] || '').trim();

  return {
    ...row,
    Scenario: scenario,
    TestCaseId: testCaseId,
    Email: email,
    Password: password,
    ExpectedUrlPattern: expectedUrlPattern,
    TestTitle: testTitle,
    ExpectedResult: expectedResult,
    Preconditions: preconditions,
    OverallExpectedResult: overallExpectedResult,
    Priority: priority,
  };
}

/**
 * Reads all rows from a specific sheet in a target Excel file.
 */
export function getSheetRows(fileName: string, sheetName: string): any[] {
  const xlsxCandidates = resolveCandidatePaths(fileName);
  const xlsxLib: any = (XLSX as any).readFile ? XLSX : ((XLSX as any).default || XLSX);
  for (const p of xlsxCandidates) {
    if (fs.existsSync(p)) {
      const wb = xlsxLib.readFile(p);
      if (wb.Sheets[sheetName]) {
        return XLSX.utils.sheet_to_json(wb.Sheets[sheetName]);
      }
    }
  }
  return [];
}

/**
 * Retrieves a single test case row from `sample/web/web_testdata.xlsx` (`Login` sheet).
 */
export function getLoginExcelData(testCaseId: string): ScenarioRecord {
  const rows = getSheetRows('web_testdata.xlsx', 'Login');
  const found = rows.find((r: any) =>
    (r.TestCaseId || r.Scenario || '').trim().toLowerCase() === testCaseId.trim().toLowerCase()
  );
  if (found) {
    return normalizeRecord(found, testCaseId);
  }
  throw new Error(`Login Excel row for TestCaseId "${testCaseId}" not found in web_testdata.xlsx [Login]`);
}

/**
 * Retrieves all Login rows from `sample/web/web_testdata.xlsx` (`Login` sheet).
 */
export function getAllLoginRows(): ScenarioRecord[] {
  return getSheetRows('web_testdata.xlsx', 'Login').map((r: any) =>
    normalizeRecord(r, r.TestCaseId || r.Scenario || '')
  );
}

/**
 * Retrieves a single test case row from `sample/web/web_testdata.xlsx` (`Smoke` sheet).
 */
export function getSmokeExcelData(testCaseId: string): ScenarioRecord {
  const rows = getSheetRows('web_testdata.xlsx', 'Smoke');
  const found = rows.find((r: any) =>
    (r.TestCaseId || r.Scenario || '').trim().toLowerCase() === testCaseId.trim().toLowerCase()
  );
  if (found) {
    return normalizeRecord(found, testCaseId);
  }
  throw new Error(`Smoke Excel row for TestCaseId "${testCaseId}" not found in web_testdata.xlsx [Smoke]`);
}

/**
 * Generic scenario lookup used by test fixtures for attaching Excel preconditions.
 */
export function getScenarioData(scenarioId: string): ScenarioRecord {
  const normalized = scenarioId.trim().toUpperCase();
  if (normalized.startsWith('TC-SMOKE-')) {
    return getSmokeExcelData(scenarioId);
  }
  return getLoginExcelData(scenarioId);
}

/**
 * Extracts a key=value parameter cleanly from a row's pipe-delimited `TestData` string
 * (or an exact matching column property if present).
 */
export function getTestDataParam(row: Record<string, any>, key: string): string {
  if (!row || !key) return '';
  if (row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== '') {
    return String(row[key]).trim().replace(/^"(.*)"$/, '$1');
  }
  const td = String(row.TestData || '').trim();
  if (!td) return '';
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = td.match(new RegExp(`(?:^|\\|)\\s*${escaped}\\s*=([^|]*)`, 'i'));
  return match ? match[1].trim().replace(/^"(.*)"$/, '$1') : '';
}

/**
 * Extracts a list from an explicit Excel column or `TestData` parameter key.
 */
export function getTestDataList(row: Record<string, any>, key: string): string[] {
  if (!row || !key) return [];
  if (row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== '') {
    const rawCol = String(row[key]).trim();
    if (rawCol.includes('|')) {
      return rawCol.split('|').map((s) => s.trim().replace(/^"(.*)"$/, '$1'));
    }
    return rawCol.split(',').map((s) => s.trim().replace(/^"(.*)"$/, '$1')).filter(Boolean);
  }
  const val = getTestDataParam(row, key);
  if (!val) return [];
  if (val.includes('|')) {
    return val.split('|').map((s) => s.trim().replace(/^"(.*)"$/, '$1'));
  }
  return val.split(',').map((s) => s.trim().replace(/^"(.*)"$/, '$1')).filter(Boolean);
}
