/**
 * @file excelReportGenerator.ts
 * @description
 * Generates a clean, human-readable Excel Execution Report (`output/test-report-results.xlsx`)
 * with consolidated single-column TestData, real executed Steps, ExpectedResult, ActualResult,
 * and auto-calculated column widths + row heights so full text is visible.
 */

import fs from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';
import { getScenarioData } from './testDataLoader';

export interface ExcelReportRow {
  TestCaseId: string;
  TestCaseTitle: string;
  TestType: string;
  TestData: string;
  Steps: string;
  ExpectedResult: string;
  ActualResult: string;
  Status: string;
}

const EXCLUDED_DATA_KEYS = new Set([
  'Scenario',
  'TestCaseId',
  'TestTitle',
  'TestType',
  'Preconditions',
  'ExpectedResult',
  'OverallExpectedResult',
  'DetailedExecutionSteps',
  'StepExpectedResults',
  'Priority',
  'Module',
  'Submodule',
  'TestScenario',
  'Category',
]);

function extractStepsRecursive(steps: any[], prefix = '', out: string[] = []): string[] {
  if (!Array.isArray(steps)) return out;
  steps.forEach((s, idx) => {
    const title = String(s?.title || '').trim();
    if (title) {
      const label = prefix ? `${prefix}.${idx + 1}` : `${out.length + 1}`;
      const statusTag = s?.error ? ' [FAILED]' : '';
      out.push(`${label}. ${title}${statusTag}`);
    }
    if (Array.isArray(s?.steps) && s.steps.length > 0 && !prefix) {
      // Include sub-steps cleanly if needed
      s.steps.forEach((sub: any) => {
        const subTitle = String(sub?.title || '').trim();
        if (subTitle) {
          out.push(`   - ${subTitle}${sub?.error ? ' [FAILED]' : ''}`);
        }
      });
    }
  });
  return out;
}

function buildConsolidatedTestData(scenarioId: string): { testData: string; expectedResult: string; testType: string } {
  if (!scenarioId || scenarioId === 'N/A') {
    return { testData: '', expectedResult: '', testType: 'General' };
  }
  try {
    const row = getScenarioData(scenarioId);
    const pairs: string[] = [];
    for (const [k, v] of Object.entries(row)) {
      if (EXCLUDED_DATA_KEYS.has(k)) continue;
      if (v === undefined || v === null) continue;
      const valStr = String(v).trim();
      if (!valStr) continue;
      const displayVal = /password/i.test(k) ? '********' : valStr;
      pairs.push(`${k}: ${displayVal}`);
    }
    const testType = scenarioId.startsWith('TC-SMOKE')
      ? 'Smoke'
      : scenarioId.startsWith('TC-LOGIN')
        ? 'Login'
        : String(row.TestType || row.Role || 'Web');
    return {
      testData: pairs.join('\n'),
      expectedResult: String(row.OverallExpectedResult || row.ExpectedResult || '').trim(),
      testType,
    };
  } catch {
    return { testData: '', expectedResult: '', testType: scenarioId.includes('HMS') || scenarioId.includes('ORCH') ? 'API' : 'Web' };
  }
}

interface TopStepSummary {
  cleanTitle: string;
  failed: boolean;
  subActions: string[];
  failedSubAction?: string;
}

function extractTopSteps(steps: any[]): TopStepSummary[] {
  if (!Array.isArray(steps)) return [];
  return steps
    .map((s) => {
      const raw = String(s?.title || '').trim();
      const cleanTitle = raw.replace(/^Step\s+\d+:\s*/i, '').trim();
      const subs = Array.isArray(s?.steps) ? s.steps : [];
      const subActions: string[] = [];
      let failedSubAction: string | undefined;
      for (const sub of subs) {
        const subTitle = String(sub?.title || '').trim();
        if (!subTitle) continue;
        subActions.push(subTitle);
        if (sub?.error && !failedSubAction) {
          failedSubAction = subTitle;
        }
      }
      return {
        cleanTitle,
        failed: Boolean(s?.error) || Boolean(failedSubAction),
        subActions,
        failedSubAction,
      };
    })
    .filter((s) => s.cleanTitle.length > 0);
}

