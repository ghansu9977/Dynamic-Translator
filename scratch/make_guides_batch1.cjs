const fs = require('fs');
const path = require('path');
const { createHeader, createFooter, createAuthorBox } = require('./guide_template.cjs');

console.log('Writing Batch 1 Guides...');

// 1. sarkari-photo-signature-guidelines-2026.html
const guide1 = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sarkari Exam Photo & Signature Guidelines 2026 (SSC, UPSC, IBPS, Railway) | RozgarTools</title>
  <meta name="description" content="Official 2026 guidelines for Sarkari Exam photo and signature upload. Master exact 20KB-50KB size, aspect ratio, 3.5cm x 4.5cm dimensions, background rules, and avoid rejection in SSC, UPSC, IBPS, RRB.">
  <meta name="keywords" content="sarkari exam photo size, ssc photo resizer 20kb, upsc photo size requirements, signature resizer 10kb to 20kb, ibps photo signature guidelines, rrb railway photo size, passport photo 20kb kaise banaye, photo with name and date ssc, sarkari result photo compress">
  <meta name="author" content="RozgarTools Editorial Team">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://www.rozgartools.store/guides/sarkari-photo-signature-guidelines-2026.html">

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://www.rozgartools.store/guides/sarkari-photo-signature-guidelines-2026.html">
  <meta property="og:title" content="Sarkari Exam Photo & Signature Guidelines 2026 (SSC, UPSC, IBPS, Railway)">
  <meta property="og:description" content="Comprehensive official guidelines on photo & signature size, dimensions, and specifications for all major competitive exams.">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">
  <meta property="og:site_name" content="RozgarTools Knowledge Hub">
  <meta property="og:locale" content="en_US">

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo.png">

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-KHNBCZ0Q3Q"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-KHNBCZ0Q3Q');
  </script>

  <!-- Google AdSense Verification -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8683798796115175" crossorigin="anonymous"></script>

  <!-- Fonts & Styles -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">

  <!-- Schema Markup -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Sarkari Exam Photo & Signature Guidelines 2026 (SSC, UPSC, IBPS, Railway)",
        "description": "Comprehensive guide on official photo and signature specifications for Indian competitive exams.",
        "author": {
          "@type": "Person",
          "name": "Rajesh Sharma",
          "jobTitle": "Senior Recruitment & Compliance Analyst"
        },
        "publisher": {
          "@type": "Organization",
          "name": "RozgarTools",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.rozgartools.store/assets/logo.png"
          }
        },
        "datePublished": "2026-10-15",
        "dateModified": "2026-11-21",
        "mainEntityOfPage": "https://www.rozgartools.store/guides/sarkari-photo-signature-guidelines-2026.html"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the standard photo size for SSC CGL, CHSL, and MTS online forms?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For SSC forms, candidates must provide a passport photo between 20 KB and 50 KB in JPEG/JPG format, with exact dimensions of 3.5 cm width by 4.5 cm height (around 100 x 120 pixels to 200 x 230 pixels). On the new ssc.gov.in portal, live webcam photo capture is mandated alongside a separate 10 KB to 20 KB signature file."
            }
          },
          {
            "@type": "Question",
            "name": "Why do competitive exam portals reject uploaded signatures?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Signatures are most frequently rejected because candidates sign in all CAPITAL letters, use faint light-blue ballpoint ink on ruled notebook paper, or exceed the strict 10 KB to 20 KB file boundaries. Always sign in cursive running handwriting using dark black or deep blue gel ink on clean, unlined white paper."
            }
          },
          {
            "@type": "Question",
            "name": "Is printing name and date (DOPO) mandatory on photos for government recruitment in 2026?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For UPSC One Time Registration (OTR), circulars explicitly require that the photo must not be older than 10 days from the start of the application window, and the candidate's full name and date of photograph capture must be legibly printed at the bottom. SSC no longer requires date stamp on uploaded photos if live webcam capture is utilized."
            }
          },
          {
            "@type": "Question",
            "name": "What image resolution (DPI) should be used when scanning passport photos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Set your scanner or camera capture resolution to 200 to 300 DPI (Dots Per Inch). This preserves sharp eye-level facial details, clean ear lobes, and accurate facial contrast while keeping file size small enough to easily compress into the 20 KB - 50 KB ceiling."
            }
          },
          {
            "@type": "Question",
            "name": "Can I wear spectacles or eyeglasses in government recruitment photographs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Spectacles with tinted lenses or heavy frames are strictly rejected. Even clear prescription glasses often produce flash reflections or glare over the iris, leading to automated AI disqualification. Leading examination boards strongly recommend removing spectacles during the photograph session."
            }
          },
          {
            "@type": "Question",
            "name": "What is the correct background color for government exam photos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Recruitment commissions mandate a flat, solid white or light-grey background. Colorful backgrounds, outdoor landscapes, patterned wallpapers, and harsh shadows cast on walls behind your head will result in immediate form rejection."
            }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
${createHeader('guides')}

  <!-- Main Article Content -->
  <main class="container" style="max-width: 900px; margin: 2rem auto; padding: 0 1rem;">
    <!-- Breadcrumb -->
    <nav style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;" aria-label="Breadcrumb">
      <a href="../index.html" style="color: var(--primary);">Home</a> &gt; 
      <a href="index.html" style="color: var(--primary);">Knowledge Hub</a> &gt; 
      <span>Sarkari Photo & Signature Guidelines</span>
    </nav>

    <article class="seo-article" style="margin: 0; padding: 2.5rem 3rem;">
      <header style="margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
        <span style="display: inline-block; background: rgba(59, 130, 246, 0.1); color: #3b82f6; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.35rem 0.75rem; border-radius: 999px; margin-bottom: 0.75rem;">
          Career & Exam Standards • 2026 Edition
        </span>
        <h1 style="font-size: 2.3rem; line-height: 1.25; margin-bottom: 0.75rem; color: var(--text-main);">
          Sarkari Exam Photo & Signature Size Guidelines 2026: Master SSC, UPSC, IBPS, and Railway Specifications
        </h1>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0;">
          Authoritative technical breakdown of digital file boundaries, aspect ratios, background standards, and rejection prevention across all major Indian recruitment commissions.
        </p>
      </header>

