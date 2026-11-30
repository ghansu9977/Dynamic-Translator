import fs from 'node:fs';
import { buildToolPage } from './tool_shell.mjs';

const toolsA = [
  {
    slug: 'signature-size-compressor',
    title: 'Signature Size Compressor 10KB & 20KB Online | RozgarTools',
    desc: 'Compress signature image to exact 10KB, 15KB or 20KB for SSC, UPSC, IBPS, Railway & Police forms. Optional white background cleanup. 100% free.',
    keywords: 'signature size compressor, signature resize 10kb 20kb, ssc signature size converter, upsc signature compressor, signature background white online',
    badge: '✍️ Sarkari Exam Tool • 10KB–20KB',
    h1: 'Signature Size Compressor (10KB – 20KB)',
    subtitle: 'Resize and compress your handwritten signature to exact 10KB or 20KB JPEG for SSC, UPSC, IBPS, and Railway forms.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>1. Upload Signature Image (JPG/PNG)</label><input type="file" id="sig-file" class="t3-input" accept="image/*"></div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Target Size (KB)</label><input type="number" id="sig-kb" class="t3-input" value="15" min="5" max="100"></div>
            <div class="t3-field"><label>Dimensions (px)</label>
              <select id="sig-dim" class="t3-input">
                <option value="350x150">SSC / RRB (350 × 150 px)</option>
                <option value="140x60">IBPS / SBI (140 × 60 px)</option>
                <option value="300x120">UPSC (300 × 120 px)</option>
              </select>
            </div>
          </div>
          <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;margin-bottom:1rem;cursor:pointer;">
            <input type="checkbox" id="sig-whiten" checked> Auto-clean paper background (High-contrast white)
          </label>
          <button type="button" id="sig-go" class="btn btn-primary" style="width:100%;">⚡ Compress Signature</button>
        </div>
        <div class="t3-card" style="text-align:center;">
          <h3 style="margin-bottom:0.75rem;">Compressed Signature Preview</h3>
          <div style="background:#fff;border-radius:10px;padding:1rem;min-height:140px;display:grid;place-items:center;margin-bottom:1rem;">
            <img id="sig-out-img" alt="Compressed signature" style="max-width:100%;display:none;">
            <span id="sig-placeholder" style="color:#64748b;font-size:0.86rem;">Upload signature & click Compress</span>
          </div>
          <p id="sig-info" style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.85rem;"></p>
          <a id="sig-dl" class="btn btn-primary" style="display:none;width:100%;justify-content:center;" download="signature-compressed.jpg">📥 Download JPEG</a>
        </div>
      </div>`,
    scriptHtml: `
      let sigImg = null;
      document.getElementById('sig-file').addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        const img = new Image();
        img.onload = () => { sigImg = img; document.getElementById('sig-go').click(); };
        img.src = URL.createObjectURL(f);
      });
      document.getElementById('sig-go').addEventListener('click', () => {
        if (!sigImg) return alert('Please upload a signature image first.');
        const [w, h] = document.getElementById('sig-dim').value.split('x').map(Number);
        const targetBytes = (parseFloat(document.getElementById('sig-kb').value) || 15) * 1024;
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        const scale = Math.min(w / sigImg.width, h / sigImg.height);
        const dw = sigImg.width * scale, dh = sigImg.height * scale;
        ctx.drawImage(sigImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
        if (document.getElementById('sig-whiten').checked) {
          const imgData = ctx.getImageData(0, 0, w, h), d = imgData.data;
          for (let i = 0; i < d.length; i += 4) {
            const avg = (d[i] + d[i+1] + d[i+2]) / 3;
            if (avg > 175) { d[i] = d[i+1] = d[i+2] = 255; }
          }
          ctx.putImageData(imgData, 0, 0);
        }
        let lo = 0.1, hi = 0.98, best = canvas.toDataURL('image/jpeg', 0.8);
        for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2;
          const url = canvas.toDataURL('image/jpeg', mid);
          const bytes = Math.round((url.length - 23) * 0.75);
          if (bytes <= targetBytes) { best = url; lo = mid; } else { hi = mid; }
        }
        const finalKb = (Math.round((best.length - 23) * 0.75) / 1024).toFixed(1);
        const out = document.getElementById('sig-out-img');
        out.src = best; out.style.display = 'block';
        document.getElementById('sig-placeholder').style.display = 'none';
        document.getElementById('sig-info').textContent = 'Output: ' + w + '×' + h + ' px • ' + finalKb + ' KB (JPEG)';
        const dl = document.getElementById('sig-dl'); dl.href = best; dl.style.display = 'inline-flex';
      });`,
    faqs: [['What is the standard signature size for SSC & Railway forms?', 'Most SSC and Railway forms require a signature between 10KB and 20KB in JPEG format (around 350×150 px).']]
  },
  {
    slug: 'photo-signature-joiner',
    title: 'Photo & Signature Joiner Online Free | RozgarTools',
    desc: 'Merge passport photo and signature into one single image vertically or side-by-side for government job forms. Free instant JPEG download.',
    keywords: 'photo and signature joiner, merge photo and signature online, combine photo and signature in one image, sarkari form photo signature joiner',
    badge: '🖼️ Sarkari Form Utility',
    h1: 'Photo & Signature Joiner Online',
    subtitle: 'Combine your passport photo and handwritten signature into one single clean JPEG image in seconds.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>1. Upload Passport Photo</label><input type="file" id="ps-photo" class="t3-input" accept="image/*"></div>
          <div class="t3-field"><label>2. Upload Signature</label><input type="file" id="ps-sign" class="t3-input" accept="image/*"></div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Layout</label>
              <select id="ps-layout" class="t3-input">
                <option value="vertical">Photo Top + Signature Bottom</option>
                <option value="horizontal">Side by Side (Left + Right)</option>
              </select>
            </div>
            <div class="t3-field"><label>Optional Name/Date Strip</label><input type="text" id="ps-label" class="t3-input" placeholder="e.g. RAHUL • 30-11-2026"></div>
          </div>
          <button type="button" id="ps-go" class="btn btn-primary" style="width:100%;">🔗 Merge Photo & Signature</button>
        </div>
        <div class="t3-card" style="text-align:center;">
          <h3 style="margin-bottom:0.75rem;">Merged Image Preview</h3>
          <canvas id="ps-canvas" width="420" height="580" style="max-width:100%;height:auto;border:1px solid var(--border);border-radius:10px;background:#fff;"></canvas>
          <a id="ps-dl" class="btn btn-primary" style="display:none;width:100%;justify-content:center;margin-top:1rem;" download="photo-signature-merged.jpg">📥 Download Merged JPEG</a>
        </div>
      </div>`,
    scriptHtml: `
      let pImg = null, sImg = null;
      const load = (id, cb) => document.getElementById(id).addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        const img = new Image(); img.onload = () => { cb(img); if (pImg && sImg) merge(); }; img.src = URL.createObjectURL(f);
      });
      load('ps-photo', (i) => pImg = i); load('ps-sign', (i) => sImg = i);
      function merge() {
        if (!pImg || !sImg) return alert('Upload both Photo and Signature.');
        const layout = document.getElementById('ps-layout').value;
        const label = document.getElementById('ps-label').value.trim();
        const c = document.getElementById('ps-canvas'), ctx = c.getContext('2d');
        if (layout === 'vertical') {
          c.width = 420; c.height = label ? 620 : 580;
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(pImg, 35, 20, 350, 400);
          ctx.strokeStyle = '#cbd5e1'; ctx.strokeRect(35, 435, 350, 125);
          ctx.drawImage(sImg, 40, 440, 340, 115);
          if (label) { ctx.fillStyle = '#0f172a'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, 210, 598); }
        } else {
          c.width = 760; c.height = 440;
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(pImg, 25, 25, 330, 390);
          ctx.strokeStyle = '#cbd5e1'; ctx.strokeRect(380, 130, 355, 160);
          ctx.drawImage(sImg, 385, 135, 345, 150);
          if (label) { ctx.fillStyle = '#0f172a'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, 557, 340); }
        }
        const dl = document.getElementById('ps-dl'); dl.href = c.toDataURL('image/jpeg', 0.9); dl.style.display = 'inline-flex';
      }
      document.getElementById('ps-go').addEventListener('click', merge);`,
    faqs: [['Where is a joined photo and signature image required?', 'Several state exams, university admission forms, and admit card portals require a single combined photo+signature JPEG file.']]
  },
  {
    slug: 'attendance-bunk-calculator',
    title: 'Attendance & Bunk Calculator (75% Rule) | RozgarTools',
    desc: 'Calculate how many classes you can safely bunk or must attend to maintain 75% college attendance. Instant free attendance percentage calculator.',
    keywords: 'attendance calculator, 75 percent attendance calculator, bunk calculator, how many classes can i bunk, college attendance percentage calculator',
    badge: '🎓 Student Utility • 75% Rule',
    h1: 'College Attendance & Bunk Calculator',
    subtitle: 'Find out instantly how many lectures you can safely bunk—or must attend—to hit your 75% attendance target.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>Total Classes Held So Far</label><input type="number" id="att-tot" class="t3-input" value="60" min="1"></div>
          <div class="t3-field"><label>Classes Attended</label><input type="number" id="att-att" class="t3-input" value="48" min="0"></div>
          <div class="t3-field"><label>Required Target Attendance (%)</label><input type="number" id="att-req" class="t3-input" value="75" min="1" max="100"></div>
        </div>
        <div class="t3-card">
          <div class="t3-row-2" style="margin-bottom:1rem;">
            <div class="t3-stat"><strong id="att-pct">80.0%</strong><span>Current Attendance</span></div>
            <div class="t3-stat"><strong id="att-bunk">4</strong><span id="att-bunk-lbl">Safe Bunks Available</span></div>
          </div>
          <div id="att-msg" style="padding:1rem;border-radius:10px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);font-size:0.92rem;"></div>
        </div>
      </div>`,
    scriptHtml: `
      function calcAtt() {
        const tot = Math.max(1, parseInt(document.getElementById('att-tot').value) || 0);
        const att = Math.min(tot, Math.max(0, parseInt(document.getElementById('att-att').value) || 0));
        const req = Math.min(99, Math.max(1, parseFloat(document.getElementById('att-req').value) || 75)) / 100;
        const pct = (att / tot) * 100;
        document.getElementById('att-pct').textContent = pct.toFixed(1) + '%';
        const msgEl = document.getElementById('att-msg');
        const bEl = document.getElementById('att-bunk');
        const lblEl = document.getElementById('att-bunk-lbl');
        if (att / tot >= req) {
          const canBunk = Math.floor((att - req * tot) / req);
          bEl.textContent = canBunk; bEl.style.color = '#10b981';
          lblEl.textContent = 'Safe Bunks Available';
          msgEl.textContent = canBunk > 0 ? '✅ You are safe! You can bunk up to ' + canBunk + ' more classes and still stay above ' + (req*100) + '%.' : '⚠️ Right on the borderline! Attend the next class to build a buffer.';
        } else {
          const need = Math.ceil((req * tot - att) / (1 - req));
          bEl.textContent = need; bEl.style.color = '#f43f5e';
          lblEl.textContent = 'Classes Must Attend';
          msgEl.textContent = '❌ Short of target! You must attend the next ' + need + ' consecutive classes to reach ' + (req*100) + '%.';
        }
      }
      ['att-tot','att-att','att-req'].forEach(id => document.getElementById(id).addEventListener('input', calcAtt));
      calcAtt();`,
    faqs: [['How is the bunk count calculated?', 'It solves (Attended) / (Total + Bunks) >= Target% so you know the exact maximum lectures you can miss safely.']]
  },
  {
    slug: 'upi-payment-standee-maker',
    title: 'UPI Payment Standee Maker Free Printable | RozgarTools',
    desc: 'Create a professional printable UPI QR payment standee poster for your shop, cafe or clinic. Supports GPay, PhonePe, Paytm & BHIM.',
    keywords: 'upi payment standee maker, printable upi qr poster, shop qr code standee generator, phonepe gpay paytm qr standee free',
    badge: '🏪 Shopkeeper Utility • Free Print',
    h1: 'UPI Payment Standee Maker',
    subtitle: 'Design a clean, printable counter QR standee with your Shop Name, UPI ID, and theme color in 10 seconds.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>Shop / Business Name</label><input type="text" id="st-name" class="t3-input" value="Shree Ganesh Store"></div>
          <div class="t3-field"><label>UPI ID (VPA)</label><input type="text" id="st-upi" class="t3-input" value="shopkeeper@upi"></div>
          <div class="t3-row-2">
            <div class="t3-field"><label>Header Color</label><input type="color" id="st-color" class="t3-input" style="height:42px;padding:3px;" value="#0f766e"></div>
            <div class="t3-field"><label>Tagline</label><input type="text" id="st-tag" class="t3-input" value="Scan & Pay with Any UPI App"></div>
          </div>
          <button type="button" id="st-dl" class="btn btn-primary" style="width:100%;">📥 Download Printable Standee PNG</button>
        </div>
        <div class="t3-card" style="text-align:center;">
          <div id="st-qr-hidden" style="display:none;"></div>
          <canvas id="st-canvas" width="600" height="820" style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 10px 25px rgba(0,0,0,0.35);"></canvas>
        </div>
      </div>`,
    extraHead: '<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>',
    scriptHtml: `
      function drawStandee() {
        const name = document.getElementById('st-name').value.trim() || 'My Shop';
        const upi = document.getElementById('st-upi').value.trim() || 'shop@upi';
        const color = document.getElementById('st-color').value || '#0f766e';
        const tag = document.getElementById('st-tag').value.trim() || 'Scan & Pay';
        const holder = document.getElementById('st-qr-hidden');
        holder.innerHTML = '';
        if (typeof QRCode === 'undefined') return;
        new QRCode(holder, { text: 'upi://pay?pa=' + encodeURIComponent(upi) + '&pn=' + encodeURIComponent(name) + '&cu=INR', width: 340, height: 340 });
        setTimeout(() => {
          const qrSrc = holder.querySelector('canvas') || holder.querySelector('img');
          const c = document.getElementById('st-canvas'), ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 600, 820);
          ctx.fillStyle = color; ctx.fillRect(0, 0, 600, 150);
          ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
          ctx.font = 'bold 34px sans-serif'; ctx.fillText(name.slice(0, 26), 300, 72);
          ctx.font = '600 18px sans-serif'; ctx.fillText(tag.slice(0, 40), 300, 114);
          if (qrSrc) ctx.drawImage(qrSrc, 130, 195, 340, 340);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 24px sans-serif'; ctx.fillText('UPI ID: ' + upi, 300, 595);
          ctx.fillStyle = '#475569'; ctx.font = '18px sans-serif'; ctx.fillText('Google Pay  •  PhonePe  •  Paytm  •  BHIM', 300, 665);
          ctx.fillStyle = color; ctx.fillRect(0, 770, 600, 50);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('THANK YOU FOR VISITING', 300, 801);
        }, 60);
      }
      ['st-name','st-upi','st-color','st-tag'].forEach(id => document.getElementById(id).addEventListener('input', drawStandee));
      document.getElementById('st-dl').addEventListener('click', () => {
        const a = document.createElement('a'); a.href = document.getElementById('st-canvas').toDataURL('image/png'); a.download = 'upi-standee.png'; a.click();
      });
      window.addEventListener('load', drawStandee);`,
    faqs: [['Does this standee work with PhonePe, GPay, and Paytm?', 'Yes, it generates a standard NPCI UPI QR code accepted by all UPI apps in India.']]
  },
  {
    slug: 'govt-form-document-validator',
    title: 'Government Form Document Validator | RozgarTools',
    desc: 'Verify if your photo, signature, or document meets SSC, UPSC, IBPS & Railway file size (KB), pixel dimensions, and JPEG format rules before uploading.',
    keywords: 'government form document validator, ssc photo size checker, upsc photo dimension checker, sarkari form image validator',
    badge: '✅ Pre-Upload Checker',
    h1: 'Government Form Document Validator',
    subtitle: 'Check your Photo, Signature, or PDF before uploading to SSC, UPSC, IBPS, or Railway portals to avoid rejection.',
    bodyHtml: `
      <div class="t3-grid">
        <div class="t3-card">
          <div class="t3-field"><label>1. Select Exam & Document Type</label>
            <select id="val-rule" class="t3-input">
              <option value="ssc-photo">SSC CGL/CHSL/MTS — Photo (20–50 KB, JPG)</option>
              <option value="ssc-sign">SSC CGL/CHSL/MTS — Signature (10–20 KB, JPG)</option>
              <option value="upsc-photo">UPSC Civil Services — Photo (20–300 KB, JPG)</option>
              <option value="ibps-photo">IBPS / SBI — Photo (20–50 KB, 200×230 px, JPG)</option>
              <option value="rrb-photo">Railway RRB — Photo (30–70 KB, JPG)</option>
            </select>
          </div>
          <div class="t3-field"><label>2. Upload File to Validate</label><input type="file" id="val-file" class="t3-input" accept="image/*,.pdf"></div>
        </div>
        <div class="t3-card">
          <h3 style="margin-bottom:0.85rem;">Validation Report</h3>
          <div id="val-report" style="font-size:0.9rem;color:var(--text-muted);">Upload a file to see pass/fail verification.</div>
        </div>
      </div>`,
    scriptHtml: `
      const RULES = {
        'ssc-photo': { minKb: 20, maxKb: 50, ext: ['jpg','jpeg'] },
        'ssc-sign': { minKb: 10, maxKb: 20, ext: ['jpg','jpeg'] },
        'upsc-photo': { minKb: 20, maxKb: 300, ext: ['jpg','jpeg'] },
        'ibps-photo': { minKb: 20, maxKb: 50, ext: ['jpg','jpeg'] },
        'rrb-photo': { minKb: 30, maxKb: 70, ext: ['jpg','jpeg'] }
      };
      function runVal() {
        const f = document.getElementById('val-file').files[0];
        if (!f) return;
        const rule = RULES[document.getElementById('val-rule').value];
        const kb = f.size / 1024;
        const ext = (f.name.split('.').pop() || '').toLowerCase();
        const okKb = kb >= rule.minKb && kb <= rule.maxKb;
        const okExt = rule.ext.includes(ext);
        const rep = document.getElementById('val-report');
        const render = (dims) => {
          rep.innerHTML =
            '<p style="margin-bottom:0.5rem;">' + (okExt ? '✅' : '❌') + ' <strong>Format:</strong> .' + ext.toUpperCase() + ' (Required: JPG/JPEG)</p>' +
            '<p style="margin-bottom:0.5rem;">' + (okKb ? '✅' : '❌') + ' <strong>File Size:</strong> ' + kb.toFixed(1) + ' KB (Required: ' + rule.minKb + '–' + rule.maxKb + ' KB)</p>' +
            (dims ? '<p style="margin-bottom:0.75rem;">📐 <strong>Dimensions:</strong> ' + dims + '</p>' : '') +
            (!okKb ? '<a href="govt-photo-resizer.html" class="btn btn-primary btn-sm">Fix Size in Photo Resizer →</a>' : '<span style="color:#10b981;font-weight:700;">🎉 Ready for Portal Upload!</span>');
        };
        if (f.type.startsWith('image/')) {
          const img = new Image(); img.onload = () => render(img.width + ' × ' + img.height + ' px'); img.src = URL.createObjectURL(f);
        } else render('');
      }
      document.getElementById('val-file').addEventListener('change', runVal);
      document.getElementById('val-rule').addEventListener('change', runVal);`,
    faqs: [['What if my photo fails the KB check?', 'Use our Sarkari Photo Resizer tool to compress your photo or signature to the exact required KB.']]
  }
];

for (const t of toolsA) {
  fs.writeFileSync(`tools/${t.slug}.html`, buildToolPage(t));
}
console.log('Generated first 5 Step-3 tools!');
