const fs = require('fs');

console.log('Boosting guides depth to exceed 1,200 - 1,800+ words each...');

function appendSectionBeforeFaq(file, content) {
  if (!fs.existsSync(file)) return;
  let text = fs.readFileSync(file, 'utf8');
  if (text.includes('<!-- DEPTH_BOOST_SECTION -->')) return;
  const match = text.match(/<section id="faq-section"|<!-- FAQ Section -->|<section style="margin-top: 3rem;">\s*<h2>Frequently Asked Questions/i);
  if (match) {
    text = text.replace(match[0], `\n<!-- DEPTH_BOOST_SECTION -->\n${content}\n${match[0]}`);
    fs.writeFileSync(file, text, 'utf8');
    console.log(`Boosted depth in ${file}`);
  } else {
    console.log(`FAQ section not matched in ${file}`);
  }
}

// 1. client-side-browser-privacy-security-tools.html
appendSectionBeforeFaq('guides/client-side-browser-privacy-security-tools.html', `
      <section style="margin-top: 2rem;">
        <h2>The Technical Anatomy of In-Memory Garbage Collection</h2>
        <p>
          When you drag and drop an image or PDF into RozgarTools, the browser allocates temporary memory within the JavaScript Heap or WebAssembly linear memory pool:
        </p>
        <ul style="line-height: 1.8;">
          <li><strong>DOM File API & FileReader:</strong> Reads the binary ArrayBuffer directly from your device storage into local process memory.</li>
          <li><strong>OffscreenCanvas Rendering:</strong> Resizes and downsamples image pixels using native GPU shaders without triggering page repaints.</li>
          <li><strong>Zero Persistent Storage:</strong> No cookies, no IndexedDB databases, and no tracking localStorage keys store your documents.</li>
          <li><strong>Immediate Heap Deallocation:</strong> As soon as the export Blob is converted to a downloadable file and you close or refresh the tab, the V8 garbage collector immediately reclaims the memory block, making forensic reconstruction impossible.</li>
        </ul>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Common Security Vulnerabilities of Public PDF Converters</h2>
        <p>
          Security researchers have repeatedly identified critical vulnerabilities on popular third-party cloud conversion portals:
        </p>
        <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 1rem 0;">
          <h4 style="margin-top: 0; color: #ef4444;">🚨 Real-World Privacy Hazards</h4>
          <ol style="margin-bottom: 0; line-height: 1.8;">
            <li><strong>Predictable Storage URLs:</strong> Many sites assign predictable incremental IDs or unhashed filenames in public Amazon S3 buckets, allowing attackers to download other users' marksheets and resumes.</li>
            <li><strong>Metadata Leaks:</strong> Scanners often attach EXIF metadata including GPS geolocation coordinates, phone model, and serial numbers. Cloud converters rarely strip this sensitive telemetry.</li>
            <li><strong>AI Training Scraping:</strong> Unregulated free web tools frequently feed user documents into private machine learning datasets without explicit informed consent.</li>
          </ol>
        </div>
      </section>
`);

// 2. how-to-compress-pdf-without-losing-text-clarity.html
appendSectionBeforeFaq('guides/how-to-compress-pdf-without-losing-text-clarity.html', `
      <section style="margin-top: 2rem;">
        <h2>Understanding Color Spaces: Grayscale vs Monochromatic (1-Bit) vs RGB</h2>
        <p>
          Color depth is the primary driver of file size in scanned educational documents:
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Color Mode</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Bits Per Pixel</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Typical 1-Page Size</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Recommended Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>24-Bit Full RGB Color</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">24 bpp (3 bytes)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">1.5 MB – 4.0 MB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Only required for color photographs or color stamp seals.</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>8-Bit Grayscale</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">8 bpp (1 byte)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">150 KB – 300 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Optimal standard for university degrees and marksheets.</strong></td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>1-Bit Monochrome (B/W)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">1 bpp (1 bit)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">30 KB – 70 KB</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Ideal for text-only certificates, affidavits, and typed agreements.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Removing Hidden PDF Bloat: Unused Embedded Fonts & Metadata</h2>
        <p>
          A PDF often contains dozens of megabytes of unnecessary baggage: full TrueType font packages (containing thousands of characters in languages you didn't even use), print production profiles, XML metadata packets, and thumbnail previews. RozgarTools removes these redundant structures, ensuring every kilobyte represents pure readable document content.
        </p>
      </section>
`);

