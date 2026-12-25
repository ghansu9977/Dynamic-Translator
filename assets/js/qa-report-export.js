/**
 * Browser-side 4-tab Excel (.xlsx) and JSON export for RozgarTools Website QA Tester.
 * Lazy-loads pinned local ExcelJS only when user exports. Zero server persistence.
 */
(function (global) {
  let excelJsPromise = null;

  function getLocalExcelJS() {
    if (global.ExcelJS) return Promise.resolve(global.ExcelJS);
    if (!excelJsPromise) {
      excelJsPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = '../assets/vendor/exceljs.min.js';
        s.onload = () => resolve(global.ExcelJS);
        s.onerror = () => reject(new Error('Failed to load local ExcelJS bundle'));
        document.head.appendChild(s);
      });
    }
    return excelJsPromise;
  }

  // Spreadsheet formula injection neutralization: always store untrusted text safely.
  function safeCellText(val) {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (/^[=+\-@\t\r]/.test(str)) {
      return "'" + str;
    }
    return str;
  }

  function isValidHttpUrl(str) {
    if (!str) return false;
    try {
      const u = new URL(String(str));
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function styleHeaderRow(ws) {
    const header = ws.getRow(1);
    header.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    header.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } };
    header.alignment = { vertical: 'middle', wrapText: true };
    header.height = 24;
    ws.views = [{ state: 'frozen', ySplit: 1 }];
    if (ws.columnCount > 0) {
      ws.autoFilter = {
        from: { row: 1, column: 1 },
        to: { row: 1, column: ws.columnCount }
      };
    }
  }

  function applySeverityFill(cell, val) {
    const map = {
      Critical: 'FFFEE2E2',
      High: 'FFFFEDD5',
      Medium: 'FFFEF9C3',
      Low: 'FFDBEAFE',
      Pass: 'FFD1FAE5',
      Fail: 'FFFEE2E2',
      Partial: 'FFFEF3C7',
      Blocked: 'FFE2E8F0'
    };
    const argb = map[val];
    if (argb) {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb } };
    }
  }

  function addSummarySheet(wb, report) {
    const ws = wb.addWorksheet('Summary');
    ws.columns = [
      { header: 'Metric / Field', key: 'field', width: 32 },
      { header: 'Value', key: 'value', width: 65 }
    ];
    styleHeaderRow(ws);

    const cov = report.coverage || {};
    const sum = report.summary || {};
    const env = report.environment || {};
    const sevCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    for (const f of report.findings || []) {
      if (sevCounts[f.severity] !== undefined) sevCounts[f.severity]++;
    }

    const rows = [
      ['Target URL', safeCellText(report.target)],
      ['Audit Status', safeCellText(report.status)],
      ['Started At', safeCellText(report.startedAt)],
      ['Completed At', safeCellText(report.completedAt)],
      ['Environment', safeCellText(`${env.browser || 'Chromium'} (${(env.viewports || []).join(', ')}) | ${env.mode || 'read-only'}`)],
      ['Pages Attempted / Loaded / Max', `${cov.pagesAttempted ?? 0} / ${cov.pagesLoaded ?? 0} / ${cov.maxPages ?? 0}`],
      ['Test Cases Passed', sum.passed ?? 0],
      ['Test Cases Failed', sum.failed ?? 0],
      ['Test Cases Partial', sum.partial ?? 0],
      ['Test Cases Blocked', sum.blocked ?? 0],
      ['Confirmed Findings Total', (report.findings || []).length],
      ['Critical / High / Medium / Low', `${sevCounts.Critical} / ${sevCounts.High} / ${sevCounts.Medium} / ${sevCounts.Low}`],
      ['Observations (Needs Review)', (report.observations || []).length],
      ['Limitations', safeCellText((report.limitations || []).join(' | '))]
    ];

    for (const [field, value] of rows) {
      const r = ws.addRow({ field, value });
      r.alignment = { wrapText: true, vertical: 'top' };
    }
  }

  function addBugsSheet(wb, findings) {
    const ws = wb.addWorksheet('Bugs');
    ws.columns = [
      { header: 'Bug ID', key: 'id', width: 12 },
      { header: 'Category', key: 'category', width: 16 },
      { header: 'Severity', key: 'severity', width: 12 },
      { header: 'Priority', key: 'priority', width: 10 },
      { header: 'Defect Title', key: 'title', width: 34 },
      { header: 'Reproduction Steps', key: 'steps', width: 36 },
      { header: 'Expected Result', key: 'expected', width: 30 },
      { header: 'Actual Result', key: 'actual', width: 30 },
      { header: 'Evidence URL', key: 'url', width: 34 },
      { header: 'Evidence Details', key: 'evidence', width: 32 },
      { header: 'Suggested Fix', key: 'fix', width: 34 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Owner', key: 'owner', width: 14 },
      { header: 'Retest Result', key: 'retest', width: 14 }
    ];
    styleHeaderRow(ws);

    for (const b of findings || []) {
      const ev = b.evidence || {};
      const evText = [ev.kind, ev.value, ev.selector, ev.targetUrl].filter(Boolean).join(' | ');
      const row = ws.addRow({
        id: safeCellText(b.id),
        category: safeCellText(b.category),
        severity: safeCellText(b.severity),
        priority: safeCellText(b.priority),
        title: safeCellText(b.title),
        steps: safeCellText((b.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')),
        expected: safeCellText(b.expected),
        actual: safeCellText(b.actual),
        url: isValidHttpUrl(b.url) ? { text: safeCellText(b.url), hyperlink: b.url } : safeCellText(b.url),
        evidence: safeCellText(evText),
        fix: safeCellText(b.suggestedFix),
        status: 'Open',
        owner: 'Unassigned',
        retest: 'Not run'
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applySeverityFill(row.getCell('severity'), b.severity);
    }
  }

  function addTestCasesSheet(wb, testCases) {
    const ws = wb.addWorksheet('Test Cases');
    ws.columns = [
      { header: 'ID', key: 'id', width: 12 },
      { header: 'Category', key: 'category', width: 16 },
      { header: 'Page URL', key: 'url', width: 36 },
      { header: 'Scenario', key: 'scenario', width: 34 },
      { header: 'Outcome', key: 'outcome', width: 12 },
      { header: 'Actual Evidence', key: 'result', width: 36 },
      { header: 'Linked Bug IDs', key: 'bugs', width: 18 }
    ];
    styleHeaderRow(ws);

    for (const tc of testCases || []) {
      const row = ws.addRow({
        id: safeCellText(tc.id),
        category: safeCellText(tc.category),
        url: isValidHttpUrl(tc.url) ? { text: safeCellText(tc.url), hyperlink: tc.url } : safeCellText(tc.url),
        scenario: safeCellText(tc.scenario),
        outcome: safeCellText(tc.outcome),
        result: safeCellText(tc.result),
        bugs: safeCellText((tc.findingIds || []).join(', '))
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applySeverityFill(row.getCell('outcome'), tc.outcome);
    }
  }

  function addObservationsSheet(wb, observations) {
    const ws = wb.addWorksheet('Observations');
    ws.columns = [
      { header: 'ID', key: 'id', width: 12 },
      { header: 'Category', key: 'category', width: 16 },
      { header: 'Page URL', key: 'url', width: 34 },
      { header: 'Observation', key: 'observation', width: 38 },
      { header: 'Verification Needed', key: 'verification', width: 34 },
      { header: 'Recommendation', key: 'recommendation', width: 34 }
    ];
    styleHeaderRow(ws);

    for (const obs of observations || []) {
      const row = ws.addRow({
        id: safeCellText(obs.id),
        category: safeCellText(obs.category),
        url: isValidHttpUrl(obs.url) ? { text: safeCellText(obs.url), hyperlink: obs.url } : safeCellText(obs.url),
        observation: safeCellText(obs.observation),
        verification: safeCellText(obs.verificationNeeded || 'Manual review'),
        recommendation: safeCellText(obs.recommendation)
      });
      row.alignment = { wrapText: true, vertical: 'top' };
    }
  }

  async function downloadXlsx(report) {
    if (!report) return;
    const ExcelJS = await getLocalExcelJS();
    const wb = new ExcelJS.Workbook();
    wb.creator = 'RozgarTools Website QA Tester';
    wb.created = new Date();

    addSummarySheet(wb, report);
    addBugsSheet(wb, report.findings);
    addTestCasesSheet(wb, report.testCases);
    addObservationsSheet(wb, report.observations);

    const bytes = await wb.xlsx.writeBuffer();
    const blob = new Blob([bytes], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = 'RozgarTools_Website_QA_Report.xlsx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  function downloadJsonReport(report) {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = 'RozgarTools_Website_QA_Report.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  global.RozgarQAExport = { downloadXlsx, downloadJsonReport, safeCellText, isValidHttpUrl };
})(window);