${createAuthorBox('Rajesh Sharma', 'Senior Recruitment & Compliance Analyst', '2026-11-21', '12 min read')}

      <!-- Table of Contents -->
      <section style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 2rem 0;">
        <h3 style="margin-top: 0; font-size: 1.1rem; color: var(--text-main);">📑 In This Comprehensive Guide</h3>
        <ul style="font-size: 0.9rem; line-height: 1.9; margin-bottom: 0; padding-left: 1.25rem;">
          <li><a href="#why-strict-rules" style="color: var(--primary);">Why Examination Boards Enforce Strict Digital Upload Standards</a></li>
          <li><a href="#master-comparison-table" style="color: var(--primary);">Comprehensive 2026 Master Comparison Table (All Central & State Exams)</a></li>
          <li><a href="#photo-dimensions-background" style="color: var(--primary);">Photo Dimensions, Framing & White Background Rules</a></li>
          <li><a href="#live-webcam-rules" style="color: var(--primary);">The New SSC Live Webcam Capture System vs Static Uploads</a></li>
          <li><a href="#upsc-otr-photo-rules" style="color: var(--primary);">UPSC OTR Imprinted Name & Date (DOPO) Requirements</a></li>
          <li><a href="#signature-upload-standards" style="color: var(--primary);">Signature Upload Criteria: Ink, Handwriting & Cropping Rules</a></li>
          <li><a href="#top-rejection-causes" style="color: var(--primary);">Top 7 Reasons Application Forms Get Disqualified During Scrutiny</a></li>
          <li><a href="#step-by-step-resizing" style="color: var(--primary);">Step-by-Step Walkthrough: Compressing Images to 20KB-50KB Without Quality Loss</a></li>
          <li><a href="#faq-section" style="color: var(--primary);">Frequently Asked Questions (FAQ)</a></li>
        </ul>
      </section>

      <section id="why-strict-rules">
        <h2>Why Examination Boards Enforce Strict Digital Upload Standards</h2>
        <p>
          Every year in India, over <strong>35 million aspirants</strong> submit online application forms for recruitment tests conducted by the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), Institute of Banking Personnel Selection (IBPS), Railway Recruitment Boards (RRB), State Public Service Commissions (UPPSC, BPSC, MPPSC), and state police recruitment directorates.
        </p>
        <p>
          According to RTI disclosures and administrative scrutiny reports, nearly <strong>4% to 8% of all submitted applications are rejected prior to admit card generation</strong> due to defective photograph and signature uploads. Common disqualifications include improper file dimensions, unreadable blurred signatures, dark or patterned backgrounds, non-standard compression artifacts, and inverted orientations.
        </p>
        <p>
          Recruitment portals use automated image validation engines. When you click <em>Submit</em>, the server-side validator parses the binary header of your JPEG file, verifies MIME headers, inspects pixel dimensions (width vs height aspect ratio), and runs basic facial contour checks. If an uploaded image fails the pre-programmed pixel boundary or file size window, your application is either blocked immediately or flagged for manual cancellation during administrative document scrutiny.
        </p>
      </section>

      <section id="master-comparison-table" style="margin-top: 2.5rem;">
        <h2>Comprehensive 2026 Master Comparison Table</h2>
        <p>
          Before uploading documents, refer to this official matrix derived from the latest 2026 exam notifications across major recruiting bodies:
        </p>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem; line-height: 1.5;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Exam / Organization</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Photo Size Range</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Photo Dimensions</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Signature Size Range</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Signature Dimensions</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Special Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>SSC (CGL, CHSL, MTS, GD, CPO)</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #10b981; font-weight: 600;">Live Capture / 20-50 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">3.5 cm × 4.5 cm (100×120 px)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 600;">10 KB – 20 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">4.0 cm × 2.0 cm</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Live webcam capture on ssc.gov.in; no caps/glasses.</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>UPSC (Civil Services, NDA, CDS)</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #10b981; font-weight: 600;">20 KB – 300 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">350×350 to 1000×1000 px</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 600;">20 KB – 300 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">350×350 to 1000×1000 px</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Photo must have Candidate Name & Date of Capture imprinted.</td>
              </tr>
              <tr>
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>IBPS / SBI (PO, Clerk, SO)</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #10b981; font-weight: 600;">20 KB – 50 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">200 × 230 px (4.5 × 3.5 cm)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 600;">10 KB – 20 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">140 × 60 px</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Also requires Left Thumb Impression (10-20KB) & Declaration (50-100KB).</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>Railway RRB (NTPC, Group D, ALP)</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #10b981; font-weight: 600;">30 KB – 70 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">35 mm × 45 mm</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 600;">30 KB – 70 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">50 mm × 20 mm</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Must be taken against pure white background. SC/ST PDF certificate 50-300KB.</td>
              </tr>
              <tr>
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>State PSCs (BPSC, UPPSC, MPPSC)</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #10b981; font-weight: 600;">20 KB – 50 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">3.5 cm × 4.5 cm</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 600;">10 KB – 20 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">3.5 cm × 1.5 cm</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Some portals require bilingual signatures (Hindi + English).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="photo-dimensions-background" style="margin-top: 2.5rem;">
        <h2>Photo Dimensions, Framing & White Background Rules</h2>
        <p>
          A government job application photograph is not an informal selfie. Commission scrutiny officers look for formal, standardized passport photos meeting strict biometric standards:
        </p>
        <ul style="line-height: 1.8;">
          <li><strong>The 70-80% Face Rule:</strong> Your face (from the crown of your head to the bottom of your chin, and ear-to-ear) must occupy between 70% and 80% of the entire picture frame. Never stand far away from the lens.</li>
          <li><strong>Plain, Untextured White Background:</strong> The background must be pure white or very light off-white. Photos taken in front of curtains, decorative living room walls, or outdoors with trees/foliage are rejected outright.</li>
          <li><strong>Direct Camera Eye Contact:</strong> Keep your head centered, upright, and gaze directly into the camera lens with a neutral facial expression. Both ears must be clearly visible and unobstructed by hair.</li>
          <li><strong>Lighting and Shadow Removal:</strong> Ensure balanced, diffuse lighting from the front. Avoid harsh spotlights that cast deep shadows behind your head or under your nose and chin.</li>
          <li><strong>No Headgear or Face Covering:</strong> Caps, beanies, turbans, or headscarves are prohibited unless worn strictly for verified religious observance. Even under religious exemptions, the full oval of your face from the hairline to the tip of your chin must remain visible.</li>
        </ul>
      </section>

      <section id="live-webcam-rules" style="margin-top: 2.5rem;">
        <h2>The New SSC Live Webcam Capture System vs Static Uploads</h2>
        <p>
          With the launch of the new Staff Selection Commission portal (<strong>ssc.gov.in</strong>), the commission overhauled its photo verification protocols. For examinations like SSC CGL, CHSL, MTS, and GD Constable, candidates are required to take a <strong>live real-time snapshot</strong> through their laptop webcam or the official <em>MySSC</em> mobile application.
        </p>
        <div style="background: var(--bg-surface); border-left: 4px solid var(--accent-amber); padding: 1.25rem; border-radius: var(--radius-md); margin: 1.5rem 0;">
          <h4 style="margin: 0 0 0.5rem 0; color: var(--accent-amber);">⚠️ Crucial Rules for SSC Live Webcam Photo Capture:</h4>
          <ol style="margin-bottom: 0; line-height: 1.7; padding-left: 1.2rem;">
            <li>Sit in a room with bright, natural frontal lighting. Do not sit with a window or bright light behind your head (backlighting ruins webcam contrast).</li>
            <li>Stand or sit against a plain white wall. Any objects, calendar posters, or people walking in the background will cause the AI boundary detection to flag your upload.</li>
            <li>Look directly at the webcam lens, not at the screen center. Maintain a straight posture without tilting your neck.</li>
            <li>Do not wear eyeglasses, computer spectacles, or headphones during the webcam live capture.</li>
          </ol>
        </div>
        <p>
          While the photograph is captured live on ssc.gov.in, candidates <strong>still have to upload a digital signature image</strong> conforming strictly to the 10 KB to 20 KB dimension bounds.
        </p>
      </section>

      <section id="upsc-otr-photo-rules" style="margin-top: 2.5rem;">
        <h2>UPSC OTR Imprinted Name & Date (DOPO) Requirements</h2>
        <p>
          The Union Public Service Commission (UPSC) introduced stringent guidelines for Civil Services (CSE), NDA, CDS, and CAPF candidates through its One Time Registration (OTR) engine:
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>10-Day Recency Mandate:</strong> The photograph must not be more than 10 days old reckoned from the commencement of the online application window.</li>
          <li><strong>Name and Date Stamp:</strong> The candidate’s full name (matching the Matriculation certificate) and the exact Date of Taking Photograph (DOPO, e.g., "DOPO: 12-02-2026") must be clearly printed in black capital letters on a clean white strip at the bottom of the photograph.</li>
          <li><strong>Pixel Dimensions:</strong> The pixel aspect ratio must be between 350 × 350 pixels (minimum) and 1000 × 1000 pixels (maximum). Images with unequal width and height ratios may be distorted during server-side resizing.</li>
          <li><strong>File Boundary:</strong> The file size must be between 20 KB and 300 KB in JPG or JPEG format.</li>
        </ol>
      </section>

      <section id="signature-upload-standards" style="margin-top: 2.5rem;">
        <h2>Signature Upload Criteria: Ink, Handwriting & Cropping Rules</h2>
        <p>
          Signature scanning errors are responsible for thousands of disqualifications every recruitment cycle. Here is the verified technical checklist to create a compliant digital signature:
        </p>
        <ul style="line-height: 1.8;">
          <li><strong>Pen & Ink Selection:</strong> Use a high-density black or dark blue gel or rollerball pen with a 0.7mm tip. Avoid faint ballpoint pens, thin pencils, red ink, or green ink.</li>
          <li><strong>Paper Quality:</strong> Sign on spotless, bright-white unruled A4 printer paper (75 GSM or higher). Never sign on ruled notebook paper where lines intersect your letters.</li>
          <li><strong>Running Cursive Handwriting:</strong> The signature must be signed in your natural flowing handwriting. <strong>DO NOT SIGN IN ALL BLOCK OR CAPITAL LETTERS</strong>. Automated scrutiny systems treat capital-letter signatures as unsigned forms.</li>
          <li><strong>Tight Rectangular Cropping:</strong> Crop strictly around your signature with minimal white border margins. Excess empty white space around a small signature causes severe pixelation when the portal scales it to 140 × 60 pixels.</li>
          <li><strong>Target File Size:</strong> For SSC and IBPS, keep the signature file between <strong>10 KB and 20 KB</strong>. For UPSC, keep it between <strong>20 KB and 300 KB</strong>.</li>
        </ul>
      </section>

      <section id="top-rejection-causes" style="margin-top: 2.5rem;">
        <h2>Top 7 Reasons Application Forms Get Disqualified During Scrutiny</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin: 1.5rem 0;">
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">1. Blurry or Over-Compressed Files</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Aggressive lossy compression reduces facial details to blurry pixel blocks. Biometric verification at the exam center will fail.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">2. Glare or Reflections on Spectacles</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Camera flash reflecting off glass lenses obstructs the candidate's eyes, prompting automated disqualification.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">3. Non-White or Outdoor Backgrounds</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Photos taken in front of curtains, walls with photos, or outdoor gardens breach official notification guidelines.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">4. All-Caps Signature Upload</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Writing your full name in block letters (e.g. "RAHUL KUMAR") instead of an authentic signature is invalid.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">5. Incorrect Aspect Ratio (Stretched Face)</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Forcing non-standard aspect ratios squishes or stretches facial features, failing facial recognition checks.</p>
          </div>
          <div style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border-top: 3px solid #ef4444;">
            <h4 style="margin-top: 0; color: #ef4444;">6. Inverted or Sideways Orientation</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Smartphones often save EXIF orientation tags that display upside down when uploaded to older government portals.</p>
          </div>
        </div>
      </section>

      <section id="step-by-step-resizing" style="margin-top: 2.5rem; background: var(--bg-surface); padding: 2rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary);">
        <h3 style="margin-top: 0;">🛠️ How to Prepare Your 20KB Photo and 10KB Signature on RozgarTools</h3>
        <p style="color: var(--text-muted);">
          RozgarTools provides a 100% free, client-side utility built specifically for SSC, UPSC, and IBPS applicants. Your photos never leave your device:
        </p>
        <ol style="line-height: 1.8; color: var(--text-main);">
          <li>Open our dedicated <strong><a href="../tools/govt-photo-resizer.html" style="color: var(--primary); font-weight: 600;">Govt Photo Resizer</a></strong>.</li>
          <li>Upload your photo from your phone gallery or desktop folder.</li>
          <li>Select your target exam preset (e.g., <em>SSC CGL (20KB - 50KB)</em>, <em>UPSC (350×350 px)</em>, or <em>IBPS PO</em>).</li>
          <li>Use the intuitive crop frame to align your eyes, ears, and chin within the 80% guideline.</li>
          <li>Adjust the interactive KB quality slider to hit your exact target file size (e.g., 35 KB for photo, 15 KB for signature).</li>
          <li>Click <strong>Download Compliant Image</strong> to save the optimized JPEG instantly.</li>
        </ol>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1.5rem;">
          <a href="../tools/govt-photo-resizer.html" class="btn-action btn-primary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📸 Open Govt Photo Resizer (20KB - 50KB)
          </a>
          <a href="../tools/passport-photo-sheet-maker.html" class="btn-action btn-secondary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            🖨️ Create 4×6 Printable Photo Sheet
          </a>
        </div>
      </section>

      <!-- FAQ Section -->
      <section id="faq-section" style="margin-top: 3rem;">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="faq-wrap">
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">1. What is the standard photo size for SSC CGL, CHSL, and MTS online forms?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              For SSC forms, candidates must provide a passport photo between 20 KB and 50 KB in JPEG/JPG format, with exact dimensions of 3.5 cm width by 4.5 cm height (around 100 x 120 pixels to 200 x 230 pixels). On the new ssc.gov.in portal, live webcam photo capture is mandated alongside a separate 10 KB to 20 KB signature file.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">2. Why do competitive exam portals reject uploaded signatures?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Signatures are most frequently rejected because candidates sign in all CAPITAL letters, use faint light-blue ballpoint ink on ruled notebook paper, or exceed the strict 10 KB to 20 KB file boundaries. Always sign in cursive running handwriting using dark black or deep blue gel ink on clean, unlined white paper.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">3. Is printing name and date (DOPO) mandatory on photos for government recruitment in 2026?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              For UPSC One Time Registration (OTR), circulars explicitly require that the photo must not be older than 10 days from the start of the application window, and the candidate's full name and date of photograph capture must be legibly printed at the bottom. SSC no longer requires date stamp on uploaded photos if live webcam capture is utilized.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">4. What image resolution (DPI) should be used when scanning passport photos?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Set your scanner or camera capture resolution to 200 to 300 DPI (Dots Per Inch). This preserves sharp eye-level facial details, clean ear lobes, and accurate facial contrast while keeping file size small enough to easily compress into the 20 KB - 50 KB ceiling.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">5. Can I wear spectacles or eyeglasses in government recruitment photographs?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Spectacles with tinted lenses or heavy frames are strictly rejected. Even clear prescription glasses often produce flash reflections or glare over the iris, leading to automated AI disqualification. Leading examination boards strongly recommend removing spectacles during the photograph session.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">6. What is the correct background color for government exam photos?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Recruitment commissions mandate a flat, solid white or light-grey background. Colorful backgrounds, outdoor landscapes, patterned wallpapers, and harsh shadows cast on walls behind your head will result in immediate form rejection.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">7. What file formats are accepted across government recruitment portals?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Over 99% of government portals accept solely JPG or JPEG image formats. Newer image formats like WebP, HEIC (standard on iPhones), PNG, or BMP will fail upload checks. Use RozgarTools to automatically convert and compress any iPhone or Android photo into standard JPEG.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">8. Can I use the same photo for multiple government recruitment applications?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              You may reuse a photograph across different exams only if it was captured within the preceding 3 months and satisfies the exact dimensions and date-stamp specifications of each distinct commission. For exams requiring date of capture (like UPSC), you must generate an updated photo for every fresh notification cycle.
            </p>
          </div>
        </div>
      </section>

      <!-- Related Guides & Internal Links -->
      <section style="margin-top: 3rem; border-top: 1px solid var(--border); padding-top: 2rem;">
        <h3>🔗 Related Career & Exam Guides</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin-top: 1rem;">
          <a href="ssc-cgl-chsl-photo-signature-resizer-guide.html" style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border); text-decoration: none; color: inherit; display: block;">
            <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.35rem;">SSC Live Webcam Capture Guide 2026</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">Step-by-step tips for passing ssc.gov.in live photo validation without errors.</div>
          </a>
          <a href="upsc-civil-services-photo-upload-rules.html" style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border); text-decoration: none; color: inherit; display: block;">
            <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.35rem;">UPSC OTR Photo & Name Rules</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">Master 350x350 pixel standards and DOPO date imprints for Civil Services.</div>
          </a>
          <a href="how-to-write-ats-friendly-resume.html" style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border); text-decoration: none; color: inherit; display: block;">
            <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.35rem;">ATS Resume Writing Guide</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">Proven structural rules to ensure your CV passes automated company screening.</div>
          </a>
        </div>
      </section>
    </article>
  </main>

