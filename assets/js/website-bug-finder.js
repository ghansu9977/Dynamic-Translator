/**
 * Website QA Tester & Bug Sheet Generator - Frontend Controller
 * Strict in-memory report lifecycle: zero localStorage/sessionStorage/DB persistence.
 * Renders all untrusted report text via textContent only.
 */
(function () {
  const apiMeta = document.querySelector('meta[name="qa-api-base"]');
  const tsMeta = document.querySelector('meta[name="qa-turnstile-sitekey"]');
  const DEFAULT_API_BASE = (window.ROZGAR_QA_API_URL || (apiMeta && apiMeta.content) || 'https://rozgartools-qa-api.onrender.com').replace(/\/+$/, '');
  const TURNSTILE_SITEKEY = (window.ROZGAR_TURNSTILE_SITEKEY || (tsMeta && tsMeta.content) || '').trim();

  let currentReport = null;
  let controller = null;
  let abortReason = null; // 'user' | 'timeout' | null
  let timerInterval = null;
  let requestGen = 0;
  let turnstileWidgetId = null;
  let turnstileToken = '';

  const form = document.getElementById('qa-audit-form');
  const urlInput = document.getElementById('qa-url-input');
  const apiBaseInput = document.getElementById('qa-api-base-input');
  const apiTokenInput = document.getElementById('qa-api-token-input');
  if (apiBaseInput && !apiBaseInput.value) apiBaseInput.value = DEFAULT_API_BASE;
  const scopeSelect = document.getElementById('qa-scope-select');
  const permCheckbox = document.getElementById('qa-permission-check');
  const urlError = document.getElementById('qa-url-error');
  const runBtn = document.getElementById('qa-run-btn');
  const cancelBtn = document.getElementById('qa-cancel-btn');
  const sampleBtn = document.getElementById('qa-sample-btn');
  const clearBtn = document.getElementById('qa-clear-btn');

  const statusBanner = document.getElementById('qa-status-banner');
  const statusStage = document.getElementById('qa-status-stage');
  const statusElapsed = document.getElementById('qa-status-elapsed');

  const resultsSection = document.getElementById('qa-results-section');
  const summaryGrid = document.getElementById('qa-summary-grid');
  const limitationsBox = document.getElementById('qa-limitations-box');
  const sampleNotice = document.getElementById('qa-sample-notice');

  const sevFilter = document.getElementById('qa-filter-severity');
  const catFilter = document.getElementById('qa-filter-category');
  const bugsTbody = document.getElementById('qa-bugs-tbody');
  const testsTbody = document.getElementById('qa-tests-tbody');
  const obsTbody = document.getElementById('qa-obs-tbody');
  const covTbody = document.getElementById('qa-cov-tbody');
  const perfTbody = document.getElementById('qa-perf-tbody');
  const skipTbody = document.getElementById('qa-skip-tbody');

  const dlXlsxBtn = document.getElementById('qa-download-xlsx');
  const dlJsonBtn = document.getElementById('qa-download-json');

  const tabBtns = document.querySelectorAll('.qa-tab-btn');
  const tabPanels = document.querySelectorAll('.qa-tab-panel');
  const turnstileBox = document.getElementById('qa-turnstile-box');

  if (TURNSTILE_SITEKEY && turnstileBox) {
    window.onRozgarTurnstileLoad = function () {
      if (window.turnstile && turnstileWidgetId === null) {
        turnstileWidgetId = window.turnstile.render('#qa-turnstile-box', {
          sitekey: TURNSTILE_SITEKEY,
          callback: function (tok) { turnstileToken = tok || ''; },
          'expired-callback': function () { turnstileToken = ''; }
        });
      }
    };
    const tsScript = document.createElement('script');
    tsScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onRozgarTurnstileLoad';
    tsScript.async = true;
    tsScript.defer = true;
    document.head.appendChild(tsScript);
  }

  // Safe synthetic fixture for local preview & testing without backend
  const SYNTHETIC_FIXTURE = {
    schemaVersion: '1.0',
    isSyntheticFixture: true,
    target: 'https://example-demo-fixture.invalid/',
    startedAt: '2026-12-25T05:00:00Z',
    completedAt: '2026-12-25T05:00:09Z',
    status: 'completed',
    environment: { browser: 'Chromium (Synthetic Fixture)', viewports: ['1366×768', '390×844'], mode: 'read-only' },
    coverage: { pagesAttempted: 2, pagesLoaded: 2, maxPages: 3 },
    summary: { passed: 4, failed: 2, partial: 0, blocked: 0, confirmed: 2, observations: 1 },
    findings: [
      {
        id: 'BUG-001',
        severity: 'Medium',
        priority: 'P2',
        category: 'Links',
        title: 'Internal Help navigation link returns HTTP 404',
        url: 'https://example-demo-fixture.invalid/',
        steps: ['Open the homepage at desktop viewport (1366×768)', 'Check status of visible nav link /help'],
        expected: 'The linked Help destination returns HTTP 200 and renders content',
        actual: 'GET /help returned HTTP 404 Not Found',
        evidence: { kind: 'http-status', value: '404', selector: "nav a[href='/help']", targetUrl: 'https://example-demo-fixture.invalid/help' },
        suggestedFix: 'Update the navigation href or publish the missing /help route.',
        classification: 'confirmed',
        testCaseIds: ['TC-003']
      },
      {
        id: 'BUG-002',
        severity: 'High',
        priority: 'P1',
        category: 'Responsive',
        title: 'Horizontal overflow detected on mobile viewport (390×844)',
        url: 'https://example-demo-fixture.invalid/pricing',
        steps: ['Load /pricing at 390×844 viewport', 'Compare document.documentElement.scrollWidth against innerWidth'],
        expected: 'Page fits within 390px width without horizontal page scrolling',
        actual: 'scrollWidth measured 462px (72px overflow from .pricing-table)',
        evidence: { kind: 'layout-overflow', value: '462px > 390px', selector: '.pricing-table' },
        suggestedFix: 'Wrap .pricing-table in a container with overflow-x: auto and max-width: 100%.',
        classification: 'confirmed',
        testCaseIds: ['TC-005']
      }
    ],
    testCases: [
      { id: 'TC-001', category: 'Navigation', url: 'https://example-demo-fixture.invalid/', scenario: 'Load homepage', outcome: 'Pass', result: 'HTTP 200, DOM rendered', findingIds: [] },
      { id: 'TC-002', category: 'SEO', url: 'https://example-demo-fixture.invalid/', scenario: 'Title & meta description present', outcome: 'Pass', result: 'Title (52 chars) and description present', findingIds: [] },
      { id: 'TC-003', category: 'Links', url: 'https://example-demo-fixture.invalid/', scenario: 'Verify visible navigation links', outcome: 'Fail', result: '1 link (/help) returned HTTP 404', findingIds: ['BUG-001'] },
      { id: 'TC-004', category: 'Console', url: 'https://example-demo-fixture.invalid/', scenario: 'Monitor uncaught JS exceptions', outcome: 'Pass', result: '0 pageerror events observed', findingIds: [] },
      { id: 'TC-005', category: 'Responsive', url: 'https://example-demo-fixture.invalid/pricing', scenario: 'Mobile 390×844 overflow check', outcome: 'Fail', result: 'scrollWidth 462px > 390px', findingIds: ['BUG-002'] },
      { id: 'TC-006', category: 'Accessibility', url: 'https://example-demo-fixture.invalid/', scenario: 'Form label and landmark check', outcome: 'Pass', result: 'All visible inputs labeled', findingIds: [] }
    ],
    observations: [
      {
        id: 'OBS-001',
        category: 'Forms',
        url: 'https://example-demo-fixture.invalid/',
        observation: 'Newsletter form validation is handled via custom JavaScript; native required attribute is absent.',
        verificationNeeded: 'Manual verification in staging to confirm empty submission is blocked.',
        recommendation: 'Add HTML5 required/type attributes alongside JS validation for better accessibility.'
      }
    ],
    limitations: [
      'Synthetic sample fixture for UI and Excel export demonstration — not a live crawl.',
      'Chromium desktop (1366×768) / mobile (390×844) viewport simulation; not real iOS/Android hardware.',
      'Read-only checks only: no login, OTP, payment, or live form submission.'
    ]
  };

  function validateUrl(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return { ok: false, error: 'Please enter a website URL starting with https://' };
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { ok: false, error: 'Only http:// or https:// public URLs are supported.' };
      }
      if (parsed.username || parsed.password) {
        return { ok: false, error: 'URLs containing embedded credentials are not allowed.' };
      }
      const host = parsed.hostname.toLowerCase();
      if (host === 'localhost' || host.endsWith('.local') || /^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        return { ok: false, error: 'Localhost, .local, and raw IP addresses are blocked for security.' };
      }
      return { ok: true, url: parsed.toString() };
    } catch {
      return { ok: false, error: 'Please enter a valid URL (for example: https://example.com/).' };
    }
  }

  function showError(msg) {
    urlError.textContent = msg;
    urlError.classList.add('visible');
  }

  function clearError() {
    urlError.textContent = '';
    urlError.classList.remove('visible');
  }

  function startTimer(startMs) {
    stopTimer();
    statusElapsed.textContent = 'Elapsed: 0s';
    timerInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - startMs) / 1000);
      statusElapsed.textContent = `Elapsed: ${sec}s`;
    }, 500);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function createSafeUrlNode(urlStr) {
    if (window.RozgarQAExport && window.RozgarQAExport.isValidHttpUrl(urlStr)) {
      const a = document.createElement('a');
      a.href = urlStr;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = urlStr;
      a.style.color = '#60a5fa';
      a.style.wordBreak = 'break-all';
      return a;
    }
    const span = document.createElement('span');
    span.textContent = urlStr || '';
    return span;
  }

  function createBadge(text, prefix) {
    const span = document.createElement('span');
    span.className = `qa-badge ${prefix}-${text}`;
    span.textContent = text;
    return span;
  }

  function renderSummary(report) {
    summaryGrid.textContent = '';
    const cov = report.coverage || {};
    const sum = report.summary || {};
    const items = [
      ['Pages Loaded', `${cov.pagesLoaded ?? 0} / ${cov.pagesAttempted ?? 0}`],
      ['Passed', String(sum.passed ?? 0)],
      ['Failed', String(sum.failed ?? 0)],
      ['Partial / Blocked', `${sum.partial ?? 0} / ${sum.blocked ?? 0}`],
      ['Confirmed Bugs', String((report.findings || []).length)],
      ['Needs Review', String((report.observations || []).length)]
    ];
    for (const [label, val] of items) {
      const box = document.createElement('div');
      box.className = 'qa-stat-box';
      const strong = document.createElement('strong');
      strong.textContent = val;
      const span = document.createElement('span');
      span.textContent = label;
      box.appendChild(strong);
      box.appendChild(span);
      summaryGrid.appendChild(box);
    }

    limitationsBox.textContent = '';
    const heading = document.createElement('strong');
    heading.textContent = 'Coverage & Limitations: ';
    limitationsBox.appendChild(heading);
    const limText = document.createTextNode(
      (report.limitations || []).join(' • ') ||
      'Bounded read-only Chromium viewport simulation; manual verification required for business logic.'
    );
    limitationsBox.appendChild(limText);

    sampleNotice.style.display = report.isSyntheticFixture ? 'block' : 'none';
  }

  function renderBugsTable(report) {
    bugsTbody.textContent = '';
    const sev = sevFilter.value;
    const cat = catFilter.value;
    const list = (report.findings || []).filter(f => {
      if (sev !== 'ALL' && f.severity !== sev) return false;
      if (cat !== 'ALL' && f.category !== cat) return false;
      return true;
    });

    if (list.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 7;
      td.textContent = (report.findings || []).length === 0
        ? '0 confirmed findings in sampled checks (note: this does not guarantee zero bugs across the entire website).'
        : 'No findings match the selected filter.';
      tr.appendChild(td);
      bugsTbody.appendChild(tr);
      return;
    }

    for (const b of list) {
      const tr = document.createElement('tr');

      const tdId = document.createElement('td');
      tdId.textContent = b.id || '';
      tr.appendChild(tdId);

      const tdSev = document.createElement('td');
      tdSev.appendChild(createBadge(b.severity || 'Low', 'sev'));
      tr.appendChild(tdSev);

      const tdCat = document.createElement('td');
      tdCat.textContent = b.category || '';
      tr.appendChild(tdCat);

      const tdTitle = document.createElement('td');
      tdTitle.textContent = b.title || '';
      tr.appendChild(tdTitle);

      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(b.url));
      tr.appendChild(tdUrl);

      const tdActual = document.createElement('td');
      tdActual.textContent = b.actual || '';
      tr.appendChild(tdActual);

      const tdAct = document.createElement('td');
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'qa-btn qa-btn-secondary';
      toggleBtn.style.padding = '0.35rem 0.65rem';
      toggleBtn.style.fontSize = '0.78rem';
      toggleBtn.textContent = 'Details';
      tdAct.appendChild(toggleBtn);
      tr.appendChild(tdAct);

      const detailTr = document.createElement('tr');
      detailTr.className = 'qa-detail-row';
      detailTr.style.display = 'none';
      const detailTd = document.createElement('td');
      detailTd.colSpan = 7;

      const grid = document.createElement('div');
      grid.className = 'qa-detail-grid';

      const ev = b.evidence || {};
      const evStr = [ev.kind, ev.value, ev.selector, ev.targetUrl].filter(Boolean).join(' | ');
      const detailFields = [
        ['Reproduction Steps', (b.steps || []).map((s, i) => `${i + 1}. ${s}`).join('\n')],
        ['Expected Result', b.expected || ''],
        ['Evidence', evStr || 'N/A'],
        ['Suggested Fix', b.suggestedFix || '']
      ];
      for (const [k, v] of detailFields) {
        const block = document.createElement('div');
        const st = document.createElement('strong');
        st.textContent = k;
        const p = document.createElement('div');
        p.style.whiteSpace = 'pre-line';
        p.textContent = v;
        block.appendChild(st);
        block.appendChild(p);
        grid.appendChild(block);
      }

      detailTd.appendChild(grid);
      detailTr.appendChild(detailTd);

      toggleBtn.addEventListener('click', () => {
        const open = detailTr.style.display !== 'none';
        detailTr.style.display = open ? 'none' : 'table-row';
        toggleBtn.textContent = open ? 'Details' : 'Hide';
      });

      bugsTbody.appendChild(tr);
      bugsTbody.appendChild(detailTr);
    }
  }

  function renderTestCases(report) {
    testsTbody.textContent = '';
    for (const tc of report.testCases || []) {
      const tr = document.createElement('tr');
      const cols = [tc.id, tc.category, tc.scenario, tc.result, (tc.findingIds || []).join(', ') || '-'];

      const td0 = document.createElement('td');
      td0.textContent = cols[0] || '';
      const td1 = document.createElement('td');
      td1.textContent = cols[1] || '';
      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(tc.url));
      const td2 = document.createElement('td');
      td2.textContent = cols[2] || '';
      const tdOut = document.createElement('td');
      tdOut.appendChild(createBadge(tc.outcome || 'Partial', 'sev'));
      const td3 = document.createElement('td');
      td3.textContent = cols[3] || '';
      const td4 = document.createElement('td');
      td4.textContent = cols[4] || '';

      tr.append(td0, td1, tdUrl, td2, tdOut, td3, td4);
      testsTbody.appendChild(tr);
    }
  }

  function renderObservations(report) {
    obsTbody.textContent = '';
    const list = report.observations || [];
    if (list.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.textContent = 'No separate heuristic observations recorded.';
      tr.appendChild(td);
      obsTbody.appendChild(tr);
      return;
    }
    for (const obs of list) {
      const tr = document.createElement('tr');
      const td0 = document.createElement('td');
      td0.textContent = obs.id || '';
      const td1 = document.createElement('td');
      td1.textContent = obs.category || '';
      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(obs.url));
      const td2 = document.createElement('td');
      td2.textContent = obs.observation || '';
      const td3 = document.createElement('td');
      td3.textContent = obs.verificationNeeded || 'Manual review';
      const td4 = document.createElement('td');
      td4.textContent = obs.recommendation || '';
      tr.append(td0, td1, tdUrl, td2, td3, td4);
      obsTbody.appendChild(tr);
    }
  }

  function populateCategoryFilter(report) {
    const cats = new Set((report.findings || []).map(f => f.category).filter(Boolean));
    catFilter.textContent = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = 'All Categories';
    catFilter.appendChild(allOpt);
    for (const c of cats) {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      catFilter.appendChild(opt);
    }
  }

  function renderCoverage(report) {
    if (!covTbody) return;
    covTbody.textContent = '';
    const list = report.pageCoverage || [];
    if (!list.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.textContent = 'No page coverage entries recorded.';
      tr.appendChild(td);
      covTbody.appendChild(tr);
      return;
    }
    for (const pc of list) {
      const tr = document.createElement('tr');
      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(pc.url));
      const tdSrc = document.createElement('td');
      tdSrc.textContent = pc.source || '';
      const tdSt = document.createElement('td');
      tdSt.textContent = pc.status || '';
      const tdHttp = document.createElement('td');
      tdHttp.textContent = String(pc.httpStatus ?? 0);
      const tdType = document.createElement('td');
      tdType.textContent = pc.pageType || '';
      const tdReason = document.createElement('td');
      tdReason.textContent = pc.reason || '';
      tr.append(tdUrl, tdSrc, tdSt, tdHttp, tdType, tdReason);
      covTbody.appendChild(tr);
    }
  }

  function renderPerf(report) {
    if (!perfTbody) return;
    perfTbody.textContent = '';
    const list = report.performanceMetrics || [];
    if (!list.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 7;
      td.textContent = 'Synthetic Timing check was not enabled or no metrics recorded.';
      tr.appendChild(td);
      perfTbody.appendChild(tr);
      return;
    }
    for (const p of list) {
      const tr = document.createElement('tr');
      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(p.url));
      const tdVp = document.createElement('td');
      tdVp.textContent = p.viewport || '';
      const tdTtfb = document.createElement('td');
      tdTtfb.textContent = p.ttfbMs != null ? `${p.ttfbMs}ms` : 'N/A';
      const tdDcl = document.createElement('td');
      tdDcl.textContent = p.domContentLoadedMs != null ? `${p.domContentLoadedMs}ms` : 'N/A';
      const tdFcp = document.createElement('td');
      tdFcp.textContent = p.fcpMs != null ? `${p.fcpMs}ms` : 'N/A';
      const tdReq = document.createElement('td');
      tdReq.textContent = String(p.requestCount ?? 0);
      const tdSlow = document.createElement('td');
      tdSlow.textContent = [...(p.slowResources || []), ...(p.largeResources || [])].join(', ') || 'None';
      tr.append(tdUrl, tdVp, tdTtfb, tdDcl, tdFcp, tdReq, tdSlow);
      perfTbody.appendChild(tr);
    }
  }

  function renderSkipped(report) {
    if (!skipTbody) return;
    skipTbody.textContent = '';
    const list = report.skippedTests || [];
    if (!list.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.textContent = 'No skipped or blocked scenarios.';
      tr.appendChild(td);
      skipTbody.appendChild(tr);
      return;
    }
    for (const s of list) {
      const tr = document.createElement('tr');
      const tdId = document.createElement('td');
      tdId.textContent = s.id || '';
      const tdCat = document.createElement('td');
      tdCat.textContent = s.category || '';
      const tdUrl = document.createElement('td');
      tdUrl.appendChild(createSafeUrlNode(s.url));
      const tdScen = document.createElement('td');
      tdScen.textContent = s.scenario || '';
      const tdOut = document.createElement('td');
      tdOut.textContent = s.outcome || '';
      const tdReas = document.createElement('td');
      tdReas.textContent = s.reason || '';
      tr.append(tdId, tdCat, tdUrl, tdScen, tdOut, tdReas);
      skipTbody.appendChild(tr);
    }
  }

  function renderReportSafely(report) {
    currentReport = report;
    renderSummary(report);
    populateCategoryFilter(report);
    renderBugsTable(report);
    renderTestCases(report);
    renderObservations(report);
    renderCoverage(report);
    renderPerf(report);
    renderSkipped(report);
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearResultsUI() {
    currentReport = null;
    resultsSection.style.display = 'none';
    summaryGrid.textContent = '';
    bugsTbody.textContent = '';
    testsTbody.textContent = '';
    obsTbody.textContent = '';
    if (covTbody) covTbody.textContent = '';
    if (perfTbody) perfTbody.textContent = '';
    if (skipTbody) skipTbody.textContent = '';
    statusBanner.classList.remove('visible');
    stopTimer();
  }

  async function runAudit(values) {
    if (controller) return;
    clearError();
    const myGen = ++requestGen;
    controller = new AbortController();
    abortReason = null;
    const timeout = setTimeout(() => {
      abortReason = 'timeout';
      controller?.abort();
    }, 120_000);

    runBtn.disabled = true;
    cancelBtn.style.display = 'inline-flex';
    statusBanner.classList.add('visible');
    startTimer(Date.now());

    try {
      const baseRaw = (apiBaseInput && apiBaseInput.value.trim()) || DEFAULT_API_BASE;
      const baseUrl = baseRaw.replace(/\/+$/, '');
      const healthEndpoint = baseUrl.endsWith('/v1/audit') ? baseUrl.replace(/\/v1\/audit$/, '/healthz') : `${baseUrl}/healthz`;
      const auditEndpoint = baseUrl.endsWith('/v1/audit') ? baseUrl : `${baseUrl}/v1/audit`;

      // Wake up Render/cold-start container before starting the audit timer
      statusStage.textContent = 'Waking audit server...';
      try {
        await fetch(healthEndpoint, { method: 'GET', credentials: 'omit', cache: 'no-store', signal: controller.signal });
      } catch (wakeErr) {
        if (wakeErr && wakeErr.name === 'AbortError') throw wakeErr;
      }

      if (myGen !== requestGen) return;
      statusStage.textContent = 'Running bounded read-only Chromium audit...';

      const headers = { 'Content-Type': 'application/json' };
      const token = apiTokenInput ? apiTokenInput.value.trim() : '';
      if (token) headers['x-qa-token'] = token;

      const response = await fetch(auditEndpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(values),
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) {
        let msg = response.status === 504
          ? 'Server audit deadline exceeded (HTTP 504). Try Quick check (Homepage only).'
          : `Audit could not complete (HTTP ${response.status}).`;
        try {
          const errJson = await response.json();
          if (errJson && errJson.error) msg = `${String(errJson.error)} (HTTP ${response.status})`;
        } catch {}
        throw new Error(msg);
      }
      const report = await response.json();
      if (myGen !== requestGen) return; // Discarded after Clear
      statusStage.textContent = `Completed (${report.status || 'done'})`;
      renderReportSafely(report);
    } catch (err) {
      if (myGen !== requestGen) return;
      currentReport = null;
      statusBanner.classList.remove('visible');
      if (err && err.name === 'AbortError') {
        showError(
          abortReason === 'user'
            ? 'Audit cancelled by user.'
            : 'Audit timed out waiting for server response. Try Quick check (Homepage only) if the target site is heavy.'
        );
      } else if (err instanceof TypeError) {
        showError('Network or CORS error reaching the audit API. Check your connection or API Base URL.');
      } else {
        showError(err?.message || 'Audit could not complete. Try a smaller scope.');
      }
    } finally {
      clearTimeout(timeout);
      stopTimer();
      controller = null;
      abortReason = null;
      runBtn.disabled = false;
      cancelBtn.style.display = 'none';
      if (window.turnstile && turnstileWidgetId !== null) {
        turnstileToken = '';
        window.turnstile.reset(turnstileWidgetId);
      }
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const check = validateUrl(urlInput.value);
    if (!check.ok) {
      showError(check.error);
      urlInput.focus();
      return;
    }
    if (!permCheckbox.checked) {
      showError('Please confirm that you own this site or have permission to run non-destructive checks.');
      permCheckbox.focus();
      return;
    }

    const checks = [...document.querySelectorAll('input[name="qa-check"]:checked')].map(el => el.value);
    const viewports = [...document.querySelectorAll('input[name="qa-viewport"]:checked')].map(el => el.value);
    if (checks.length === 0) {
      showError('Please select at least one audit category.');
      return;
    }
    if (viewports.length === 0) {
      showError('Please select at least one viewport (Desktop or Mobile).');
      return;
    }

    if (TURNSTILE_SITEKEY && !turnstileToken) {
      showError('Please complete the Cloudflare Turnstile verification before running an audit.');
      return;
    }

    const payload = {
      url: check.url,
      permissionConfirmed: true,
      scope: scopeSelect.value,
      checks,
      viewports,
      includeScreenshots: false
    };
    if (turnstileToken) payload.turnstileToken = turnstileToken;

    runAudit(payload);
  });

  cancelBtn.addEventListener('click', () => {
    abortReason = 'user';
    requestGen++;
    controller?.abort();
  });

  sampleBtn.addEventListener('click', () => {
    clearError();
    statusBanner.classList.remove('visible');
    renderReportSafely(SYNTHETIC_FIXTURE);
  });

  clearBtn.addEventListener('click', () => {
    abortReason = 'user';
    requestGen++;
    controller?.abort();
    clearError();
    clearResultsUI();
  });

  sevFilter.addEventListener('change', () => { if (currentReport) renderBugsTable(currentReport); });
  catFilter.addEventListener('change', () => { if (currentReport) renderBugsTable(currentReport); });

  for (const btn of tabBtns) {
    btn.addEventListener('click', () => {
      for (const b of tabBtns) b.classList.remove('active');
      for (const p of tabPanels) p.style.display = 'none';
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.style.display = 'block';
    });
  }

  dlXlsxBtn.addEventListener('click', async () => {
    if (!currentReport || !window.RozgarQAExport) return;
    dlXlsxBtn.disabled = true;
    const origText = dlXlsxBtn.textContent;
    dlXlsxBtn.textContent = 'Generating Excel...';
    try {
      await window.RozgarQAExport.downloadXlsx(currentReport);
    } catch (e) {
      showError('Failed to generate Excel file: ' + (e.message || 'Unknown error'));
    } finally {
      dlXlsxBtn.disabled = false;
      dlXlsxBtn.textContent = origText;
    }
  });

  dlJsonBtn.addEventListener('click', () => {
    if (!currentReport || !window.RozgarQAExport) return;
    window.RozgarQAExport.downloadJsonReport(currentReport);
  });
})();
