const fs = require('fs');

function enrichFile(filePath, extraContent) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('<!-- INJECTED_EDUCATIONAL_CONTENT -->')) return;

  const match = content.match(/<h[23][^>]*>.*?(faq|frequently).*?<\/h[23]>/i);
  if (match) {
    const replacement = `\n<!-- INJECTED_EDUCATIONAL_CONTENT -->\n${extraContent}\n${match[0]}`;
    content = content.replace(match[0], replacement);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Enriched ${filePath}`);
  } else {
    console.log(`Could not find FAQ heading in ${filePath}`);
  }
}

// 1. image-to-text.html
enrichFile('tools/image-to-text.html', `
      <h3>Image Preprocessing Techniques for Maximum OCR Accuracy</h3>
      <p>
        To achieve optical character recognition accuracy exceeding 98%, the input bitmap must undergo rigorous pre-processing:
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>High Contrast & Illumination:</strong> Shadows cast by your smartphone or hand over the document degrade binarization thresholds. Always photograph documents with balanced frontal lighting.</li>
        <li><strong>Resolution & DPI:</strong> For standard 10pt to 12pt printed typography, an image resolution of at least <strong>300 DPI</strong> (approximately 1500 × 2000 pixels for an A4 page) ensures individual glyph serifs and junctions are distinct.</li>
        <li><strong>Skew & Tilt Correction:</strong> Even a slight 5° rotational tilt can confuse text baseline estimation. Keep the document strictly rectangular within the camera viewfinder.</li>
        <li><strong>Multi-Language Script Detection:</strong> When parsing bilingual documents (e.g. Hindi and English on official Indian certificates), our WebAssembly engine dynamically toggles between Devanagari character segmenters and Latin lexical dictionaries.</li>
      </ul>

      <h3>Client-Side Confidentiality for Sensitive Personal Scans</h3>
      <p>
        When extracting text from Aadhaar cards, PAN credentials, salary slips, or legal contracts, using cloud-based OCR services exposes your most private identity data to server logging and potential leaks. RozgarTools runs the entire neural model locally inside your browser via WebAssembly (WASM). Your photos are decoded directly in your device's RAM and never leave your phone or computer.
      </p>
`);

// 2. salary-calculator.html
enrichFile('tools/salary-calculator.html', `
      <h3>In-Depth Comparison: Old vs New Tax Regime for FY 2025-26 / 2026</h3>
      <p>
        Choosing the optimal tax regime depends heavily on your annual gross compensation and eligible deductions:
      </p>
      <div style="overflow-x: auto; margin: 1.5rem 0;">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
              <th style="padding: 0.75rem; border: 1px solid var(--border);">Feature</th>
              <th style="padding: 0.75rem; border: 1px solid var(--border);">New Tax Regime (Default)</th>
              <th style="padding: 0.75rem; border: 1px solid var(--border);">Old Tax Regime (Optional)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Standard Deduction</strong></td>
              <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">₹75,000 (Flat)</td>
              <td style="padding: 0.75rem; border: 1px solid var(--border);">₹50,000 (Flat)</td>
            </tr>
            <tr style="background: var(--bg-surface);">
              <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Tax Rebate (Sec 87A)</strong></td>
              <td style="padding: 0.75rem; border: 1px solid var(--border); color: #10b981; font-weight: 700;">Full rebate up to ₹7,00,000 taxable income</td>
              <td style="padding: 0.75rem; border: 1px solid var(--border);">Rebate up to ₹5,00,000 taxable income</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Section 80C Deductions</strong></td>
              <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">Not Allowed (₹0)</td>
              <td style="padding: 0.75rem; border: 1px solid var(--border);">Allowed up to ₹1,50,000 (EPF, ELSS, PPF, LIC)</td>
            </tr>
            <tr style="background: var(--bg-surface);">
              <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>HRA Exemption (Sec 10(13A))</strong></td>
              <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">Not Allowed (₹0)</td>
              <td style="padding: 0.75rem; border: 1px solid var(--border);">Allowed based on actual rent paid</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border: 1px solid var(--border);"><strong>Home Loan Interest (Sec 24b)</strong></td>
              <td style="padding: 0.75rem; border: 1px solid var(--border); color: #ef4444;">Not Allowed for self-occupied property</td>
              <td style="padding: 0.75rem; border: 1px solid var(--border);">Allowed up to ₹2,00,000 deduction</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Detailed Anatomy of Monthly Salary Deductions:</h3>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>Employee Provident Fund (EPF 12%):</strong> Calculated as 12% of (Basic Salary + DA). Fully invested into your sovereign EPFO retirement account yielding compounding interest.</li>
        <li><strong>Professional Tax (PT):</strong> A state municipal levy capped at ₹2,500 annually under Article 276(2) of the Constitution of India. Usually deducted as ₹200/month (with ₹300 in one month).</li>
        <li><strong>Tax Deducted at Source (TDS):</strong> Estimated annual income tax divided across remaining financial year months, deducted by employers under Section 192 of the Income Tax Act.</li>
      </ul>
`);

// 3. unlock-pdf.html
enrichFile('tools/unlock-pdf.html', `
      <h3>Understanding PDF Password Architecture: User vs Owner Passwords</h3>
      <p>
        The Adobe PDF specification (ISO 32000-1) defines two distinct cryptographic security layers:
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>User Password (Document Open Password):</strong> Encrypts the entire binary payload of the PDF using standard 128-bit or 256-bit AES encryption. Without the authorized password, the document cannot be opened or decrypted.</li>
        <li><strong>Owner Password (Permissions / Restrictions Password):</strong> Allows viewing the document, but locks administrative privileges such as content copying, high-resolution printing, page extraction, or annotation.</li>
      </ul>

      <h3>Legal and Ethical Boundaries of PDF Password Removal</h3>
      <p>
        Our client-side unlock utility is designed to help users unlock their own legally owned documents—such as password-protected bank e-statements, encrypted Aadhaar PDFs, or academic transcripts—where the user knows the authorization key and wishes to create an unencumbered copy for government job portal submission. We strictly prohibit utilizing decryption tools for unauthorized copyright circumvention or malicious tampering.
      </p>
`);

// 4. protect-pdf.html
enrichFile('tools/protect-pdf.html', `
      <h3>Why Encrypt Confidential PDF Documents Before Sharing?</h3>
      <p>
        Whenever you send sensitive financial statements, Aadhaar cards, property deeds, or employment contracts over email or WhatsApp, unencrypted PDFs are vulnerable to interception or unauthorized forwarding.
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>Military-Grade AES-128 Encryption:</strong> RozgarTools applies robust standard symmetric key cryptography, scrambling binary byte streams so that only recipients possessing your designated passphrase can decrypt and view the document.</li>
        <li><strong>Zero Cloud Vulnerability:</strong> Unlike cloud converters that upload your unencrypted confidential PDF to external servers, our encryption runs 100% inside your local device's browser memory. Your password and document never leave your computer.</li>
      </ul>
`);

// 5. rotate-pdf.html
enrichFile('tools/rotate-pdf.html', `
      <h3>Why Document Orientation Matters for Portal Scrutiny</h3>
      <p>
        Government recruitment bodies (such as SSC, UPSC, and State PSCs) reject sideways or upside-down document uploads during administrative verification. If an admit card evaluator or scrutiny officer cannot read your educational marksheet or certificate without rotating their monitor, the application is frequently flagged for deficiency.
      </p>
      <h3>Permanent Orientation Encoding vs Temporary Viewing Rotation</h3>
      <p>
        Many desktop PDF viewers allow you to temporarily rotate a document for reading, but fail to save the updated viewport transformation matrix into the PDF cross-reference table. When uploaded to an exam portal, the document reverts to its original flawed orientation. RozgarTools modifies the permanent <code>/Rotate</code> dictionary attribute of individual PDF page objects directly inside your browser memory, ensuring the orientation remains locked across all operating systems.
      </p>
`);

// 6. pdf-page-numbers.html
enrichFile('tools/pdf-page-numbers.html', `
      <h3>Standard Pagination Formats for Official & Legal Filings</h3>
      <p>
        When submitting multi-page project dossiers, legal affidavits, or academic dissertations, sequential page numbering is essential:
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>"Page X of Y" Format:</strong> Highly recommended for tender submissions, judicial affidavits, and contractual filings to prove that no intermediary pages were removed or inserted.</li>
        <li><strong>Bottom Center vs Bottom Right Placement:</strong> For double-sided printed reports, bottom center positioning ensures numbers are never obscured by binding margins or staples.</li>
      </ul>
`);

// 7. pdf-watermark.html
enrichFile('tools/pdf-watermark.html', `
      <h3>Digital Watermarking for Fraud Prevention & Document Security</h3>
      <p>
        In an era of rampant identity misuse, stamping watermarks like <em>"CONFIDENTIAL - FOR SSC APPLICATION ONLY"</em> or <em>"SUBMITTED TO BANK FOR KYC PURPOSE ONLY"</em> across photocopies of your Aadhaar card, PAN card, or bank statements prevents unauthorized third parties from reusing your documents for fraudulent loan applications or SIM card registrations.
      </p>
`);

// 8. passport-photo-sheet-maker.html
enrichFile('tools/passport-photo-sheet-maker.html', `
      <h3>Standard 4×6 (4R) Photo Paper Printing Guidelines</h3>
      <p>
        Printing single passport photos at commercial photo studios often costs ₹50 to ₹100 for 4 to 8 copies. With our <strong>Passport Photo Sheet Maker</strong>, you can arrange 8, 12, or 16 compliant photos on a standard <strong>4×6 inch (4R) photo sheet</strong>:
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li>Save the generated high-resolution 300 DPI image onto a USB drive or your smartphone.</li>
        <li>Visit any local instant photo lab or print kiosk and request a single 4×6 print on glossy photo paper (costing only ₹5 to ₹10).</li>
        <li>Use clean scissors or a craft cutter along our printed border guidelines to obtain studio-grade passport photos at 90% cost savings!</li>
      </ul>
`);

// 9. ats-resume-checker.html
enrichFile('tools/ats-resume-checker.html', `
      <h3>How Our ATS Algorithmic Engine Evaluates Your Resume</h3>
      <p>
        Our client-side ATS checker scans your document against the core parsing metrics utilized by enterprise systems like Workday, Taleo, and Greenhouse:
      </p>
      <ul style="line-height: 1.8; margin-left: 1.5rem;">
        <li><strong>Text Extraction Cleanliness:</strong> Verifies that fonts are embedded as selectable Unicode strings and not converted into unparseable raster image blocks.</li>
        <li><strong>Standard Section Recognition:</strong> Checks for universally understood headings (Work Experience, Education, Skills, Summary, Contact Information).</li>
        <li><strong>Action Verb & Quantified Metric Density:</strong> Analyzes whether bullet points feature measurable results (percentages, revenue, time savings) or mere passive duties.</li>
      </ul>
`);

console.log('Finished comprehensive tool enrichment.');