function summarizeSubActions(subActions: string[]): string {
  if (subActions.length === 0) return 'completed and verified as expected';
  const cleaned = subActions.map((a) => a.charAt(0).toLowerCase() + a.slice(1));
  if (cleaned.length <= 5) {
    return joinNaturalList(cleaned);
  }
  return `${cleaned.slice(0, 4).join(', ')}, and ${cleaned.length - 4} more verified action(s) ending with ${cleaned[cleaned.length - 1]}`;
}

function joinNaturalList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function formatExpectedResultSentence(rawExpected: string, cleanTitle: string): string {
  const base = String(rawExpected || '').trim().replace(/\.+$/, '');
  if (!base) {
    const titleBase = String(cleanTitle || 'the test scenario').trim().replace(/\.+$/, '');
    return `${titleBase} should complete successfully without any errors.`;
  }
  if (/\b(should|must|is expected to|are expected to)\b/i.test(base)) {
    return `${base.charAt(0).toUpperCase() + base.slice(1)}.`;
  }

  let sentence = base
    .replace(/\blogs in\b/gi, 'should log in')
    .replace(/\baccesses\b/gi, 'should access')
    .replace(/\bverifies\b/gi, 'verify')
    .replace(/\bsees\b/gi, 'see')
    .replace(/,\s+and\s+([^,]+?\s+(?:are|is)\s+hidden)$/i, ', and confirm $1')
    .replace(/\bpass with\b/i, 'should pass with')
    .replace(/\blog in simultaneously\b/i, 'should log in simultaneously');

  if (!/\b(should|must)\b/i.test(sentence)) {
    sentence = `${sentence} should work as expected`;
  }

  return `${sentence.charAt(0).toUpperCase() + sentence.slice(1)}.`;
}

function formatActualResultSentence(
  status: string,
  durationSec: string,
  topSteps: TopStepSummary[],
  totalStepCount: number,
  errMsg: string
): string {
  if (status === 'SKIPPED') {
    return 'Test execution was skipped; no steps or assertions were run.';
  }

  if (status === 'PASS') {
    if (topSteps.length > 0) {
      const phaseBullets = topSteps
        .map((s) => `• ${s.cleanTitle}: Verified ${summarizeSubActions(s.subActions)}.`)
        .join('\n');
      return `Passed in ${durationSec}s (${topSteps.length} phases, ${totalStepCount} recorded actions) with zero errors:\n${phaseBullets}`;
    }
    if (totalStepCount > 0) {
      return `Passed in ${durationSec}s. All ${totalStepCount} recorded actions and response/UI assertions completed with zero errors.`;
    }
    return `Passed in ${durationSec}s. All assertions completed as expected with zero errors.`;
  }

  const failedStep = topSteps.find((s) => s.failed);
  const passedBefore = topSteps.filter((s) => !s.failed).map((s) => s.cleanTitle);
  const cleanErr = (errMsg || 'An assertion or step failure occurred').replace(/\s+/g, ' ').trim().slice(0, 260);
  if (failedStep) {
    const actionNote = failedStep.failedSubAction ? ` (action: "${failedStep.failedSubAction}")` : '';
    const priorNote = passedBefore.length > 0 ? `\nCompleted prior phases: ${joinNaturalList(passedBefore)}.` : '';
    return `Failed after ${durationSec}s during "${failedStep.cleanTitle}"${actionNote}.\nObserved error: ${cleanErr}.${priorNote}`;
  }
  return `Failed after ${durationSec}s.\nObserved error: ${cleanErr}.`;
}

