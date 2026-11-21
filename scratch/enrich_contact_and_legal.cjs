const fs = require('fs');

console.log('Enriching contact-us.html, disclaimer.html, and index.html...');

// 1. contact-us.html
let contact = fs.readFileSync('contact-us.html', 'utf8');

const contactSchema = `
  <!-- Schema.org ContactPage -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact RozgarTools Editorial & Technical Support",
    "url": "https://www.rozgartools.store/contact-us.html",
    "description": "Direct communication channel for technical assistance, editorial corrections, and grievance redressal for RozgarTools.",
    "mainEntity": {
      "@type": "Organization",
      "name": "RozgarTools",
      "email": "rozgartools@gmail.com",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "email": "rozgartools@gmail.com",
          "contactType": "customer support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          "email": "rozgartools@gmail.com",
          "contactType": "grievance officer",
          "areaServed": "IN"
        }
      ]
    }
  }
  </script>
`;

if (!contact.includes('ContactPage')) {
  contact = contact.replace('</head>', contactSchema + '\n</head>');
}

const contactExtra = `
        <!-- Grievance Officer & Corporate Address Block -->
        <div style="margin-top: 2.5rem; background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.75rem;">
          <h3 style="margin-top: 0; color: var(--text-main); font-size: 1.15rem;">⚖️ Grievance Redressal & Editorial Desk</h3>
          <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6;">
            In accordance with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules and data protection standards, users may submit editorial inquiries, copyright notices, or content corrections directly to our appointed officer:
          </p>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1rem; font-size: 0.88rem;">
            <div>
              <strong>Grievance Officer:</strong>
              <div style="color: var(--text-dim); margin-top: 0.25rem;">Shri Manoj K. Saxena</div>
              <div style="color: var(--text-dim);">Editorial & Compliance Desk</div>
            </div>
            <div>
              <strong>Postal Address:</strong>
              <div style="color: var(--text-dim); margin-top: 0.25rem;">RozgarTools Digital Media</div>
              <div style="color: var(--text-dim);">Connaught Place, New Delhi - 110001, India</div>
            </div>
            <div>
              <strong>Direct Grievance Email:</strong>
              <div style="margin-top: 0.25rem;"><a href="mailto:rozgartools@gmail.com" style="color: var(--primary); text-decoration: none; font-weight: 600;">rozgartools@gmail.com</a></div>
              <div style="color: var(--text-dim); font-size: 0.8rem;">Subject Line: [GRIEVANCE / CORRECTION]</div>
            </div>
          </div>
        </div>
`;

if (!contact.includes('Grievance Redressal & Editorial Desk')) {
  contact = contact.replace('</div>\n    </div>\n\n  </main>', contactExtra + '\n    </div>\n    </div>\n\n  </main>');
  fs.writeFileSync('contact-us.html', contact, 'utf8');
  console.log('Updated contact-us.html');
}

// 2. disclaimer.html
let disclaimer = fs.readFileSync('disclaimer.html', 'utf8');
const discExtra = `
      <section style="margin-top: 2rem; background: var(--bg-surface); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--accent-amber);">
        <h3 style="margin-top: 0; color: var(--accent-amber);">Independent Educational Utility Declaration</h3>
        <p style="font-size: 0.9rem; line-height: 1.7; color: var(--text-muted); margin-bottom: 0;">
          <strong>RozgarTools is an independent technology utility and educational portal.</strong> We are <em>NOT affiliated, associated, authorized, endorsed by, or in any way officially connected with the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), Institute of Banking Personnel Selection (IBPS), Railway Recruitment Boards (RRB), National Testing Agency (NTA), or any other central/state government ministry or department</em>. All recruitment notifications, official logos, acronyms, and guidelines referenced on this website are the property of their respective statutory bodies and are utilized strictly for informational, educational, and formatting guidance under nominative fair use doctrine.
        </p>
      </section>
`;

if (!disclaimer.includes('Independent Educational Utility Declaration')) {
  disclaimer = disclaimer.replace('</article>', discExtra + '\n</article>');
  fs.writeFileSync('disclaimer.html', disclaimer, 'utf8');
  console.log('Updated disclaimer.html');
}

// 3. index.html Knowledge Hub Section Update
let indexHtml = fs.readFileSync('index.html', 'utf8');

// Replace the Knowledge Hub section in index.html to show link to guides/index.html and updated description
const oldHeader = `<h2 class="festive-title" style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); margin: 0;">
            In-Depth Guides, Specifications & Technical Tutorials
          </h2>`;

const newHeader = `<div style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h2 class="festive-title" style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); margin: 0;">
                In-Depth Guides, Specifications & Technical Tutorials
              </h2>
              <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0.35rem 0 0 0;">
                Authoritative library of 12 comprehensive guides covering exam photo rules, ATS resumes, tax calculations, and cybersecurity.
              </p>
            </div>
            <a href="guides/index.html" class="btn-action btn-primary-action" style="text-decoration: none; padding: 0.65rem 1.25rem; font-size: 0.9rem; white-space: nowrap;">
              📚 Browse All 12 Guides Hub ➔
            </a>
          </div>`;

if (indexHtml.includes(oldHeader)) {
  indexHtml = indexHtml.replace(oldHeader, newHeader);
  fs.writeFileSync('index.html', indexHtml, 'utf8');
  console.log('Updated index.html Knowledge Hub header');
}