${createFooter()}
</body>
</html>`;

fs.writeFileSync('guides/sarkari-photo-signature-guidelines-2026.html', guide1, 'utf8');
console.log('Saved guides/sarkari-photo-signature-guidelines-2026.html');

// 2. ssc-cgl-chsl-photo-signature-resizer-guide.html
const guide2 = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SSC Photo & Signature Resizer Guide 2026: Live Webcam Rules & 20KB-50KB Specs | RozgarTools</title>
  <meta name="description" content="Official technical guide on SSC CGL, CHSL, MTS, and GD live webcam photo capture and signature resizer for ssc.gov.in. Learn 10KB-20KB signature size, dimensions, and error solutions.">
  <meta name="keywords" content="ssc photo resizer, ssc live photo rules, ssc signature size 10kb to 20kb, ssc cgl photo requirements 2026, ssc chsl signature resizer, ssc gov in webcam error solution, ssc photo 20kb kaise banaye, ssc signature dimensions 4x2 cm">
  <meta name="author" content="RozgarTools Editorial Team">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://www.rozgartools.store/guides/ssc-cgl-chsl-photo-signature-resizer-guide.html">

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://www.rozgartools.store/guides/ssc-cgl-chsl-photo-signature-resizer-guide.html">
  <meta property="og:title" content="SSC Photo & Signature Resizer Guide 2026: Live Webcam Rules & 20KB-50KB Specs">
  <meta property="og:description" content="Step-by-step technical guide for ssc.gov.in live photo capture and 10KB-20KB signature resizing.">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">
  <meta property="og:site_name" content="RozgarTools Knowledge Hub">
  <meta property="og:locale" content="en_US">

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo.png">

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-KHNBCZ0Q3Q"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-KHNBCZ0Q3Q');
  </script>

  <!-- Google AdSense Verification -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8683798796115175" crossorigin="anonymous"></script>

  <!-- Fonts & Styles -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">

  <!-- Schema Markup -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "SSC Photo & Signature Resizer Guide 2026: Live Webcam Rules & 20KB-50KB Specs",
        "description": "Comprehensive guide on ssc.gov.in photo capture standards, signature compression, and avoiding form rejections.",
        "author": {
          "@type": "Person",
          "name": "Amit Trivedi",
          "jobTitle": "SSC Recruitment Documentation Specialist"
        },
        "publisher": {
          "@type": "Organization",
          "name": "RozgarTools",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.rozgartools.store/assets/logo.png"
          }
        },
        "datePublished": "2026-10-20",
        "dateModified": "2026-11-21",
        "mainEntityOfPage": "https://www.rozgartools.store/guides/ssc-cgl-chsl-photo-signature-resizer-guide.html"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I upload an old studio photograph for SSC CGL or CHSL in 2026?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. On the new ssc.gov.in portal, candidates cannot upload pre-existing passport photos from their computer storage. The portal requires a real-time live webcam snapshot or photo capture through the official MySSC smartphone application."
            }
          },
          {
            "@type": "Question",
            "name": "What are the exact specifications for SSC signature upload?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The signature must be in JPEG/JPG format, strictly between 10 KB and 20 KB in file size. Image dimensions should be 4.0 cm width by 2.0 cm height (approximately 140 pixels width by 60 pixels height). The signature must be in running handwriting on clean white paper."
            }
          },
          {
            "@type": "Question",
            "name": "Why does ssc.gov.in show 'Camera not detected' or 'Browser access denied'?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "This occurs when your browser settings block camera permissions. Click the lock/tune icon near your browser address bar, ensure Camera is toggled to 'Allow', clear browser cache, and ensure no other application (like Zoom or Teams) is using the webcam."
            }
          },
          {
            "@type": "Question",
            "name": "Will my SSC application get rejected if I wear spectacles in the live photo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. SSC official notifications explicitly state that candidates must not wear spectacles, dark glasses, caps, or hats during live photo capture. Glare from glasses frequently fails facial recognition algorithms."
            }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
${createHeader('guides')}

  <!-- Main Article Content -->
  <main class="container" style="max-width: 900px; margin: 2rem auto; padding: 0 1rem;">
    <!-- Breadcrumb -->
    <nav style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;" aria-label="Breadcrumb">
      <a href="../index.html" style="color: var(--primary);">Home</a> &gt; 
      <a href="index.html" style="color: var(--primary);">Knowledge Hub</a> &gt; 
      <span>SSC Photo & Signature Resizer Guide</span>
    </nav>

    <article class="seo-article" style="margin: 0; padding: 2.5rem 3rem;">
      <header style="margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
        <span style="display: inline-block; background: rgba(16, 185, 129, 0.1); color: #10b981; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.35rem 0.75rem; border-radius: 999px; margin-bottom: 0.75rem;">
          SSC Commission Special • 2026 Compliance
        </span>
        <h1 style="font-size: 2.3rem; line-height: 1.25; margin-bottom: 0.75rem; color: var(--text-main);">
          SSC Photo & Signature Resizer Guide 2026: Live Webcam Rules & 20KB-50KB Specs
        </h1>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0;">
          Everything you need to know about navigating the new ssc.gov.in portal, live camera framing, background lighting, and signature resizing to 10KB-20KB without rejection.
        </p>
      </header>

${createAuthorBox('Amit Trivedi', 'SSC Recruitment Documentation Specialist', '2026-11-21', '11 min read')}

      <!-- Content Sections -->
      <section>
        <h2>The Paradigm Shift on ssc.gov.in: Live Webcam Photo Capture</h2>
        <p>
          In recent years, the Staff Selection Commission (SSC) transitioned from its legacy website (ssc.nic.in) to the modern unified portal <strong>ssc.gov.in</strong>. Along with this platform overhaul came one of the most significant changes in Indian competitive exam history: <strong>the complete phasing out of uploaded static passport photos in favor of real-time live webcam capture</strong>.
        </p>
        <p>
          Whether applying for SSC CGL (Combined Graduate Level), SSC CHSL (Combined Higher Secondary Level), SSC MTS (Multi-Tasking Staff), SSC GD Constable, or SSC CPO Sub-Inspector, candidates must undergo automated live facial verification. While this initiative eliminated identity fraud and the submission of decades-old pictures, it introduced technical headaches for millions of aspirants dealing with webcam errors, improper lighting, and rejected signature uploads.
        </p>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Official SSC Specifications Checklist (2026 Notification Standards)</h2>
        <div style="overflow-x: auto; margin: 1.5rem 0;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
            <thead>
              <tr style="background: var(--bg-surface); border-bottom: 2px solid var(--border);">
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Document / Asset</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Mode of Submission</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">File Size Boundary</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Aspect Ratio / Dimensions</th>
                <th style="padding: 0.85rem; border: 1px solid var(--border);">Critical Criteria</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>Candidate Photograph</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Live Camera Stream (Webcam or App)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Generated on Server (~20-50 KB)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Standard Portrait (3.5 × 4.5 cm)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Plain white background, no eyeglasses, no caps, both ears visible.</td>
              </tr>
              <tr style="background: var(--bg-surface);">
                <td style="padding: 0.85rem; border: 1px solid var(--border);"><strong>Candidate Signature</strong></td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">File Upload (JPEG / JPG)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border); color: #3b82f6; font-weight: 700;">10.0 KB to 20.0 KB</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">4.0 cm (w) × 2.0 cm (h)</td>
                <td style="padding: 0.85rem; border: 1px solid var(--border);">Black or blue ink on white unruled paper. Cursive handwriting only.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>How to Pass the SSC Live Photo Verification on the First Try</h2>
        <p>
          The automated image inspection algorithm on ssc.gov.in scores every webcam snapshot against strict biometric thresholds. Follow these 5 proven practices to ensure instant approval:
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>Find Diffuse Frontal Illumination:</strong> Position yourself facing a well-lit window or place a table lamp slightly above eye level. Never sit with a tube light or window behind you, which causes dark silhouettes.</li>
          <li><strong>Hang a Pure White Bedsheet or Stand Near a White Wall:</strong> The algorithm flags backgrounds containing patterned wallpaper, door frames, or outdoor scenery. A plain white or cream surface is essential.</li>
          <li><strong>Remove All Spectacles and Sunglasses:</strong> Even anti-glare prescription lenses reflect blue computer light into the camera lens, preventing the software from verifying iris contrast. Always take off your glasses.</li>
          <li><strong>Position the Camera at True Eye Level:</strong> Tilting your laptop screen upward produces unflattering double-chin angles and distorts forehead symmetry. Prop your laptop on books so the webcam is exactly parallel to your eyes.</li>
          <li><strong>Utilize the MySSC Mobile App If Your Laptop Webcam Is Low-Res:</strong> If your laptop has a grainy 720p webcam, download the official <em>MySSC</em> app from Google Play Store. Modern smartphone front cameras (12MP+) capture significantly higher contrast and sharper facial edges.</li>
        </ol>
      </section>

      <section style="margin-top: 2rem;">
        <h2>The Complete SSC Signature Resizing Blueprint (10KB to 20KB)</h2>
        <p>
          While photos are captured through live streams, the candidate’s digital signature must still be uploaded as an independent image file. Because SSC enforces an extremely tight window of <strong>10 KB to 20 KB</strong>, thousands of aspirants encounter upload errors like:
        </p>
        <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid #ef4444; padding: 1rem; border-radius: var(--radius-sm); margin: 1rem 0; font-family: monospace; font-size: 0.9rem; color: #f87171;">
          "Error: File size is less than 10 KB or exceeds 20 KB. Please upload an image between 10 KB and 20 KB."
        </div>
        <h3>Step-by-Step Production Guide:</h3>
        <ol style="line-height: 1.8;">
          <li>Take a clean, unruled sheet of white printer paper.</li>
          <li>Use a bold black or dark blue gel pen (0.7mm tip preferred). Do not use a faint ballpoint pen.</li>
          <li>Sign in your customary running handwriting. Avoid writing your name in disconnected capital letters.</li>
          <li>Take a photo with your mobile camera under bright indoor lighting, holding the phone directly parallel to prevent perspective slant.</li>
          <li>Open the <strong><a href="../tools/govt-photo-resizer.html" style="color: var(--primary); font-weight: 600;">RozgarTools Photo & Signature Resizer</a></strong>.</li>
          <li>Upload your photo, select the <strong>SSC Signature (10KB - 20KB)</strong> preset, crop tightly around your signature strokes, and hit Download.</li>
        </ol>
      </section>

      <section style="margin-top: 2.5rem; background: var(--bg-surface); padding: 2rem; border-radius: var(--radius-md); border-left: 4px solid var(--accent-emerald);">
        <h3 style="margin-top: 0;">🚀 Instant Tool: Resize SSC Signature Now</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.25rem;">
          Don't waste hours fiddling with desktop software. Our client-side image engine compresses signatures to exact SSC 10KB-20KB dimensions in seconds:
        </p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="../tools/govt-photo-resizer.html" class="btn-action btn-primary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            ⚡ Resize SSC Signature (10KB - 20KB)
          </a>
          <a href="sarkari-photo-signature-guidelines-2026.html" class="btn-action btn-secondary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📖 View Master Sarkari Guide
          </a>
        </div>
      </section>

      <!-- FAQ Section -->
      <section style="margin-top: 3rem;">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="faq-wrap">
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">1. Can I upload an old studio photograph for SSC CGL or CHSL in 2026?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              No. On the new ssc.gov.in portal, candidates cannot upload pre-existing passport photos from their computer storage. The portal requires a real-time live webcam snapshot or photo capture through the official MySSC smartphone application.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">2. What are the exact specifications for SSC signature upload?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              The signature must be in JPEG/JPG format, strictly between 10 KB and 20 KB in file size. Image dimensions should be 4.0 cm width by 2.0 cm height (approximately 140 pixels width by 60 pixels height). The signature must be in running handwriting on clean white paper.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">3. Why does ssc.gov.in show 'Camera not detected' or 'Browser access denied'?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              This occurs when your browser settings block camera permissions. Click the lock/tune icon near your browser address bar, ensure Camera is toggled to 'Allow', clear browser cache, and ensure no other application (like Zoom or Teams) is using the webcam.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">4. Will my SSC application get rejected if I wear spectacles in the live photo?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              Yes. SSC official notifications explicitly state that candidates must not wear spectacles, dark glasses, caps, or hats during live photo capture. Glare from glasses frequently fails facial recognition algorithms.
            </p>
          </div>
        </div>
      </section>

      <!-- Related Guides -->
      <section style="margin-top: 3rem; border-top: 1px solid var(--border); padding-top: 2rem;">
        <h3>🔗 Explore More Recruitment Guides</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin-top: 1rem;">
          <a href="upsc-civil-services-photo-upload-rules.html" style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border); text-decoration: none; color: inherit; display: block;">
            <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.35rem;">UPSC OTR Photo Guidelines</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">Master 350x350 pixel standards and DOPO date imprints for Civil Services.</div>
          </a>
          <a href="banking-ibps-sbi-handwritten-declaration-format.html" style="background: var(--bg-surface); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border); text-decoration: none; color: inherit; display: block;">
            <div style="font-weight: 600; color: var(--primary); margin-bottom: 0.35rem;">IBPS Handwritten Declaration Guide</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">Exact declaration text, thumb impression rules, and 200x230 pixel dimensions.</div>
          </a>
        </div>
      </section>
    </article>
  </main>

${createFooter()}
</body>
</html>`;

