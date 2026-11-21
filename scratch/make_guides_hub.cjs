const fs = require('fs');
const path = require('path');
const { createHeader, createFooter } = require('./guide_template.cjs');

console.log('Building guides/index.html...');

const hubHtml = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RozgarTools Knowledge Hub: Sarkari Exam Guides, Career Advice & Tech Tutorials</title>
  <meta name="description" content="Explore authoritative guides on Sarkari Exam photo & signature requirements (SSC, UPSC, IBPS, RRB), ATS resume writing, salary calculations, and client-side privacy.">
  <meta name="keywords" content="sarkari exam guidelines, rozgartools guides, ssc photo resizer guide, upsc otr guide, ibps declaration text, ats resume tutorial, in hand salary calculation guide, client side pdf tools">
  <meta name="author" content="RozgarTools Editorial Team">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="https://www.rozgartools.store/guides/index.html">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.rozgartools.store/guides/index.html">
  <meta property="og:title" content="RozgarTools Knowledge Hub: Comprehensive Career, Exam & Tech Guides">
  <meta property="og:description" content="Official specifications, calculation breakdowns, and technical tutorials to help job aspirants and working professionals succeed.">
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
    "@type": "CollectionPage",
    "headline": "RozgarTools Knowledge Hub: Career, Exam & Financial Engineering Guides",
    "description": "Comprehensive library of technical guidelines for Indian competitive exams, resume optimization, and personal finance calculations.",
    "url": "https://www.rozgartools.store/guides/index.html",
    "publisher": {
      "@type": "Organization",
      "name": "RozgarTools",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.rozgartools.store/assets/logo.png"
      }
    }
  }
  </script>
