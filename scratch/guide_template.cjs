const fs = require('fs');
const path = require('path');

function createHeader(activeLink = 'guides') {
  return `  <!-- Header -->
  <header class="site-header">
    <div class="container nav-wrap">
      <a href="../index.html" class="brand-logo" id="home-logo-link">
        <img src="../assets/logo.png" alt="RozgarTools Logo" class="brand-icon-img">
        <div class="brand-text">Rozgar<span>Tools</span></div>
      </a>
      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-links">
          <li><a href="../index.html"><span>🏠</span> Home</a></li>
          <li><a href="../guides/index.html" class="${activeLink === 'guides' ? 'active' : ''}"><span>📚</span> Knowledge Hub</a></li>
          <li><a href="../tools/govt-photo-resizer.html"><span>📸</span> Photo Resizer</a></li>
          <li><a href="../tools/passport-photo-sheet-maker.html"><span>🖨️</span> Photo Sheet</a></li>
          <li><a href="../tools/resume-builder.html"><span>📄</span> Resume Builder</a></li>
          <li><a href="../about-us.html"><span>ℹ️</span> About Us</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button class="theme-toggle" id="theme-toggle-btn" aria-label="Toggle theme">
          <span class="theme-icon light-icon">☀️</span>
          <span class="theme-icon dark-icon">🌙</span>
        </button>
      </div>
    </div>
  </header>`;
}

function createFooter() {
  return `  <!-- Site Footer -->
  <footer class="site-footer" style="margin-top: 4rem;">
    <div class="container footer-grid">
      <div>
        <div class="brand-logo" style="margin-bottom: 1rem;">
          <div class="brand-icon">⚡</div>
          <div class="brand-text">Rozgar<span>Tools</span></div>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.6;">
          RozgarTools is a premier open-access utility portal providing 100% free, client-side document processing, career utilities, and calculation tools for students, job aspirants, and working professionals across India.
        </p>
      </div>
      <div>
        <h4 style="margin-bottom: 1rem;">Popular Utilities</h4>
        <ul style="list-style: none; font-size: 0.9rem; line-height: 2;">
          <li><a href="../tools/govt-photo-resizer.html">Govt Photo Resizer (20KB - 50KB)</a></li>
          <li><a href="../tools/passport-photo-sheet-maker.html">Passport Photo Sheet Maker</a></li>
          <li><a href="../tools/resume-builder.html">ATS Resume Builder</a></li>
          <li><a href="../tools/typing-test.html">Typing Speed Test (30/35 WPM)</a></li>
          <li><a href="../tools/salary-calculator.html">In-Hand Salary Calculator</a></li>
          <li><a href="../tools/merge-pdf.html">Merge PDF Documents</a></li>
        </ul>
      </div>
      <div>
        <h4 style="margin-bottom: 1rem;">Knowledge & Legal</h4>
        <ul style="list-style: none; font-size: 0.9rem; line-height: 2;">
          <li><a href="../guides/index.html"><strong>Knowledge Hub (All Guides)</strong></a></li>
          <li><a href="../about-us.html">About Us & Editorial Team</a></li>
          <li><a href="../privacy-policy.html">Privacy Policy (Zero Data Retention)</a></li>
          <li><a href="../terms.html">Terms & Conditions</a></li>
          <li><a href="../disclaimer.html">Disclaimer</a></li>
          <li><a href="../contact-us.html">Contact Us & Support</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container" style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
        <span>© 2026 RozgarTools. All rights reserved.</span>
        <span>🔒 100% Client-Side Privacy • Zero Server Uploads</span>
      </div>
    </div>
  </footer>
  <script src="../assets/js/theme.js"></script>`;
}

function createAuthorBox(authorName, authorRole, dateModified = '2026-11-21', readTime = '10 min read') {
  return `      <!-- Editorial Fact-Check & Author Info -->
      <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.25rem 1.5rem; margin: 2rem 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; font-weight: 700;">
            ✍️
          </div>
          <div>
            <div style="font-weight: 700; color: var(--text-main); font-size: 0.95rem;">Written & Fact-Checked by ${authorName}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">${authorRole} • RozgarTools Research Desk</div>
          </div>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-dim); text-align: right;">
          <div><strong>Last Verified:</strong> ${dateModified}</div>
          <div><strong>Estimated Reading Time:</strong> ${readTime}</div>
        </div>
      </div>`;
}

module.exports = { createHeader, createFooter, createAuthorBox };