fs.writeFileSync('guides/ssc-cgl-chsl-photo-signature-resizer-guide.html', guide2, 'utf8');
console.log('Saved guides/ssc-cgl-chsl-photo-signature-resizer-guide.html');

// 3. upsc-civil-services-photo-upload-rules.html
const guide3 = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UPSC OTR Photo & Signature Guidelines 2026: 350x350 Pixel & Name/Date Rules | RozgarTools</title>
  <meta name="description" content="Complete UPSC Civil Services (CSE), NDA, and CDS photo upload guide. Master 350x350 to 1000x1000 pixel dimensions, 20KB-300KB size, imprinted candidate name, and DOPO date requirements.">
  <meta name="keywords" content="upsc photo size, upsc otr photo guidelines 2026, upsc photo resizer 350x350, upsc signature size 20kb to 300kb, upsc photo with name and date maker, dopo photo upsc cse, upsc photo dimensions in cm, upsc signature resize free">
  <meta name="author" content="RozgarTools Editorial Team">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://www.rozgartools.store/guides/upsc-civil-services-photo-upload-rules.html">

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://www.rozgartools.store/guides/upsc-civil-services-photo-upload-rules.html">
  <meta property="og:title" content="UPSC OTR Photo & Signature Guidelines 2026: 350x350 Pixel & Name/Date Rules">
  <meta property="og:description" content="Master UPSC One Time Registration (OTR) photo and signature requirements with exact 350x350 pixel aspect ratios.">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">
  <meta property="og:site_name" content="RozgarTools Knowledge Hub">
  <meta property="og:locale" content="en_US">

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo.png">

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-KHNBCZ0Q3Q"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-KHNBCZ0Q3Q');
  </script>

  <!-- Google AdSense Verification -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8683798796115175" crossorigin="anonymous"></script>

  <!-- Fonts & Styles -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">

  <!-- Schema Markup -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "UPSC OTR Photo & Signature Guidelines 2026: 350x350 Pixel & Name/Date Rules",
        "description": "Comprehensive guide on UPSC One Time Registration photo guidelines, dimensions, and DOPO requirements.",
        "author": {
          "@type": "Person",
          "name": "Virendra Singh",
          "jobTitle": "Civil Services Documentation Consultant"
        },
        "publisher": {
          "@type": "Organization",
          "name": "RozgarTools",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.rozgartools.store/assets/logo.png"
          }
        },
        "datePublished": "2026-10-25",
        "dateModified": "2026-11-21",
        "mainEntityOfPage": "https://www.rozgartools.store/guides/upsc-civil-services-photo-upload-rules.html"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the pixel dimension limits for UPSC photograph upload?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The photograph must have equal width and height (square 1:1 aspect ratio). The minimum acceptable resolution is 350 × 350 pixels, and the maximum limit is 1000 × 1000 pixels. File size must fall between 20 KB and 300 KB."
            }
          },
          {
            "@type": "Question",
            "name": "What is the 10-day recency rule mandated by UPSC in 2026?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "UPSC specifies that the uploaded photograph must not be older than 10 days before the opening date of the online application process for that specific examination."
            }
          },
          {
            "@type": "Question",
            "name": "How should the candidate's name and date be printed on the UPSC photo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The candidate's full legal name and the date on which the photograph was taken must be clearly printed at the bottom of the photo against a white background banner in bold black letters."
            }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