</head>
<body>
${createHeader('guides')}

  <!-- Hero Section -->
  <header style="background: linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-main) 100%); padding: 3.5rem 1rem 2.5rem; text-align: center; border-bottom: 1px solid var(--border);">
    <div class="container" style="max-width: 860px;">
      <span style="display: inline-block; background: rgba(37, 99, 235, 0.12); color: var(--primary); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.4rem 0.85rem; border-radius: 999px; margin-bottom: 1rem;">
        RozgarTools Editorial Library
      </span>
      <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--text-main); font-weight: 800;">
        Knowledge Hub & Official Guides
      </h1>
      <p style="font-size: 1.05rem; color: var(--text-muted); max-width: 680px; margin: 0 auto 1.5rem; line-height: 1.6;">
        Expert tutorials, statutory calculation breakdowns, official exam notifications, and step-by-step documentation to empower Indian students, aspirants, and professionals.
      </p>
    </div>
  </header>

  <!-- Main Content Hub -->
  <main class="container" style="max-width: 1100px; margin: 3rem auto; padding: 0 1rem;">
    
    <!-- Category Sections -->

    <!-- Category 1: Sarkari Exams & Photo Guidelines -->
    <section style="margin-bottom: 3.5rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border); padding-bottom: 0.75rem; margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.5rem; margin: 0; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
          <span>📸</span> Sarkari Exam Photo & Document Upload Standards
        </h2>
        <span style="font-size: 0.85rem; color: var(--text-dim);">5 Master Guides</span>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
        
        <!-- Guide 1 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #3b82f6; font-weight: 700;">ALL SARKARI EXAMS</span>
              <span>12 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="sarkari-photo-signature-guidelines-2026.html" style="color: var(--text-main); text-decoration: none;">
                Sarkari Exam Photo & Signature Size Guidelines 2026 (SSC, UPSC, IBPS, Railway)
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Master official dimensions, 20KB-50KB limits, aspect ratios, white backgrounds, and how to avoid the top 7 rejection causes.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Rajesh Sharma</span>
            <a href="sarkari-photo-signature-guidelines-2026.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 2 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #10b981; font-weight: 700;">SSC SPECIAL</span>
              <span>11 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="ssc-cgl-chsl-photo-signature-resizer-guide.html" style="color: var(--text-main); text-decoration: none;">
                SSC Photo & Signature Resizer Guide 2026: Live Webcam Rules & 20KB-50KB Specs
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Navigating ssc.gov.in live camera framing, background lighting, MySSC app tips, and 10KB-20KB signature compression.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Amit Trivedi</span>
            <a href="ssc-cgl-chsl-photo-signature-resizer-guide.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 3 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #6366f1; font-weight: 700;">UPSC CIVIL SERVICES</span>
              <span>10 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="upsc-civil-services-photo-upload-rules.html" style="color: var(--text-main); text-decoration: none;">
                UPSC OTR Photo & Signature Guidelines 2026: 350x350 Pixel & Name/Date Rules
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Master UPSC One Time Registration (OTR), 1:1 square pixel dimensions, 20KB-300KB size windows, and candidate DOPO date imprints.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Virendra Singh</span>
            <a href="upsc-civil-services-photo-upload-rules.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 4 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #f59e0b; font-weight: 700;">BANKING RECRUITMENT</span>
              <span>10 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="banking-ibps-sbi-handwritten-declaration-format.html" style="color: var(--text-main); text-decoration: none;">
                IBPS & SBI PO/Clerk Photo, Signature, Thumb Impression & Declaration Guide 2026
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Official handwritten declaration wording, Left Thumb Impression (LTI) ink guidelines, and 200x230 pixel dimensions.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Pooja Malhotra</span>
            <a href="banking-ibps-sbi-handwritten-declaration-format.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 5 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #0284c7; font-weight: 700;">INDIAN RAILWAYS</span>
              <span>10 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="railway-rrb-ntpc-group-d-document-specifications.html" style="color: var(--text-main); text-decoration: none;">
                Railway RRB NTPC & Group D Photo, Signature & SC/ST Certificate PDF Guide 2026
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Official RRB 30KB-70KB photo limits, 35mm x 45mm specifications, and 50KB-300KB caste certificate PDF compression.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Manoj Kumar</span>
            <a href="railway-rrb-ntpc-group-d-document-specifications.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

      </div>
    </section>

    <!-- Category 2: Salary, Taxes & Finance -->
    <section style="margin-bottom: 3.5rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border); padding-bottom: 0.75rem; margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.5rem; margin: 0; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
          <span>💰</span> Compensation, Taxes & Wealth Creation
        </h2>
        <span style="font-size: 0.85rem; color: var(--text-dim);">3 In-Depth Guides</span>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
        
        <!-- Guide 8 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #10b981; font-weight: 700;">SALARY ENGINEERING</span>
              <span>14 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="in-hand-salary-calculation-new-tax-regime.html" style="color: var(--text-main); text-decoration: none;">
                In-Hand Salary Calculation Guide: CTC vs Gross vs Net Pay in India (FY 2025-26 / 2026)
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Understand EPF 12%, Gratuity 4.81%, New Tax Regime slabs, the ₹75,000 standard deduction, and worked salary breakdown tables.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By CA Vikramaditya Joshi</span>
            <a href="in-hand-salary-calculation-new-tax-regime.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 10 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #3b82f6; font-weight: 700;">LABOUR LAW & RETIRAL</span>
              <span>11 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="epf-gratuity-hra-exemption-calculation-guide.html" style="color: var(--text-main); text-decoration: none;">
                EPF, Gratuity & HRA Exemption Calculator Guide: Indian Tax Laws & Salary Rules
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Statutory 15/26 Gratuity formula, 5-year continuous service rule, EPFO contribution splits, and Section 10(13A) HRA limits.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By CA Vikramaditya Joshi</span>
            <a href="epf-gratuity-hra-exemption-calculation-guide.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 9 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #10b981; font-weight: 700;">WEALTH CREATION</span>
              <span>12 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="sip-and-power-of-compounding-guide.html" style="color: var(--text-main); text-decoration: none;">
                SIP & Power of Compounding Guide: Wealth Creation Formula & Step-Up Strategy
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              The financial mathematics of compound growth: Rupee Cost Averaging, the 15*15*15 wealth formula, and 10% annual Step-Up SIP.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Nitin Singhania (CFP)</span>
            <a href="sip-and-power-of-compounding-guide.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

      </div>
    </section>

    <!-- Category 3: Career, Documents & Technology -->
    <section style="margin-bottom: 3.5rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid var(--border); padding-bottom: 0.75rem; margin-bottom: 1.5rem;">
        <h2 style="font-size: 1.5rem; margin: 0; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
          <span>📑</span> Career Optimization & Document Technology
        </h2>
        <span style="font-size: 0.85rem; color: var(--text-dim);">4 Core Guides</span>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
        
        <!-- Guide 7 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #8b5cf6; font-weight: 700;">CAREER ADVANCEMENT</span>
              <span>12 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="how-to-write-ats-friendly-resume.html" style="color: var(--text-main); text-decoration: none;">
                How to Write an ATS-Friendly Resume in 2026: Pass Automated Screening
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              How Workday, Taleo, and Greenhouse parse CVs, why two-column layouts fail, and action-verb metric formulas.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Ananya Sen</span>
            <a href="how-to-write-ats-friendly-resume.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 11 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #0284c7; font-weight: 700;">DOCUMENT ENGINEERING</span>
              <span>10 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="how-to-compress-pdf-without-losing-text-clarity.html" style="color: var(--text-main); text-decoration: none;">
                How to Compress PDF Documents for Govt Job Portals Without Losing Text Clarity
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Compressing marksheets and certificates to under 100KB-300KB using 150 DPI optimization without blurry text or unreadable seals.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Arjun Saxena</span>
            <a href="how-to-compress-pdf-without-losing-text-clarity.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 6 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #3b82f6; font-weight: 700;">COMPUTER VISION & AI</span>
              <span>12 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="how-ocr-works-image-to-text-guide.html" style="color: var(--text-main); text-decoration: none;">
                How OCR Technology Works: Extracting Text from Images, Scans & PDFs
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              From Otsu thresholding and morphological filtering to WebAssembly LSTM neural models and Devanagari Hindi text recognition.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Dr. Sandeep Rao</span>
            <a href="how-ocr-works-image-to-text-guide.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

        <!-- Guide 12 -->
        <article class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card);">
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 0.75rem; color: var(--text-dim);">
              <span style="color: #10b981; font-weight: 700;">CYBERSECURITY</span>
              <span>10 min read</span>
            </div>
            <h3 style="font-size: 1.2rem; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="client-side-browser-privacy-security-tools.html" style="color: var(--text-main); text-decoration: none;">
                Why Client-Side Privacy Matters: How Browser Processing Protects Your Data
              </a>
            </h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              Why uploading Aadhaar cards and PAN scans to cloud converters is dangerous, and how WebAssembly keeps data local on device RAM.
            </p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: var(--text-dim);">By Arjun Saxena</span>
            <a href="client-side-browser-privacy-security-tools.html" style="color: var(--primary); font-size: 0.88rem; font-weight: 600; text-decoration: none;">Read Guide →</a>
          </div>
        </article>

      </div>
    </section>

  </main>

${createFooter()}
</body>
</html>`;

fs.writeFileSync('guides/index.html', hubHtml, 'utf8');
console.log('Saved guides/index.html successfully!');
