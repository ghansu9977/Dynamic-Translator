/**
 * Browser-side 7-tab Excel (.xlsx) and JSON export for RozgarTools Advanced Website QA Tester.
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

  function safeCellText(val) {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (/^[=+\-@\t\r]/.test(str)) return "'" + str;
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
      ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: ws.columnCount } };
    }
  }

  function applyStatusFill(cell, val) {
    const map = {
      Critical: 'FFFEE2E2',
      High: 'FFFFEDD5',
      Medium: 'FFFEF9C3',
      Low: 'FFDBEAFE',
      Passed: 'FFD1FAE5',
      Pass: 'FFD1FAE5',
      Tested: 'FFD1FAE5',
      Failed: 'FFFEE2E2',
      Fail: 'FFFEE2E2',
      Partial: 'FFFEF3C7',
      Blocked: 'FFE2E8F0',
      'Not Applicable': 'FFF1F5F9',
      'Not Tested': 'FFF1F5F9',
      'Needs Manual Review': 'FFFEF3C7'
    };
    const argb = map[val];
    if (argb) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb } };
  }

  function addExecutiveSummarySheet(wb, report) {
    const ws = wb.addWorksheet('Executive Summary');
    ws.columns = [
      { header: 'Metric / Field', key: 'field', width: 34 },
      { header: 'Value', key: 'value', width: 70 }
    ];
    styleHeaderRow(ws);

    const cov = report.coverage || {};
    const sum = report.summary || {};
    const env = report.environment || {};
    const sev = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    for (const f of report.findings || []) {
      if (sev[f.severity] !== undefined) sev[f.severity]++;
    }

    const rows = [
      ['Target URL', safeCellText(report.target)],
      ['Detected Site Profile', safeCellText(report.siteProfile?.detectedType || 'Unknown')],
      ['Audit Status', safeCellText(report.status)],
      ['Started At', safeCellText(report.startedAt)],
      ['Completed At', safeCellText(report.completedAt)],
      ['Environment', safeCellText(`${env.browser || 'Chromium'} (${(env.viewports || []).join(', ')}) | ${env.mode || 'read-only'}`)],
      ['Unique Pages Loaded / Attempted / Max', `${cov.pagesLoaded ?? 0} / ${cov.pagesAttempted ?? 0} / ${cov.maxPages ?? 0}`],
      ['Total Viewport Runs', cov.viewportRuns ?? 0],
      ['Test Cases Passed / Failed / Partial / Blocked', `${sum.passed ?? 0} / ${sum.failed ?? 0} / ${sum.partial ?? 0} / ${sum.blocked ?? 0}`],
      ['Confirmed Bugs Total', (report.findings || []).length],
      ['Severity Breakdown (Critical / High / Medium / Low)', `${sev.Critical} / ${sev.High} / ${sev.Medium} / ${sev.Low}`],
      ['Needs Review Observations', (report.observations || []).length],
      ['Skipped / Blocked Scenarios', (report.skippedTests || []).length],
      ['Limitations', safeCellText((report.limitations || []).join(' | '))]
    ];
    for (const [field, value] of rows) {
      const r = ws.addRow({ field, value });
      r.alignment = { wrapText: true, vertical: 'top' };
    }
  }

  function addConfirmedBugsSheet(wb, findings) {
    const ws = wb.addWorksheet('Confirmed Bugs');
    ws.columns = [
      { header: 'Bug ID', key: 'id', width: 11 },
      { header: 'Module', key: 'module', width: 15 },
      { header: 'Severity', key: 'severity', width: 11 },
      { header: 'Priority', key: 'priority', width: 9 },
      { header: 'Defect Title', key: 'title', width: 34 },
      { header: 'Viewport', key: 'vp', width: 18 },
      { header: 'Reproduction Steps', key: 'steps', width: 36 },
      { header: 'Expected Result', key: 'expected', width: 28 },
      { header: 'Actual Result', key: 'actual', width: 30 },
      { header: 'Selector', key: 'selector', width: 22 },
      { header: 'Page URL', key: 'url', width: 34 },
      { header: 'Evidence', key: 'evidence', width: 30 },
      { header: 'Suggested Fix', key: 'fix', width: 34 },
      { header: 'Reproducibility', key: 'repro', width: 14 },
      { header: 'Status', key: 'status', width: 10 }
    ];
    styleHeaderRow(ws);

    for (const b of findings || []) {
      const ev = b.evidence || {};
      const evText = [ev.kind, ev.value, ev.selector, ev.targetUrl].filter(Boolean).join(' | ');
      const row = ws.addRow({
        id: safeCellText(b.id),
        module: safeCellText(b.module || b.category),
        severity: safeCellText(b.severity),
        priority: safeCellText(b.priority),
        title: safeCellText(b.title),
        vp: safeCellText(b.browserViewport || ''),
        steps: safeCellText((b.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')),
        expected: safeCellText(b.expected),
        actual: safeCellText(b.actual),
        selector: safeCellText(b.selector || ev.selector || ''),
        url: isValidHttpUrl(b.url) ? { text: safeCellText(b.url), hyperlink: b.url } : safeCellText(b.url),
        evidence: safeCellText(evText),
        fix: safeCellText(b.suggestedFix),
        repro: safeCellText(b.reproducibility || 'Confirmed'),
        status: 'Open'
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applyStatusFill(row.getCell('severity'), b.severity);
    }
  }

  function addTestCasesSheet(wb, testCases) {
    const ws = wb.addWorksheet('Executed Test Cases');
    ws.columns = [
      { header: 'ID', key: 'id', width: 11 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Page URL', key: 'url', width: 36 },
      { header: 'Viewport', key: 'vp', width: 14 },
      { header: 'Scenario', key: 'scenario', width: 34 },
      { header: 'Outcome', key: 'outcome', width: 16 },
      { header: 'Actual Evidence', key: 'result', width: 36 },
      { header: 'Linked Bug IDs', key: 'bugs', width: 16 }
    ];
    styleHeaderRow(ws);

    for (const tc of testCases || []) {
      const row = ws.addRow({
        id: safeCellText(tc.id),
        category: safeCellText(tc.category),
        url: isValidHttpUrl(tc.url) ? { text: safeCellText(tc.url), hyperlink: tc.url } : safeCellText(tc.url),
        vp: safeCellText(tc.viewport || ''),
        scenario: safeCellText(tc.scenario),
        outcome: safeCellText(tc.outcome),
        result: safeCellText(tc.result),
        bugs: safeCellText((tc.findingIds || []).join(', '))
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applyStatusFill(row.getCell('outcome'), tc.outcome);
    }
  }

  function addObservationsSheet(wb, observations) {
    const ws = wb.addWorksheet('Needs Review Observations');
    ws.columns = [
      { header: 'ID', key: 'id', width: 11 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Page URL', key: 'url', width: 34 },
      { header: 'Observation', key: 'observation', width: 40 },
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

  function addPageCoverageSheet(wb, pageCoverage) {
    const ws = wb.addWorksheet('Page Coverage');
    ws.columns = [
      { header: 'URL', key: 'url', width: 42 },
      { header: 'Source', key: 'source', width: 12 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'HTTP Status', key: 'httpStatus', width: 12 },
      { header: 'Detected Type', key: 'pageType', width: 18 },
      { header: 'Notes / Reason', key: 'reason', width: 32 }
    ];
    styleHeaderRow(ws);

    for (const pc of pageCoverage || []) {
      const row = ws.addRow({
        url: isValidHttpUrl(pc.url) ? { text: safeCellText(pc.url), hyperlink: pc.url } : safeCellText(pc.url),
        source: safeCellText(pc.source),
        status: safeCellText(pc.status),
        httpStatus: pc.httpStatus ?? 0,
        pageType: safeCellText(pc.pageType || ''),
        reason: safeCellText(pc.reason || '')
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applyStatusFill(row.getCell('status'), pc.status);
    }
  }

  function addPerformanceSheet(wb, perfList) {
    const ws = wb.addWorksheet('Performance Results');
    ws.columns = [
      { header: 'URL', key: 'url', width: 38 },
      { header: 'Viewport', key: 'vp', width: 14 },
      { header: 'TTFB (ms)', key: 'ttfb', width: 12 },
      { header: 'DCL (ms)', key: 'dcl', width: 12 },
      { header: 'Load (ms)', key: 'load', width: 12 },
      { header: 'FCP (ms)', key: 'fcp', width: 12 },
      { header: 'Requests', key: 'reqs', width: 11 },
      { header: 'Transfer Bytes', key: 'bytes', width: 15 },
      { header: 'Slow Resources (>1.5s)', key: 'slow', width: 30 },
      { header: 'Large Resources (>300KB)', key: 'large', width: 30 }
    ];
    styleHeaderRow(ws);

    for (const p of perfList || []) {
      const row = ws.addRow({
        url: isValidHttpUrl(p.url) ? { text: safeCellText(p.url), hyperlink: p.url } : safeCellText(p.url),
        vp: safeCellText(p.viewport),
        ttfb: p.ttfbMs ?? 'N/A',
        dcl: p.domContentLoadedMs ?? 'N/A',
        load: p.loadMs ?? 'N/A',
        fcp: p.fcpMs ?? 'N/A',
        reqs: p.requestCount ?? 0,
        bytes: p.totalTransferBytes ?? 0,
        slow: safeCellText((p.slowResources || []).join(', ')),
        large: safeCellText((p.largeResources || []).join(', '))
      });
      row.alignment = { wrapText: true, vertical: 'top' };
    }
  }

  function addSkippedSheet(wb, skipped) {
    const ws = wb.addWorksheet('Skipped and Blocked Tests');
    ws.columns = [
      { header: 'ID', key: 'id', width: 11 },
      { header: 'Category', key: 'category', width: 15 },
      { header: 'Page URL', key: 'url', width: 36 },
      { header: 'Scenario', key: 'scenario', width: 32 },
      { header: 'Outcome', key: 'outcome', width: 16 },
      { header: 'Reason', key: 'reason', width: 40 }
    ];
    styleHeaderRow(ws);

    for (const s of skipped || []) {
      const row = ws.addRow({
        id: safeCellText(s.id),
        category: safeCellText(s.category),
        url: isValidHttpUrl(s.url) ? { text: safeCellText(s.url), hyperlink: s.url } : safeCellText(s.url),
        scenario: safeCellText(s.scenario),
        outcome: safeCellText(s.outcome),
        reason: safeCellText(s.reason)
      });
      row.alignment = { wrapText: true, vertical: 'top' };
      applyStatusFill(row.getCell('outcome'), s.outcome);
    }
  }

  async function downloadXlsx(report) {
    if (!report) return;
    const ExcelJS = await getLocalExcelJS();
    const wb = new ExcelJS.Workbook();
    wb.creator = 'RozgarTools Website QA Tester';
    wb.created = new Date();

    addExecutiveSummarySheet(wb, report);
    addConfirmedBugsSheet(wb, report.findings);
    addTestCasesSheet(wb, report.testCases);
    addObservationsSheet(wb, report.observations);
    addPageCoverageSheet(wb, report.pageCoverage);
    addPerformanceSheet(wb, report.performanceMetrics);
    addSkippedSheet(wb, report.skippedTests);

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