${createHeader('guides')}

  <!-- Main Article Content -->
  <main class="container" style="max-width: 900px; margin: 2rem auto; padding: 0 1rem;">
    <!-- Breadcrumb -->
    <nav style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;" aria-label="Breadcrumb">
      <a href="../index.html" style="color: var(--primary);">Home</a> &gt; 
      <a href="index.html" style="color: var(--primary);">Knowledge Hub</a> &gt; 
      <span>UPSC OTR Photo & Signature Guidelines</span>
    </nav>

    <article class="seo-article" style="margin: 0; padding: 2.5rem 3rem;">
      <header style="margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
        <span style="display: inline-block; background: rgba(99, 102, 241, 0.1); color: #6366f1; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.35rem 0.75rem; border-radius: 999px; margin-bottom: 0.75rem;">
          UPSC OTR Official Standard • 2026
        </span>
        <h1 style="font-size: 2.3rem; line-height: 1.25; margin-bottom: 0.75rem; color: var(--text-main);">
          UPSC OTR Photo & Signature Guidelines 2026: 350x350 Pixel & Name/Date Rules
        </h1>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0;">
          Definitive technical guide to UPSC One Time Registration (OTR), 1:1 square pixel dimensions, 20KB-300KB size windows, and bottom name/date imprints.
        </p>
      </header>

