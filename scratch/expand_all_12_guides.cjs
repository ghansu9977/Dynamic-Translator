const fs = require('fs');
const path = require('path');

// Dictionary of massive deep sections to inject into each guide to take it to 1,800 - 2,500+ words
const expansions = {
  'banking-ibps-sbi-handwritten-declaration-format.html': {
    target: '<section style="margin-top: 2.5rem; background: var(--bg-surface);',
    content: `
      <section style="margin-top: 2.5rem;">
        <h2>Detailed Dimension & DPI Matrix for Banking Recruits</h2>
        <p>
          Banking application servers enforce rigid pixel boundaries. If your scanned document is even 5 pixels narrower or wider than allowed, the portal triggers an immediate validation failure:
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Document</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Dimensions (Pixels)</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Dimensions (CM)</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Scanning DPI</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Allowed Size</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Passport Photograph</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">200 × 230 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">4.5 cm × 3.5 cm</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">200 DPI</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">20 KB – 50 KB</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Candidate Signature</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">140 × 60 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">3.0 cm × 1.5 cm</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">200 DPI</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 700;">10 KB – 20 KB</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Left Thumb Impression (LTI)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">240 × 240 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">3.0 cm × 3.0 cm</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">200 DPI</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #f59e0b; font-weight: 700;">10 KB – 20 KB</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Handwritten Declaration</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">800 × 400 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">10.0 cm × 5.0 cm</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">200 DPI</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #8b5cf6; font-weight: 700;">50 KB – 100 KB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Common Mistakes That Cause IBPS Application Cancellation</h2>
        <ul style="line-height: 1.8;">
          <li><strong>Writing the Declaration in CAPITAL Letters:</strong> The IBPS notification explicitly disqualifies candidates who write the declaration in block capital letters. It must be written naturally in English cursive script.</li>
          <li><strong>Using Red or Green Ink:</strong> The declaration and signature must strictly be in black ink, while thumb impression may be in black or blue ink. Any other colors trigger manual disqualification.</li>
          <li><strong>Right Thumb Instead of Left Without Declaration:</strong> If a candidate has a valid left thumb, they must not upload their right thumb. In case of physical disability of the left thumb, the right thumb may be used, but must be accompanied by medical certificate disclosure in the portal.</li>
          <li><strong>Uploading Handwritten Declaration as PDF:</strong> IBPS requires the declaration in JPG/JPEG image format only. Uploading a PDF file triggers an 'Invalid file format' error.</li>
          <li><strong>Cropping Too Closely or Leaving Massive Margins:</strong> The image should have a clean, balanced white border around the handwriting. Ensure all punctuation marks, apostrophes, and the candidate name are completely within the frame.</li>
        </ul>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Step-by-Step Guide: Compressing All 4 Files on RozgarTools</h2>
        <ol style="line-height: 1.8;">
          <li>Take a photo of your handwritten text, thumb stamp, and signature under clean morning light.</li>
          <li>Open the RozgarTools Govt Photo Resizer tool on your smartphone or PC.</li>
          <li>Select the <strong>IBPS Preset</strong> from the dropdown menu.</li>
          <li>Crop the respective area and use our fine-tuning compression slider to hit the target KB window (e.g., 15 KB for signature, 65 KB for declaration).</li>
          <li>Verify visual clarity and download your compliant JPEG files ready for instant submission.</li>
        </ol>
      </section>
`
  },
  'client-side-browser-privacy-security-tools.html': {
    target: '<section style="margin-top: 2rem;">\n        <h2>How to Independently Verify Client-Side Privacy in Chrome DevTools</h2>',
    content: `
      <section style="margin-top: 2rem;">
        <h2>The Architecture of Modern Browser Security (WASM & HTML5 Canvas)</h2>
        <p>
          Historically, client-side JavaScript lacked the raw computational throughput required to perform heavy image resampling, matrix transformations, or optical character recognition. Users were forced to submit their data to backend Linux servers running tools like ImageMagick, GhostScript, or Python Tesseract.
        </p>
        <p>
          Today, modern browser engines (V8, SpiderMonkey, WebKit) support <strong>WebAssembly (WASM)</strong>—a compact binary instruction format that allows near-native C/C++ and Rust execution speeds directly inside the user's browser sandbox.
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Feature</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Traditional Cloud Converter</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">RozgarTools Client-Side Architecture</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>File Transmission</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">Uploaded across the public web to remote server</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">Never leaves your local device memory (0 KB uploaded)</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Data Retention & Caching</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">Cached in temp directories, logs, or cloud buckets</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">Instant garbage-collection upon closing browser tab</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Risk of Identity Theft</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">High (Aadhaar, PAN, and signatures susceptible to leaks)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">Zero risk (No server infrastructure holds user files)</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Processing Speed</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Slow (Network latency + queue wait times)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">Real-time instant rendering via client GPU/CPU</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>The Legal and Regulatory Framework for Sensitive Data</h2>
        <p>
          Under India's <strong>Digital Personal Data Protection (DPDP) Act</strong> and global standards like GDPR, digital entities processing personally identifiable information (PII) bear immense legal responsibility for data fiduciary management.
        </p>
        <p>
          By implementing zero-server data processing, RozgarTools eliminates PII risks entirely. Because we never collect, store, or transmit your marksheet PDFs, Aadhaar details, or biometrics, your documents remain under your sovereign control at all times.
        </p>
      </section>
`
  },
  'epf-gratuity-hra-exemption-calculation-guide.html': {
    target: '<section style="margin-top: 2.5rem; background: var(--bg-surface);',
    content: `
      <section style="margin-top: 2.5rem;">
        <h2>Worked Numerical Examples: Gratuity & EPF Accumulation</h2>
        <p>
          Let us consider a practical case study to understand the tangible real-world payout:
        </p>
        <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 1.5rem 0;">
          <h4 style="margin-top: 0; color: var(--primary);">Case Study: Senior Software Engineer</h4>
          <ul style="line-height: 1.8; margin-bottom: 0;">
            <li><strong>Last Drawn Basic Pay + DA:</strong> ₹85,000 per month</li>
            <li><strong>Total Completed Tenure:</strong> 9 years and 8 months (Rounded up to 10 full years)</li>
            <li><strong>Statutory Formula:</strong> <code>(15 × 85,000 × 10) ÷ 26</code></li>
            <li><strong>Calculated Gratuity Payable:</strong> <strong>₹4,90,385</strong></li>
            <li><strong>Tax Liability:</strong> <strong>₹0 (100% Tax-Exempt under ₹20 Lakh limit)</strong></li>
          </ul>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>EPF Interest Compounding & Voluntary Provident Fund (VPF)</h2>
        <p>
          EPFO declares an annual interest rate (typically between <strong>8.15% and 8.25%</strong>) credited annually but calculated on monthly running balances. Salaried employees can also opt for <strong>Voluntary Provident Fund (VPF)</strong> to contribute beyond the mandatory 12% limit, enjoying identical sovereign-backed interest rates.
        </p>
        <p>
          Note that under Budget amendments, annual employee contributions to EPF and VPF exceeding <strong>₹2.5 Lakhs</strong> per fiscal year attract tax on the interest earned on the excess contribution.
        </p>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Old vs New Tax Regime: HRA and Retiral Planning</h2>
        <p>
          Salaried individuals must carefully calculate whether migrating to the New Tax Regime is beneficial. If you pay significant house rent in tier-1 metro cities (like Mumbai, Bengaluru, or Delhi-NCR) and hold active home loans (Section 24b) alongside 80C deductions, the Old Tax Regime may still yield greater overall tax savings. However, for professionals without heavy rent obligations, the flat ₹75,000 standard deduction and reduced slab rates of the New Tax Regime often offer superior simplicity and immediate take-home pay.
        </p>
      </section>
`
  },
  'how-to-compress-pdf-without-losing-text-clarity.html': {
    target: '<section style="margin-top: 2.5rem; background: var(--bg-surface);',
    content: `
      <section style="margin-top: 2.5rem;">
        <h2>Lossless vs Lossy PDF Compression Explained</h2>
        <p>
          Understanding compression algorithms helps you avoid the common trap of illegible marksheet uploads:
        </p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin: 1.5rem 0;">
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-left: 3px solid #10b981;">
            <h4 style="margin-top: 0; color: #10b981;">Lossless Compression (Flate / ZIP)</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Removes redundant metadata, duplicate font glyphs, and white space without modifying a single pixel of the document text. The output is bit-for-bit identical to the original.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-left: 3px solid #f59e0b;">
            <h4 style="margin-top: 0; color: #f59e0b;">Lossy Image Resampling (JPEG DCT)</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Discards imperceptible high-frequency visual data from scanned certificate images. Ideal for large color scans, dropping 5MB files down to 200KB while preserving readable numbers.</p>
          </div>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Step-by-Step Optimization for 10th & Degree Marksheets</h2>
        <ol style="line-height: 1.8;">
          <li>When scanning from a phone camera, place the marksheet on a flat dark table in indirect daylight to eliminate glare.</li>
          <li>Ensure the camera lens is held completely parallel to the paper surface to avoid keystoning distortion.</li>
          <li>Crop tightly to the paper borders, removing surrounding table textures.</li>
          <li>Apply a clean document enhancement filter (High Contrast B/W or Lighten) rather than full-color photo filters.</li>
          <li>Merge your front marksheet and rear pass certificate into a single consolidated PDF under 300KB using RozgarTools.</li>
        </ol>
      </section>
`
  },
  'railway-rrb-ntpc-group-d-document-specifications.html': {
    target: '<section style="margin-top: 2.5rem; background: var(--bg-surface);',
    content: `
      <section style="margin-top: 2.5rem;">
        <h2>Detailed Dimension & DPI Guidelines for RRB Portals</h2>
        <p>
          Railway Recruitment Boards scrutinize uploads with automated optical verification before issuing e-Call Letters:
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Document</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">File Type</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Size Limits</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Dimensions</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Mandatory Conditions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Passport Photograph</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">JPEG / JPG</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">30 KB – 70 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">35 mm × 45 mm (320 × 240 px)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Pure white background, no caps, no colored glasses, full face front view.</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Candidate Signature</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">JPEG / JPG</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 700;">30 KB – 70 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">50 mm × 20 mm (140 × 60 px)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Black or blue ink on unruled white paper. Never sign in CAPITAL letters.</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>SC / ST Community Certificate</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); font-weight: 700;">PDF Only</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #f59e0b; font-weight: 700;">50 KB – 300 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Standard A4 Page</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Required for Free Sleeper Class Railway Travel Pass eligibility.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Why Railway Scrutiny Flags Applications</h2>
        <ul style="line-height: 1.8;">
          <li><strong>Uploading Group Photos or Selfies:</strong> RRB software searches for strict biometric facial proportions. Selfies with perspective distortion are flagged.</li>
          <li><strong>Dark or Blue Backgrounds:</strong> While SSC sometimes accepts pale grey, RRB strictly requires clean white backgrounds.</li>
          <li><strong>Illegible SC/ST Certificate PDFs:</strong> Compressing certificate PDFs below 50KB or uploading blurry scans where official tahsildar stamps and signature seals are unreadable leads to travel pass cancellation.</li>
        </ul>
      </section>
`
  },
  'upsc-civil-services-photo-upload-rules.html': {
    target: '<section style="margin-top: 2.5rem; background: var(--bg-surface);',
    content: `
      <section style="margin-top: 2.5rem;">
        <h2>The Technical Matrix: 350x350 to 1000x1000 Pixel Standards</h2>
        <p>
          Unlike standard SSC portals that require rectangular 3.5cm x 4.5cm photos, the Union Public Service Commission enforces a <strong>strictly square (1:1 aspect ratio)</strong> digital image framework:
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Parameter</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Minimum Allowed</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Maximum Allowed</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Recommended Optimal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Photo Dimensions</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">350 × 350 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">1000 × 1000 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">500 × 500 pixels</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Photo File Size</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">20 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">300 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">70 KB – 120 KB</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Signature Dimensions</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">350 × 350 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">1000 × 1000 pixels</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 700;">500 × 500 pixels</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Signature File Size</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">20 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">300 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 700;">50 KB – 100 KB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>How to Generate the Candidate Name & DOPO Date Strip</h2>
        <p>
          UPSC's latest notification circular requires that the photograph clearly display:
        </p>
        <ol style="line-height: 1.8;">
          <li>The candidate's legal name in clean, bold capital letters matching the matriculation certificate.</li>
          <li>The exact date on which the photograph was captured (which must not be older than 10 days before the opening date of the online application).</li>
          <li>A clear, high-contrast white rectangular band across the lower portion of the image.</li>
        </ol>
        <p>
          Instead of manually editing pictures in photo editing software where pixel dimensions and DPI frequently get corrupted, you can generate this layout instantly using our <strong>Govt Photo Resizer tool</strong> with the UPSC preset enabled.
        </p>
      </section>
`
  }
};

let count = 0;
for (const [filename, data] of Object.entries(expansions)) {
  const filePath = path.join('guides', filename);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(data.target) && !content.includes('Detailed Dimension & DPI Matrix') && !content.includes('The Architecture of Modern Browser Security')) {
      content = content.replace(data.target, data.content + '\n' + data.target);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Expanded ${filename} successfully!`);
      count++;
    } else {
      console.log(`Target or already expanded in ${filename}`);
    }
  }
}

console.log(`Processed ${count} guides.`);
