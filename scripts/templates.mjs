export const SITE_URL = 'https://shieldwise-cyber.org';
export const SITE_NAME = 'ShieldWise';
export const OG_IMAGE = `${SITE_URL}/images/cybersecurity-awareness-og.png`;

const CRITICAL_CSS = `
*,*::before,*::after{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:1rem;line-height:1.68;color:#1E293B;background:#fff}
img,svg,picture{display:block;max-width:100%;height:auto}
.skip-link{position:absolute;left:-9999px;top:0;z-index:1000;background:#0B1F3A;color:#fff;padding:.75rem 1.25rem;font-weight:700}
.skip-link:focus{left:0}
.container{width:100%;max-width:1160px;margin-inline:auto;padding-inline:1.25rem}
.site-header{position:sticky;top:0;z-index:100;background:rgba(11,31,58,.98);border-bottom:1px solid rgba(94,234,212,.2)}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:4.25rem}
.brand-link{display:inline-flex;align-items:center;gap:.65rem;color:#fff;text-decoration:none;font-weight:800;font-size:1.2rem}
.nav-toggle{display:inline-flex;align-items:center;gap:.4rem;background:#112A4C;color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:6px;padding:.5rem .85rem;font-weight:600}
.primary-nav{display:none}
@media(min-width:900px){.nav-toggle{display:none}.primary-nav{display:block}.nav-list{list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:.25rem}.nav-link{display:block;padding:.45rem .7rem;color:#F1F5F9;text-decoration:none;font-weight:600;font-size:.95rem}.nav-cta{display:inline-block;margin-left:.4rem;background:#2DD4BF;color:#071528;padding:.45rem .95rem;border-radius:6px;font-weight:700;text-decoration:none;font-size:.92rem}}
.section-dark,.page-banner{background:linear-gradient(155deg,#071528 0%,#0B1F3A 60%,#0D3549 100%);color:#F1F5F9}
.hero{padding-block:3.25rem 4rem}
.page-banner{padding-block:2.5rem 2.75rem;border-bottom:3px solid #2DD4BF}
.hero-grid{display:grid;gap:2.25rem;align-items:center}
@media(min-width:860px){.hero-grid{grid-template-columns:1.1fr .9fr;gap:3rem}}
h1{color:#0B1F3A;line-height:1.25;margin-top:0;font-size:clamp(1.85rem,3.6vw,2.75rem);margin-bottom:1rem}
.section-dark h1,.page-banner h1{color:#fff}
.eyebrow{display:inline-block;font-size:.82rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#0F766E;margin-bottom:.5rem}
.section-dark .eyebrow,.page-banner .eyebrow{color:#5EEAD4}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:.78rem 1.35rem;border-radius:6px;font-weight:700;text-decoration:none;border:2px solid transparent}
.btn-accent{background:#2DD4BF;color:#071528}
.btn-outline-light{border-color:rgba(255,255,255,.45);color:#fff}
.quiz-card{min-height:32rem}
`.trim();

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Threats Guide', href: '/threats-guide/' },
  { label: 'Safety Tips', href: '/safety-tips/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Quiz', href: '/quiz/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'About', href: '/about/' }
];

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildBreadcrumbSchema(breadcrumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`
    }))
  };
}

export function renderBreadcrumbs(breadcrumbs) {
  if (!breadcrumbs || breadcrumbs.length === 0) return '';
  const items = breadcrumbs
    .map((item, idx) => {
      const isLast = idx === breadcrumbs.length - 1;
      if (isLast) {
        return `<li aria-current="page">${escapeHtml(item.name)}</li>`;
      }
      return `<li><a href="${item.href}">${escapeHtml(item.name)}</a></li>`;
    })
    .join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items}</ol></nav>`;
}

export function renderNewsletterSection() {
  return `
  <section class="section" aria-labelledby="newsletter-heading">
    <div class="container">
      <div class="newsletter-box">
        <div>
          <span class="eyebrow">Stay Ahead of New Scams</span>
          <h2 id="newsletter-heading">Get Monthly Cybersecurity Awareness Alerts</h2>
          <p>Receive plain-English scam warnings, seasonal safety checklists, and practical tips for households, students, and small businesses.</p>
        </div>
        <form class="newsletter-form" data-newsletter-form novalidate>
          <label for="newsletter-email" class="sr-only">Email address</label>
          <div class="newsletter-form-row">
            <input id="newsletter-email" name="email" type="email" class="newsletter-input" placeholder="you@example.com" autocomplete="email" required>
            <button type="submit" class="btn btn-accent">Subscribe</button>
          </div>
          <p style="font-size:0.84rem;color:#CBD5E1;margin:0;">No spam or tracking pixels. Review our <a href="/privacy-policy/" style="color:#5EEAD4;">Privacy Policy</a>.</p>
          <div class="form-status hidden" data-newsletter-status role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>`;
}