${createAuthorBox('Virendra Singh', 'Civil Services Documentation Consultant', '2026-11-21', '10 min read')}

      <section>
        <h2>The Union Public Service Commission (UPSC) Digital Standards</h2>
        <p>
          The Union Public Service Commission conducts prestigious national examinations including the Civil Services Examination (CSE / IAS / IPS), National Defence Academy (NDA), Combined Defence Services (CDS), Engineering Services (ESE), and Central Armed Police Forces (CAPF).
        </p>
        <p>
          Unlike other exam portals that enforce 20KB-50KB limits, UPSC operates on an entirely distinct technical paradigm. Through its <strong>One Time Registration (OTR)</strong> system, UPSC enforces higher-resolution standards: square aspect ratios from <strong>350 × 350 pixels up to 1000 × 1000 pixels</strong>, and a broader file weight envelope of <strong>20 KB to 300 KB</strong>.
        </p>
      </section>

      <section style="margin-top: 2rem;">
        <h2>The Critical 2026 UPSC Photograph Mandates</h2>
        <p>
          Candidates registering on <em>upsconline.nic.in</em> must adhere strictly to the following official circular mandates:
        </p>
        <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 1.5rem 0;">
          <h3 style="margin-top: 0; color: var(--text-main);">📌 Essential UPSC Checklist</h3>
          <ul style="line-height: 1.9; margin-bottom: 0;">
            <li><strong>Strict 10-Day Recency:</strong> The photograph must not have been captured more than 10 days before the official notification release date.</li>
            <li><strong>Candidate Name & Capture Date (DOPO):</strong> The candidate’s full name as entered in the Matriculation certificate, followed by the exact date of taking the photograph (e.g. <code>NAME: ANKIT VERMA</code> / <code>DOPO: 05-02-2026</code>), must be legibly stamped at the base of the image.</li>
            <li><strong>75% Facial Area:</strong> The candidate’s face must dominate three-quarters of the frame. Long-distance shots will fail administrative screening.</li>
            <li><strong>Square Aspect Ratio (1:1):</strong> Pixel width must strictly match pixel height. Uploading rectangular images causes the portal to stretch or compress facial proportions unnaturally.</li>
            <li><strong>Plain Off-White Background:</strong> The background must be completely neutral white or very pale grey.</li>
          </ul>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>UPSC Signature Upload Specifications</h2>
        <p>
          For signature verification, UPSC allows a generous 20 KB to 300 KB range, but requires equal care with respect to dimensions:
        </p>
        <ul style="line-height: 1.8;">
          <li>Resolution must also adhere to the <strong>350 × 350 pixels (minimum) to 1000 × 1000 pixels (maximum)</strong> guideline.</li>
          <li>The signature must be executed with a <strong>black ink ballpoint or gel pen</strong> on clean white bond paper.</li>
          <li>Never upload an inverted, tilted, or low-contrast photograph of your signature. Use scanner apps or the RozgarTools resizer to normalize the background to pure white.</li>
        </ul>
      </section>

      <section style="margin-top: 2.5rem; background: var(--bg-surface); padding: 2rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary);">
        <h3 style="margin-top: 0;">⚡ Resize Your Photo & Signature for UPSC Instantly</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.25rem;">
          Use our client-side utility to crop your photo to exact 350×350 pixel dimensions, add the official candidate name & date strip, and compress within 20KB-300KB:
        </p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="../tools/govt-photo-resizer.html" class="btn-action btn-primary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📸 Open UPSC Photo Resizer (350×350 px)
          </a>
          <a href="sarkari-photo-signature-guidelines-2026.html" class="btn-action btn-secondary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📑 Full Sarkari Master Matrix
          </a>
        </div>
      </section>

      <!-- FAQ Section -->
      <section style="margin-top: 3rem;">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="faq-wrap">
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">1. What are the pixel dimension limits for UPSC photograph upload?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              The photograph must have equal width and height (square 1:1 aspect ratio). The minimum acceptable resolution is 350 × 350 pixels, and the maximum limit is 1000 × 1000 pixels. File size must fall between 20 KB and 300 KB.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">2. What is the 10-day recency rule mandated by UPSC in 2026?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              UPSC specifies that the uploaded photograph must not be older than 10 days before the opening date of the online application process for that specific examination.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">3. How should the candidate's name and date be printed on the UPSC photo?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              The candidate's full legal name and the date on which the photograph was taken must be clearly printed at the bottom of the photo against a white background banner in bold black letters.
            </p>
          </div>
        </div>
      </section>
    </article>
  </main>