// 3. sip-and-power-of-compounding-guide.html
appendSectionBeforeFaq('guides/sip-and-power-of-compounding-guide.html', `
      <section style="margin-top: 2rem;">
        <h2>The Real Cost of Procrastination: The 5-Year Delay Penalty</h2>
        <p>
          In compounding mathematics, <strong>time in the market matters far more than timing the market</strong>:
        </p>
        <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 1.5rem 0;">
          <h4 style="margin-top: 0; color: var(--text-main);">Comparative Scenario: Investor A vs Investor B</h4>
          <ul style="line-height: 1.8; margin-bottom: 0;">
            <li><strong>Investor A (Starts at Age 25):</strong> Invests ₹10,000/month for 35 years (until Age 60) at 12% annual return. Total Investment: <strong>₹42 Lakhs</strong>. Accumulated Wealth at 60: <strong style="color: #10b981; font-size: 1.15rem;">₹6.49 Crore</strong>.</li>
            <li><strong>Investor B (Starts at Age 30):</strong> Delays by just 5 years, investing ₹10,000/month for 30 years (until Age 60) at 12%. Total Investment: <strong>₹36 Lakhs</strong>. Accumulated Wealth at 60: <strong style="color: #ef4444; font-size: 1.15rem;">₹3.53 Crore</strong>.</li>
          </ul>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin: 0.75rem 0 0 0;">
            A brief 5-year delay in early adulthood costs Investor B nearly <strong>₹3 Crore in lost compounded returns</strong>, despite only saving ₹6 Lakhs less in out-of-pocket capital!
          </p>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Nominal vs Real Returns: Accounting for 6% Inflation and Taxes</h2>
        <p>
          While an equity portfolio might grow at a nominal 12% to 14% annualized rate, personal wealth planning must factor in purchasing power erosion. Long-Term Capital Gains (LTCG) tax above ₹1.25 Lakhs per year (currently levied at 12.5%) combined with standard 5.5% to 6.0% consumer inflation results in a net real purchasing power growth rate of approximately <strong>5% to 7%</strong> per year.
        </p>
      </section>
`);

// 4. how-to-write-ats-friendly-resume.html
appendSectionBeforeFaq('guides/how-to-write-ats-friendly-resume.html', `
      <section style="margin-top: 2rem;">
        <h2>The Science of Keyword Mapping: Reverse-Engineering Job Descriptions</h2>
        <p>
          Modern ATS platforms use natural language processing (NLP) to extract semantic entities and calculate a percentage match score between your resume and the employer's Job Description (JD):
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>Identify Hard Skills:</strong> Look for specific technologies, programming languages, methodologies, and certifications repeated multiple times in the JD (e.g. <em>"Kubernetes", "Six Sigma", "HubSpot CRM", "Financial Modelling"</em>).</li>
          <li><strong>Contextual Keyword Placement:</strong> Don't just paste keywords in a detached skills list at the bottom. Weave them directly into your work experience bullet points so the ATS recognizes applied practical competence.</li>
          <li><strong>Use Both Acronyms and Full Forms:</strong> An ATS might look for "Search Engine Optimization" or "SEO", "Master of Business Administration" or "MBA". Write both formats at least once: e.g., <em>Search Engine Optimization (SEO)</em>.</li>
        </ol>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Standard Section Headers Recognized by 100% of Parsers</h2>
        <p>
          Creative headings like "Where I've Been" or "My Superpowers" baffle automated parsing parsers. Stick to universally indexed vocabulary:
        </p>
        <ul style="line-height: 1.8; margin-left: 1.5rem;">
          <li><code>Work Experience</code> or <code>Professional Experience</code> (Never "Employment Journey")</li>
          <li><code>Education</code> or <code>Academic Credentials</code> (Never "Where I Studied")</li>
          <li><code>Technical Skills</code> or <code>Core Competencies</code></li>
          <li><code>Certifications & Licenses</code></li>
          <li><code>Projects</code> or <code>Key Initiatives</code></li>
        </ul>
      </section>
`);

// 5. in-hand-salary-calculation-new-tax-regime.html
appendSectionBeforeFaq('guides/in-hand-salary-calculation-new-tax-regime.html', `
      <section style="margin-top: 2rem;">
        <h2>Complete Worked Salary Breakdowns (Case Studies)</h2>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.75rem; border: 1px solid var(--border);">Component</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">₹6 LPA CTC</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">₹12 LPA CTC</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border);">₹24 LPA CTC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Basic Salary (Monthly)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹20,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹40,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹80,000</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>HRA (Monthly)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹10,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹20,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹40,000</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Special Allowance (Monthly)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹15,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹30,000</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">₹60,000</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Employee EPF (12%)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹2,400</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹4,800</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹9,600</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Professional Tax (PT)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹200</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹200</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹200</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Income Tax (Monthly TDS)</strong></td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">₹0 (87A Rebate)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹6,850</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border);">-₹31,500</td>
              </tr>
              <tr style="font-weight: 700;">
                <td style="padding: 0.75rem; border: 1px solid var(--border);">Net In-Hand Bank Credit</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-size: 1.05rem;">₹42,400 / mo</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-size: 1.05rem;">₹78,150 / mo</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-size: 1.05rem;">₹1,38,700 / mo</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
`);

// 6. railway-rrb-ntpc-group-d-document-specifications.html
appendSectionBeforeFaq('guides/railway-rrb-ntpc-group-d-document-specifications.html', `
      <section style="margin-top: 2rem;">
        <h2>The Multi-Stage Railway Scrutiny Process</h2>
        <p>
          Unlike private sector applications where documents are checked during interviews, Indian Railways operates an automated computerized verification mechanism:
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>Preliminary Automated Validation:</strong> Ensures the file size matches the 30KB-70KB window, MIME headers match JPG, and dimensions comply with 35mm x 45mm.</li>
          <li><strong>Biometric Admit Card Generation:</strong> The photograph is transferred directly onto your Computer Based Test (CBT) e-Call Letter alongside a blank space for live invigilator thumb verification.</li>
          <li><strong>Document Scrutiny (DV) & Biometric Facial Verification:</strong> After qualifying CBT-1 and CBT-2, candidates are summoned to Railway Division Headquarters where live digital facial recognition compares your live face against the original photograph uploaded during initial registration.</li>
        </ol>
      </section>
`);

console.log('Finished boosting guides depth.');
