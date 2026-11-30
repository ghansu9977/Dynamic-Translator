import fs from 'node:fs';
import { buildToolPage } from './tool_shell.mjs';

const toolsB = [
  {
    slug: 'assignment-front-page-maker',
    title: 'Assignment Front Page Maker Online Free | RozgarTools',
    desc: 'Create clean college & school assignment cover pages online free. Add university name, subject, roll no, and print or save as A4 PDF.',
    keywords: 'assignment front page maker, college assignment cover page generator, project front page maker pdf free',
    badge: '📄 College & School Utility',
    h1: 'Assignment Front Page Maker',
    subtitle: 'Create a neat A4 assignment or project cover page in seconds and print or save as PDF.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card no-print">
          <div class="t3-field"><label>College / University Name</label><input type="text" id="af-univ" class="t3-input" value="Institute of Engineering & Technology"></div>
          <div class="t3-field"><label>Subject Name & Code</label><input type="text" id="af-sub" class="t3-input" value="Data Structures & Algorithms (CS-302)"></div>
          <div class="t3-field"><label>Assignment / Project Title</label><input type="text" id="af-topic" class="t3-input" value="Assignment 1: Trees & Graph Algorithms"></div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Submitted By (Student)</label><input type="text" id="af-by" class="t3-input" value="Rahul Sharma"></div>
            <div class="t3-field"><label>Roll Number / Sem</label><input type="text" id="af-roll" class="t3-input" value="0801CS241045 (Sem III)"></div>
          </div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Submitted To (Faculty)</label><input type="text" id="af-to" class="t3-input" value="Prof. A. K. Verma"></div>
            <div class="t3-field"><label>Submission Date</label><input type="text" id="af-date" class="t3-input" value="30 Nov 2026"></div>
          </div>
          <button type="button" onclick="window.print()" class="btn btn-primary" style="width:100%;">🖨️ Print / Save A4 PDF</button>
        </div>
        <div class="t3-card" style="background:#fff;color:#0f172a;border:4px double #1e293b;padding:2.5rem;min-height:540px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
          <div>
            <h2 id="p-univ" style="font-size:1.45rem;color:#0f172a;text-transform:uppercase;margin-bottom:0.5rem;"></h2>
            <p style="font-size:0.85rem;color:#475569;letter-spacing:1px;">DEPARTMENT SUBMISSION</p>
          </div>
          <div>
            <p id="p-sub" style="font-size:1.05rem;font-weight:700;color:#1d4ed8;margin-bottom:0.75rem;"></p>
            <h3 id="p-topic" style="font-size:1.35rem;color:#0f172a;border-top:2px solid #cbd5e1;border-bottom:2px solid #cbd5e1;padding:1rem 0;"></h3>
          </div>
          <div style="display:flex;justify-content:space-between;text-align:left;gap:1rem;font-size:0.9rem;border-top:1px solid #cbd5e1;padding-top:1rem;">
            <div><strong>Submitted By:</strong><br><span id="p-by"></span><br><span id="p-roll" style="color:#475569;"></span></div>
            <div style="text-align:right;"><strong>Submitted To:</strong><br><span id="p-to"></span><br><span id="p-date" style="color:#475569;"></span></div>
          </div>
        </div>
      </div>`,
    scriptHtml: `
      function syncAf() {
        ['univ','sub','topic','by','roll','to','date'].forEach(k => {
          document.getElementById('p-' + k).textContent = document.getElementById('af-' + k).value;
        });
      }
      ['univ','sub','topic','by','roll','to','date'].forEach(k => document.getElementById('af-' + k).addEventListener('input', syncAf));
      syncAf();`,
    faqs: [['How do I download the assignment front page as PDF?', 'Click Print / Save A4 PDF and select "Save as PDF" as your printer destination.']]
  },
  {
    slug: 'sgpa-to-cgpa-calculator',
    title: 'SGPA to CGPA Calculator Online (Credits & Avg) | RozgarTools',
    desc: 'Convert semester SGPA into cumulative CGPA & percentage instantly. Supports weighted credits and equal-credit semesters.',
    keywords: 'sgpa to cgpa calculator, calculate cgpa from sgpa, semester sgpa to percentage calculator',
    badge: '🎓 University Grade Tool',
    h1: 'SGPA to CGPA & Percentage Calculator',
    subtitle: 'Enter your semester-wise SGPA (and optional credits) to compute cumulative CGPA and percentage.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div id="sg-rows"></div>
          <button type="button" id="sg-add" class="btn btn-secondary btn-sm" style="margin-top:0.5rem;">+ Add Semester</button>
        </div>
        <div class="t3-card">
          <div class="t3-row-2" style="margin-bottom:1rem;">
            <div class="t3-stat"><strong id="sg-cgpa">0.00</strong><span>Cumulative CGPA</span></div>
            <div class="t3-stat"><strong id="sg-pct">0.00%</strong><span>Approx % (× 9.5)</span></div>
          </div>
          <p id="sg-meta" style="font-size:0.86rem;color:var(--text-muted);text-align:center;"></p>
        </div>
      </div>`,
    scriptHtml: `
      const se = [{sgpa:8.1,cr:22},{sgpa:8.4,cr:22},{sgpa:8.6,cr:24},{sgpa:8.3,cr:24}];
      function renderSg() {
        document.getElementById('sg-rows').innerHTML = se.map((s,i) =>
          '<div class="t3-row-2" style="margin-bottom:0.5rem;">' +
          '<input type="number" step="0.01" class="t3-input" value="' + s.sgpa + '" placeholder="Sem ' + (i+1) + ' SGPA" data-i="' + i + '" data-k="sgpa">' +
          '<input type="number" step="1" class="t3-input" value="' + s.cr + '" placeholder="Credits" data-i="' + i + '" data-k="cr">' +
          '</div>').join('');
        document.querySelectorAll('#sg-rows input').forEach(inp => inp.addEventListener('input', (e) => {
          se[e.target.dataset.i][e.target.dataset.k] = parseFloat(e.target.value) || 0; calcSg();
        }));
        calcSg();
      }
      function calcSg() {
        let num = 0, den = 0;
        se.forEach(s => { if (s.sgpa > 0 && s.cr > 0) { num += s.sgpa * s.cr; den += s.cr; } });
        const cgpa = den > 0 ? num / den : 0;
        document.getElementById('sg-cgpa').textContent = cgpa.toFixed(2);
        document.getElementById('sg-pct').textContent = (cgpa * 9.5).toFixed(2) + '%';
        document.getElementById('sg-meta').textContent = 'Calculated across ' + se.length + ' semesters (' + den + ' total credits).';
      }
      document.getElementById('sg-add').addEventListener('click', () => { if (se.length < 10) { se.push({sgpa:8.0,cr:22}); renderSg(); } });
      renderSg();`,
    faqs: [['Does this support credit-weighted SGPA?', 'Yes, enter credits alongside each semester SGPA for exact credit-weighted CGPA.']]
  },
  {
    slug: 'salary-hike-calculator',
    title: 'Salary Hike Percentage Calculator India | RozgarTools',
    desc: 'Calculate your new CTC, monthly salary increment, and percentage hike instantly. Compare current vs expected offer.',
    keywords: 'salary hike calculator, increment percentage calculator, ctc hike calculator india, appraisal percentage calculator',
    badge: '💼 Career & Appraisal Tool',
    h1: 'Salary Hike & Increment Calculator',
    subtitle: 'Find your exact new annual CTC, monthly increment, and hike percentage in seconds.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>Current Annual CTC (₹)</label><input type="number" id="hk-cur" class="t3-input" value="600000" step="10000"></div>
          <div class="t3-field"><label>Hike Percentage (%)</label><input type="number" id="hk-pct" class="t3-input" value="25" step="0.5"></div>
        </div>
        <div class="t3-card">
          <div class="t3-row-2" style="margin-bottom:0.75rem;">
            <div class="t3-stat"><strong id="hk-new">₹7,50,000</strong><span>New Annual CTC</span></div>
            <div class="t3-stat"><strong id="hk-inc">+₹1,50,000</strong><span>Annual Hike</span></div>
          </div>
          <div class="t3-row-2">
            <div class="t3-stat"><strong id="hk-mon">₹62,500</strong><span>New Monthly Gross</span></div>
            <div class="t3-stat"><strong id="hk-mon-inc">+₹12,500</strong><span>Monthly Increase</span></div>
          </div>
        </div>
      </div>`,
    scriptHtml: `
      const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');
      function calcHk() {
        const cur = parseFloat(document.getElementById('hk-cur').value) || 0;
        const pct = parseFloat(document.getElementById('hk-pct').value) || 0;
        const inc = cur * (pct / 100);
        const nw = cur + inc;
        document.getElementById('hk-new').textContent = fmt(nw);
        document.getElementById('hk-inc').textContent = '+' + fmt(inc);
        document.getElementById('hk-mon').textContent = fmt(nw / 12);
        document.getElementById('hk-mon-inc').textContent = '+' + fmt(inc / 12);
      }
      ['hk-cur','hk-pct'].forEach(id => document.getElementById(id).addEventListener('input', calcHk));
      calcHk();`,
    faqs: [['How is monthly increase calculated?', 'It divides the annual increment by 12 to show your gross monthly jump before tax/PF deductions.']]
  },
  {
    slug: 'quotation-maker',
    title: 'Free Quotation Maker Online (Printable PDF) | RozgarTools',
    desc: 'Create professional business price quotations and estimates online free. Add line items, GST/tax, discount, and print or save as PDF.',
    keywords: 'quotation maker online free, price estimate generator pdf, business quotation format india',
    badge: '📋 Business Estimate Tool',
    h1: 'Free Business Quotation Maker',
    subtitle: 'Generate clean client price quotations with dynamic items, tax calculation, and 1-click PDF print.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card no-print">
          <div class="t3-row-2">
            <div class="t3-field"><label>Your Business Name</label><input type="text" id="qt-biz" class="t3-input" value="Sharma Enterprises"></div>
            <div class="t3-field"><label>Client Name</label><input type="text" id="qt-cli" class="t3-input" value="ABC Traders"></div>
          </div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Quote #</label><input type="text" id="qt-no" class="t3-input" value="QT-2026-01"></div>
            <div class="t3-field"><label>Tax / GST (%)</label><input type="number" id="qt-tax" class="t3-input" value="18"></div>
          </div>
          <div id="qt-items"></div>
          <div style="display:flex;gap:0.5rem;margin-top:0.75rem;">
            <button type="button" id="qt-add" class="btn btn-secondary btn-sm">+ Add Item</button>
            <button type="button" onclick="window.print()" class="btn btn-primary btn-sm" style="flex:1;">🖨️ Print / Save PDF</button>
          </div>
        </div>
        <div class="t3-card" style="background:#fff;color:#0f172a;">
          <div style="display:flex;justify-content:space-between;border-bottom:2px solid #0f172a;padding-bottom:0.75rem;margin-bottom:1rem;">
            <div><h2 id="p-qt-biz" style="color:#0f172a;font-size:1.3rem;"></h2><p style="font-size:0.8rem;color:#475569;">QUOTATION / ESTIMATE</p></div>
            <div style="text-align:right;font-size:0.85rem;"><strong id="p-qt-no"></strong><br>To: <span id="p-qt-cli"></span></div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:0.86rem;margin-bottom:1rem;">
            <thead><tr style="background:#f1f5f9;text-align:left;"><th style="padding:6px;">Item</th><th style="padding:6px;">Qty</th><th style="padding:6px;">Rate</th><th style="padding:6px;text-align:right;">Total</th></tr></thead>
            <tbody id="p-qt-body"></tbody>
          </table>
          <div style="text-align:right;font-size:0.92rem;border-top:1px solid #cbd5e1;padding-top:0.75rem;" id="p-qt-tot"></div>
        </div>
      </div>`,
    scriptHtml: `
      const qItems = [{name:'Website Design & Setup',qty:1,rate:12000},{name:'Domain & Hosting Setup',qty:1,rate:3000}];
      function renderQt() {
        document.getElementById('qt-items').innerHTML = qItems.map((it,i) =>
          '<div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:0.4rem;margin-bottom:0.4rem;">' +
          '<input class="t3-input" value="'+it.name+'" data-i="'+i+'" data-k="name">' +
          '<input type="number" class="t3-input" value="'+it.qty+'" data-i="'+i+'" data-k="qty">' +
          '<input type="number" class="t3-input" value="'+it.rate+'" data-i="'+i+'" data-k="rate"></div>').join('');
        document.querySelectorAll('#qt-items input').forEach(inp => inp.addEventListener('input', e => {
          const k = e.target.dataset.k; qItems[e.target.dataset.i][k] = k === 'name' ? e.target.value : (parseFloat(e.target.value)||0); updateQt();
        }));
        updateQt();
      }
      function updateQt() {
        document.getElementById('p-qt-biz').textContent = document.getElementById('qt-biz').value;
        document.getElementById('p-qt-cli').textContent = document.getElementById('qt-cli').value;
        document.getElementById('p-qt-no').textContent = document.getElementById('qt-no').value;
        const taxPct = parseFloat(document.getElementById('qt-tax').value) || 0;
        let sub = 0;
        document.getElementById('p-qt-body').innerHTML = qItems.map(it => {
          const amt = it.qty * it.rate; sub += amt;
          return '<tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">'+it.name.replace(/[<>&]/g,'')+'</td><td style="padding:6px;">'+it.qty+'</td><td style="padding:6px;">₹'+it.rate+'</td><td style="padding:6px;text-align:right;">₹'+amt+'</td></tr>';
        }).join('');
        const tax = sub * (taxPct/100), grand = sub + tax;
        document.getElementById('p-qt-tot').innerHTML = 'Subtotal: ₹'+sub.toFixed(0)+'<br>Tax ('+taxPct+'%): ₹'+tax.toFixed(0)+'<br><strong style="font-size:1.1rem;color:#0f766e;">Grand Total: ₹'+grand.toFixed(0)+'</strong>';
      }
      ['qt-biz','qt-cli','qt-no','qt-tax'].forEach(id => document.getElementById(id).addEventListener('input', updateQt));
      document.getElementById('qt-add').addEventListener('click', () => { qItems.push({name:'New Service',qty:1,rate:1000}); renderQt(); });
      renderQt();`,
    faqs: [['Can I save the quotation as a PDF?', 'Yes, click Print / Save PDF and choose Save as PDF in your browser print dialog.']]
  },
  {
    slug: 'gst-invoice-generator',
    title: 'Free GST Invoice Generator India (CGST/SGST) | RozgarTools',
    desc: 'Create compliant Indian GST tax invoices with GSTIN, HSN, CGST/SGST or IGST calculation, and 1-click PDF download. 100% free & private.',
    keywords: 'gst invoice generator free, tax invoice maker india, cgst sgst bill generator online, gst bill format pdf',
    badge: '🧾 Indian GST Billing',
    h1: 'Free GST Invoice Generator (India)',
    subtitle: 'Generate clean Tax Invoices with Seller/Buyer GSTIN, CGST+SGST or IGST split, and instant PDF print.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card no-print">
          <div class="t3-row-2">
            <div class="t3-field"><label>Seller Business Name</label><input type="text" id="gs-sel" class="t3-input" value="Verma Electronics"></div>
            <div class="t3-field"><label>Seller GSTIN</label><input type="text" id="gs-gstin" class="t3-input" value="23ABCDE1234F1Z5"></div>
          </div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Buyer Name</label><input type="text" id="gs-buy" class="t3-input" value="Patel Traders"></div>
            <div class="t3-field"><label>Tax Mode</label>
              <select id="gs-mode" class="t3-input"><option value="intra">Intra-State (CGST + SGST)</option><option value="inter">Inter-State (IGST)</option></select>
            </div>
          </div>
          <div id="gs-items"></div>
          <div style="display:flex;gap:0.5rem;margin-top:0.75rem;">
            <button type="button" id="gs-add" class="btn btn-secondary btn-sm">+ Add Item</button>
            <button type="button" onclick="window.print()" class="btn btn-primary btn-sm" style="flex:1;">🖨️ Print / Save Tax Invoice</button>
          </div>
        </div>
        <div class="t3-card" style="background:#fff;color:#0f172a;">
          <div style="border-bottom:2px solid #0f172a;padding-bottom:0.65rem;margin-bottom:0.85rem;display:flex;justify-content:space-between;">
            <div><strong style="font-size:1.15rem;" id="pg-sel"></strong><br><span style="font-size:0.78rem;">GSTIN: <span id="pg-gstin"></span></span></div>
            <div style="text-align:right;"><strong>TAX INVOICE</strong><br><span style="font-size:0.82rem;">To: <span id="pg-buy"></span></span></div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem;margin-bottom:1rem;">
            <thead><tr style="background:#f1f5f9;text-align:left;"><th style="padding:5px;">Item</th><th style="padding:5px;">Qty</th><th style="padding:5px;">Rate</th><th style="padding:5px;">GST%</th><th style="padding:5px;text-align:right;">Total</th></tr></thead>
            <tbody id="pg-body"></tbody>
          </table>
          <div id="pg-tot" style="text-align:right;font-size:0.88rem;border-top:1px solid #cbd5e1;padding-top:0.65rem;"></div>
        </div>
      </div>`,
    scriptHtml: `
      const gItems = [{name:'LED Monitor 24-inch',qty:2,rate:8500,gst:18}];
      function renderGs() {
        document.getElementById('gs-items').innerHTML = gItems.map((it,i) =>
          '<div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:0.35rem;margin-bottom:0.4rem;">' +
          '<input class="t3-input" value="'+it.name+'" data-i="'+i+'" data-k="name">' +
          '<input type="number" class="t3-input" value="'+it.qty+'" data-i="'+i+'" data-k="qty">' +
          '<input type="number" class="t3-input" value="'+it.rate+'" data-i="'+i+'" data-k="rate">' +
          '<input type="number" class="t3-input" value="'+it.gst+'" data-i="'+i+'" data-k="gst"></div>').join('');
        document.querySelectorAll('#gs-items input').forEach(inp => inp.addEventListener('input', e => {
          const k = e.target.dataset.k; gItems[e.target.dataset.i][k] = k === 'name' ? e.target.value : (parseFloat(e.target.value)||0); updateGs();
        }));
        updateGs();
      }
      function updateGs() {
        document.getElementById('pg-sel').textContent = document.getElementById('gs-sel').value;
        document.getElementById('pg-gstin').textContent = document.getElementById('gs-gstin').value;
        document.getElementById('pg-buy').textContent = document.getElementById('gs-buy').value;
        const mode = document.getElementById('gs-mode').value;
        let taxable = 0, totalTax = 0;
        document.getElementById('pg-body').innerHTML = gItems.map(it => {
          const base = it.qty * it.rate, tax = base * (it.gst/100); taxable += base; totalTax += tax;
          return '<tr><td style="padding:5px;border-bottom:1px solid #e2e8f0;">'+it.name.replace(/[<>&]/g,'')+'</td><td style="padding:5px;">'+it.qty+'</td><td style="padding:5px;">₹'+it.rate+'</td><td style="padding:5px;">'+it.gst+'%</td><td style="padding:5px;text-align:right;">₹'+(base+tax).toFixed(0)+'</td></tr>';
        }).join('');
        const split = mode === 'intra' ? 'CGST: ₹'+(totalTax/2).toFixed(2)+' | SGST: ₹'+(totalTax/2).toFixed(2) : 'IGST: ₹'+totalTax.toFixed(2);
        document.getElementById('pg-tot').innerHTML = 'Taxable: ₹'+taxable.toFixed(2)+'<br>'+split+'<br><strong style="font-size:1.08rem;color:#0f766e;">Invoice Total: ₹'+(taxable+totalTax).toFixed(2)+'</strong>';
      }
      ['gs-sel','gs-gstin','gs-buy','gs-mode'].forEach(id => document.getElementById(id).addEventListener('input', updateGs));
      document.getElementById('gs-add').addEventListener('click', () => { gItems.push({name:'Product Item',qty:1,rate:500,gst:18}); renderGs(); });
      renderGs();`,
    faqs: [['When should I select CGST+SGST vs IGST?', 'Select CGST+SGST for intra-state sales (within same state) and IGST for inter-state sales.']]
  }
];

for (const t of toolsB) {
  fs.writeFileSync(`tools/${t.slug}.html`, buildToolPage(t));
}
console.log('Generated next 5 Step-3 tools!');