export function renderPage({
  title,
  description,
  path,
  ogType = 'website',
  noindex = false,
  preloadHero = false,
  extraScripts = [],
  schemas = [],
  breadcrumbs = [],
  banner = null,
  mainHtml,
  includeNewsletter = true
}) {
  const canonicalUrl = path === '/404.html' ? `${SITE_URL}/404.html` : `${SITE_URL}${path}`;

  const navLinksHtml = NAV_ITEMS.map((item) => {
    const isCurrent = item.href === path || (item.href === '/blog/' && path.startsWith('/blog/'));
    return `<li><a class="nav-link" href="${item.href}"${isCurrent ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
  }).join('');

  const schemaTags = schemas
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  const preloadTag = preloadHero
    ? `<link rel="preload" as="image" href="/images/cybersecurity-awareness-hero.avif" type="image/avif" fetchpriority="high">`
    : '';

  const robotsMeta = noindex
    ? `<meta name="robots" content="noindex, follow">`
    : `<meta name="robots" content="index, follow">`;

  const scriptTags = ['/js/main.min.js', ...extraScripts]
    .map((src) => `<script src="${src}" defer></script>`)
    .join('\n  ');

  const bannerHtml = banner
    ? `
    <section class="page-banner">
      <div class="container">
        ${renderBreadcrumbs(breadcrumbs)}
        ${banner.eyebrow ? `<span class="eyebrow">${escapeHtml(banner.eyebrow)}</span>` : ''}
        <h1>${escapeHtml(banner.h1)}</h1>
        ${banner.lead ? `<p class="lead">${escapeHtml(banner.lead)}</p>` : ''}
      </div>
    </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${robotsMeta}
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="theme-color" content="#0B1F3A">

  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="ShieldWise Cybersecurity Awareness Guide">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${OG_IMAGE}">

  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
  <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  ${preloadTag}
  <style>${CRITICAL_CSS}</style>
  <link rel="stylesheet" href="/css/styles.min.css">
  ${schemaTags}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="/">
        <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 4L8 14v17c0 15.2 10.2 28.1 24 31 13.8-2.9 24-15.8 24-31V14L32 4z" fill="#0F766E"/>
          <path d="M23 32.5l6.2 6.2L42 25.5" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>ShieldWise</span>
      </a>
      <button type="button" id="nav-toggle" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Toggle navigation menu">
        <span>Menu</span>
      </button>
      <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">
        <ul class="nav-list">
          ${navLinksHtml}
          <li><a class="nav-cta" href="/quiz/">Take Quiz</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main-content" tabindex="-1">
    ${bannerHtml}
    ${mainHtml}
    ${includeNewsletter ? renderNewsletterSection() : ''}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2 class="footer-heading">ShieldWise</h2>
          <p>Plain-language cybersecurity awareness training and practical guides built for everyday internet users, students, and small businesses.</p>
          <p><a href="/contact/" style="color:#5EEAD4;">Contact &amp; Feedback</a></p>
        </div>
        <div>
          <h2 class="footer-heading">Core Guides</h2>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/threats-guide/">Cyber Threats Guide</a></li>
            <li><a href="/safety-tips/">Everyday Safety Tips</a></li>
            <li><a href="/quiz/">Cybersecurity Self-Check Quiz</a></li>
            <li><a href="/faq/">Frequently Asked Questions</a></li>
          </ul>
        </div>
        <div>
          <h2 class="footer-heading">Featured Articles</h2>
          <ul class="footer-links">
            <li><a href="/blog/">All Blog Articles</a></li>
            <li><a href="/blog/how-to-spot-phishing-email/">How to Spot a Phishing Email</a></li>
            <li><a href="/blog/what-is-ransomware-how-to-prevent/">What Is Ransomware?</a></li>
            <li><a href="/blog/how-to-create-strong-password/">How to Create a Strong Password</a></li>
            <li><a href="/blog/is-public-wifi-safe/">Is Public Wi-Fi Safe?</a></li>
            <li><a href="/blog/what-is-two-factor-authentication/">Two-Factor Authentication Guide</a></li>
          </ul>
        </div>
        <div>
          <h2 class="footer-heading">Trust &amp; Resources</h2>
          <ul class="footer-links">
            <li><a href="/about/">About Our Mission</a></li>
            <li><a href="/privacy-policy/">Privacy Policy</a></li>
            <li><a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener noreferrer">CISA Secure Our World</a></li>
            <li><a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST Cybersecurity Framework</a></li>
            <li><a href="https://safety.google/" target="_blank" rel="noopener noreferrer">Google Safety Center</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p style="margin:0;">&copy; 2026 ShieldWise Cybersecurity Awareness. Educational resource — no tracking cookies used.</p>
        <p style="margin:0;"><a href="/sitemap.xml" style="color:#5EEAD4;">XML Sitemap</a> &middot; <a href="/privacy-policy/" style="color:#5EEAD4;">Privacy Policy</a></p>
      </div>
    </div>
  </footer>

  ${scriptTags}
</body>
</html>
`;
}