function collectSpecsFromSuite(suite: any, rows: ExcelReportRow[], isApi: boolean): void {
  if (!suite) return;
  if (Array.isArray(suite.specs)) {
    for (const spec of suite.specs) {
      const title = String(spec?.title || '');
      const idMatch = title.match(/(TC-[A-Z0-9-]+)/i);
      const testCaseId = idMatch ? idMatch[1].toUpperCase() : 'N/A';
      const cleanTitle = title.replace(/^TC-[A-Z0-9-]+:\s*/i, '').trim() || title;

      for (const testItem of spec.tests || []) {
        const result = Array.isArray(testItem.results) && testItem.results.length > 0
          ? testItem.results[testItem.results.length - 1]
          : null;
        if (!result) continue;

        const rawStatus = String(result.status || 'unknown').toUpperCase();
        const status =
          rawStatus === 'PASSED'
            ? 'PASS'
            : rawStatus === 'SKIPPED'
              ? 'SKIPPED'
              : 'FAIL';

        const durationSec = ((Number(result.duration) || 0) / 1000).toFixed(2);
        const stepLines = extractStepsRecursive(result.steps || []);
        const topSteps = extractTopSteps(result.steps || []);
        const { testData, expectedResult, testType } = buildConsolidatedTestData(testCaseId);

        const annotations = Array.isArray(testItem.annotations) ? testItem.annotations : [];
        const annExpected = annotations.find((a: any) => a.type === 'ExpectedResult')?.description || '';

        const errMsg = String(result?.error?.message || result?.errors?.[0]?.message || '')
          .replace(/\u001b\[[0-9;]*m/g, '')
          .split('\n')
          .slice(0, 3)
          .join(' ')
          .trim();

        const formattedExpected = formatExpectedResultSentence(expectedResult || annExpected, cleanTitle);
        const actualResult = formatActualResultSentence(status, durationSec, topSteps, stepLines.length, errMsg);

        rows.push({
          TestCaseId: testCaseId,
          TestCaseTitle: cleanTitle,
          TestType: isApi ? 'API' : testType,
          TestData: testData || '-',
          Steps: stepLines.length > 0 ? stepLines.join('\n') : '-',
          ExpectedResult: formattedExpected,
          ActualResult: actualResult,
          Status: status,
        });
      }
    }
  }
  if (Array.isArray(suite.suites)) {
    for (const child of suite.suites) {
      collectSpecsFromSuite(child, rows, isApi);
    }
  }
}

function estimateRowHeight(row: ExcelReportRow, colWidths: number[]): number {
  const values = [
    row.TestCaseId,
    row.TestCaseTitle,
    row.TestType,
    row.TestData,
    row.Steps,
    row.ExpectedResult,
    row.ActualResult,
    row.Status,
  ];
  let maxLines = 1;
  values.forEach((val, idx) => {
    const width = Math.max(10, colWidths[idx] - 2);
    const lines = String(val || '').split('\n');
    let wrappedCount = 0;
    for (const line of lines) {
      wrappedCount += Math.max(1, Math.ceil(line.length / width));
    }
    if (wrappedCount > maxLines) maxLines = wrappedCount;
  });
  return Math.min(409, Math.max(24, maxLines * 15 + 10));
}

export function generateExcelExecutionReport(jsonPath: string, isApi: boolean = false): string | null {
  if (!jsonPath || !fs.existsSync(jsonPath)) return null;

  let parsed: any;
  try {
    parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  } catch {
    return null;
  }

  const rows: ExcelReportRow[] = [];
  for (const suite of parsed?.suites || []) {
    collectSpecsFromSuite(suite, rows, isApi);
  }
  if (rows.length === 0) return null;

  const colWidths = [16, 40, 12, 46, 65, 62, 70, 12];
  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = colWidths.map((wch) => ({ wch }));
  ws['!rows'] = [
    { hpt: 24 },
    ...rows.map((r) => ({ hpt: estimateRowHeight(r, colWidths) })),
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, isApi ? 'API_Test_Report' : 'Web_Test_Report');

  const outDir = path.join(process.cwd(), 'output');
  const runsDir = path.join(outDir, 'runs');
  fs.mkdirSync(runsDir, { recursive: true });

  const fileName = isApi ? 'api-report-results.xlsx' : 'test-report-results.xlsx';
  const latestPath = path.join(outDir, fileName);
  const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19);
  const archivePath = path.join(runsDir, `${fileName.replace('.xlsx', '')}_${stamp}.xlsx`);

  XLSX.writeFile(wb, latestPath);
  XLSX.writeFile(wb, archivePath);
  console.log(`📗 Generated Excel Execution Report: ${latestPath}`);
  return latestPath;
}