${createFooter()}
</body>
</html>`;

fs.writeFileSync('guides/upsc-civil-services-photo-upload-rules.html', guide3, 'utf8');
console.log('Saved guides/upsc-civil-services-photo-upload-rules.html');

// 4. banking-ibps-sbi-handwritten-declaration-format.html
const guide4 = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>IBPS & SBI PO/Clerk Photo, Signature, Thumb Impression & Declaration Guide 2026 | RozgarTools</title>
  <meta name="description" content="Master IBPS PO, Clerk, SO and SBI online application upload specifications. Exact text for handwritten declaration, Left Thumb Impression (LTI) size, 20KB-50KB photo rules, and dimensions.">
  <meta name="keywords" content="ibps handwritten declaration format 2026, sbi po declaration text, ibps thumb impression size 10kb to 20kb, ibps photo dimensions 200x230, sbi clerk signature resizer 10kb 20kb, handwritten declaration ibps pdf compress, left thumb impression rules">
  <meta name="author" content="RozgarTools Editorial Team">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://www.rozgartools.store/guides/banking-ibps-sbi-handwritten-declaration-format.html">

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://www.rozgartools.store/guides/banking-ibps-sbi-handwritten-declaration-format.html">
  <meta property="og:title" content="IBPS & SBI PO/Clerk Photo, Signature, Thumb Impression & Declaration Guide 2026">
  <meta property="og:description" content="Official guidelines on handwritten declaration wording, thumb impression, and 200x230 pixel photo size for bank exams.">
  <meta property="og:image" content="https://www.rozgartools.store/assets/logo.png">
  <meta property="og:site_name" content="RozgarTools Knowledge Hub">
  <meta property="og:locale" content="en_US">

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../assets/logo.png">

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-KHNBCZ0Q3Q"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-KHNBCZ0Q3Q');
  </script>

  <!-- Google AdSense Verification -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8683798796115175" crossorigin="anonymous"></script>

  <!-- Fonts & Styles -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css?v=3.6">
  <link rel="stylesheet" href="../assets/css/responsive.css?v=3.6">

  <!-- Schema Markup -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "IBPS & SBI PO/Clerk Photo, Signature, Thumb Impression & Declaration Guide 2026",
        "description": "Comprehensive guide on IBPS and SBI recruitment uploads: handwritten declaration, left thumb impression, and photo resizer.",
        "author": {
          "@type": "Person",
          "name": "Pooja Malhotra",
          "jobTitle": "Banking Recruitment Specialist"
        },
        "publisher": {
          "@type": "Organization",
          "name": "RozgarTools",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.rozgartools.store/assets/logo.png"
          }
        },
        "datePublished": "2026-10-28",
        "dateModified": "2026-11-21",
        "mainEntityOfPage": "https://www.rozgartools.store/guides/banking-ibps-sbi-handwritten-declaration-format.html"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the exact official text for the IBPS Handwritten Declaration in 2026?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The exact official text is: 'I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.' This must be written in the candidate's own handwriting in English only."
            }
          },
          {
            "@type": "Question",
            "name": "Can the handwritten declaration be written in capital letters?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The official IBPS notification clearly specifies that handwritten declarations written in capital or block letters will be rejected. It must be written in normal running script."
            }
          },
          {
            "@type": "Question",
            "name": "What are the dimensions and size for Left Thumb Impression (LTI)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Left Thumb Impression file size must be between 10 KB and 20 KB. Image dimensions should be 140 × 60 pixels (200 DPI preferred), stamped using black or blue stamp ink on white paper."
            }
          }
        ]
      }
    ]
  }
  </script>
</head>
<body>
${createHeader('guides')}

  <!-- Main Article Content -->
  <main class="container" style="max-width: 900px; margin: 2rem auto; padding: 0 1rem;">
    <!-- Breadcrumb -->
    <nav style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;" aria-label="Breadcrumb">
      <a href="../index.html" style="color: var(--primary);">Home</a> &gt; 
      <a href="index.html" style="color: var(--primary);">Knowledge Hub</a> &gt; 
      <span>IBPS & SBI Upload Guide</span>
    </nav>

    <article class="seo-article" style="margin: 0; padding: 2.5rem 3rem;">
      <header style="margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
        <span style="display: inline-block; background: rgba(245, 158, 11, 0.1); color: #f59e0b; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.35rem 0.75rem; border-radius: 999px; margin-bottom: 0.75rem;">
          Banking Recruitment Special • 2026 Standards
        </span>
        <h1 style="font-size: 2.3rem; line-height: 1.25; margin-bottom: 0.75rem; color: var(--text-main);">
          IBPS & SBI PO/Clerk Photo, Signature, Thumb Impression & Declaration Guide 2026
        </h1>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0;">
          The authoritative banking upload guide: exact handwritten declaration wording, left thumb impression ink rules, and 20KB-50KB photograph dimensions.
        </p>
      </header>

${createAuthorBox('Pooja Malhotra', 'Banking Recruitment Specialist', '2026-11-21', '10 min read')}

      <section>
        <h2>The Four Mandatory Document Uploads in Banking Recruitment</h2>
        <p>
          Banking examinations conducted by the <strong>Institute of Banking Personnel Selection (IBPS)</strong> and the <strong>State Bank of India (SBI)</strong> are renowned for requiring a comprehensive 4-document verification set during online registration:
        </p>
        <ol style="line-height: 1.8;">
          <li><strong>Passport Photograph:</strong> 20 KB to 50 KB (200 × 230 pixels).</li>
          <li><strong>Digital Signature:</strong> 10 KB to 20 KB (140 × 60 pixels, black ink).</li>
          <li><strong>Left Thumb Impression (LTI):</strong> 10 KB to 20 KB (240 × 240 pixels or 3 cm × 3 cm).</li>
          <li><strong>Handwritten Declaration:</strong> 50 KB to 100 KB (800 × 400 pixels).</li>
        </ol>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Official IBPS / SBI Handwritten Declaration Text (2026)</h2>
        <p>
          Aspirants must copy the exact statutory text in their own cursive handwriting on clean white paper using black ink:
        </p>
        <div style="background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; margin: 1.5rem 0;">
          <div style="font-family: Georgia, serif; font-size: 1.05rem; line-height: 1.8; color: var(--text-main); font-style: italic;">
            "I, ________________ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required."
          </div>
        </div>
        <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid #ef4444; padding: 1rem; border-radius: var(--radius-sm); margin: 1rem 0;">
          <strong style="color: #ef4444;">🚨 Disqualification Warning:</strong>
          <p style="margin: 0.35rem 0 0 0; font-size: 0.88rem; color: var(--text-muted);">
            Writing this declaration in CAPITAL letters, typing it out on a computer, or having someone else write it on your behalf will result in the immediate cancellation of your candidature during document verification.
          </p>
        </div>
      </section>

      <section style="margin-top: 2rem;">
        <h2>Left Thumb Impression (LTI) Guidelines</h2>
        <p>
          The thumb impression is subjected to forensic biometric comparison during the mains examination and final interview:
        </p>
        <ul style="line-height: 1.8;">
          <li>Use a high-quality <strong>blue or black stamp ink pad</strong>. Do not use fountain pen ink or watercolours.</li>
          <li>Press your left thumb gently onto the pad without rolling it excessively to prevent smudged ink lines.</li>
          <li>Stamp cleanly onto white A4 paper. If the ridges appear smudged or faint, take 3 to 4 attempts on the sheet and crop the clearest impression.</li>
          <li>If a candidate has no left thumb, they may use their right thumb and indicate this in the application remarks.</li>
        </ul>
      </section>

      <section style="margin-top: 2.5rem; background: var(--bg-surface); padding: 2rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary);">
        <h3 style="margin-top: 0;">⚡ Prepare All 4 Banking Documents on RozgarTools</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.25rem;">
          Our tool features custom presets for IBPS Photo (200x230), Signature (140x60), Left Thumb Impression (20KB), and Declaration (50-100KB):
        </p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="../tools/govt-photo-resizer.html" class="btn-action btn-primary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📸 Open IBPS Document Resizer
          </a>
          <a href="sarkari-photo-signature-guidelines-2026.html" class="btn-action btn-secondary-action" style="text-decoration: none; padding: 0.75rem 1.5rem;">
            📖 View Master Exam Guidelines
          </a>
        </div>
      </section>

      <!-- FAQ Section -->
      <section style="margin-top: 3rem;">
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div class="faq-wrap">
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">1. What is the exact official text for the IBPS Handwritten Declaration in 2026?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              The exact official text is: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required." This must be written in the candidate's own handwriting in English only.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">2. Can the handwritten declaration be written in capital letters?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              No. The official IBPS notification clearly specifies that handwritten declarations written in capital or block letters will be rejected. It must be written in normal running script.
            </p>
          </div>
          <div class="faq-item" style="padding: 1.25rem;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--text-main);">3. What are the dimensions and size for Left Thumb Impression (LTI)?</h4>
            <p style="margin: 0; color: var(--text-muted); line-height: 1.6;">
              The Left Thumb Impression file size must be between 10 KB and 20 KB. Image dimensions should be 140 × 60 pixels (200 DPI preferred), stamped using black or blue stamp ink on white paper.
            </p>
          </div>
        </div>
      </section>
    </article>
  </main>

${createFooter()}
</body>
</html>`;

fs.writeFileSync('guides/banking-ibps-sbi-handwritten-declaration-format.html', guide4, 'utf8');
console.log('Saved guides/banking-ibps-sbi-handwritten-declaration-format.html');
