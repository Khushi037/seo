# ShieldWise — Cybersecurity Awareness Static Website

A fast, accessible, SEO-friendly multi-page static website dedicated to **Cybersecurity Awareness** for everyday internet users, students, and small businesses. Built with semantic HTML5, modern CSS3, and minimal vanilla JavaScript with zero external frameworks or tracking scripts.

## Project Structure

```text
cybersecurity-awareness/
├── index.html                  # Home page (hero, awareness overview, top threats, guides CTA)
├── 404.html                    # Custom 404 error page (noindex, safe navigation)
├── about/index.html            # Mission, target audiences, author credibility & editorial standards
├── threats-guide/index.html    # Phishing, ransomware, malware, social engineering, passwords, Wi-Fi, AI scams
├── safety-tips/index.html      # 6 actionable best practices & small-business quick wins
├── blog/
│   ├── index.html              # Filterable & searchable blog index
│   ├── how-to-spot-phishing-email/index.html
│   ├── what-is-ransomware-how-to-prevent/index.html
│   ├── how-to-create-strong-password/index.html
│   ├── is-public-wifi-safe/index.html
│   ├── what-is-two-factor-authentication/index.html
│   └── ai-deepfake-scams-protection/index.html
├── quiz/index.html             # Interactive 10-question cybersecurity awareness self-check
├── faq/index.html              # Accessible FAQ accordion with FAQPage JSON-LD
├── contact/index.html          # Accessible contact form with static-site backend notice
├── privacy-policy/index.html   # Transparent zero-tracking privacy policy
├── css/
│   ├── styles.css              # Source mobile-first stylesheet (WCAG 2.1 AA contrast)
│   └── styles.min.css          # Minified production stylesheet
├── js/
│   ├── main.js / main.min.js               # Accessible mobile nav & newsletter validation
│   ├── blog-filter.js / blog-filter.min.js # Category & keyword filtering on /blog/
│   ├── quiz.js / quiz.min.js               # Interactive quiz logic & tailored feedback
│   └── contact.js / contact.min.js         # Accessible form validation
├── images/
│   ├── cybersecurity-awareness-hero.{avif,webp}
│   ├── cybersecurity-awareness-og.png      # 1200x630 Open Graph / Twitter share card
│   ├── favicon.svg, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png
│   ├── icon-192.png, icon-512.png
│   └── blog/*.{avif,webp,svg}              # Compressed diagrams & blog visuals
├── scripts/
│   ├── build-images.mjs        # Generates AVIF/WebP images, OG card, and favicon set
│   ├── minify-assets.mjs       # Minifies CSS and JS assets
│   ├── templates.mjs           # Shared layout, critical CSS, schema & navigation
│   ├── content-pages.mjs       # Core page content
│   ├── content-blog.mjs        # 6 in-depth (840–1,060+ word) blog articles
│   ├── build-site.mjs          # Generates HTML + sitemap.xml and validates SEO/links
│   └── run-lighthouse.mjs      # Local server + headless Chrome Lighthouse audit
├── favicon.ico
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── _headers                    # Netlify / Cloudflare Pages security & cache headers
├── vercel.json                 # Vercel clean URLs, trailing slash, and security headers
├── security-headers.conf       # Sample Nginx HTTPS security headers configuration
└── package.json
```

## Local Setup & Build Commands

1. **Install dev dependencies** (only needed if rebuilding images, minifying, or running audits; the static site itself requires zero runtime dependencies):
   ```bash
   npm install
   ```
2. **Rebuild minified CSS/JS and HTML pages:**
   ```bash
   node scripts/minify-assets.mjs
   node scripts/build-site.mjs
   ```
3. **Preview locally** using any static server (trailing-slash directory URLs require HTTP rather than `file://`):
   ```bash
   npx serve .
   ```
4. **Run the Lighthouse audit** (requires Google Chrome installed):
   ```bash
   node scripts/run-lighthouse.mjs
   ```

## Before Deploying: Update the Canonical Domain

Replace `https://shieldwise-cyber.org` in:
- `scripts/templates.mjs` (`SITE_URL`)
- `robots.txt` (`Sitemap:` URL)

Then re-run `node scripts/build-site.mjs` so canonical tags, Open Graph URLs, JSON-LD, and `sitemap.xml` match your production domain.

## Deployment Guides

### 1. GitHub Pages
1. Push the project files to a GitHub repository (if using a project subpath like `username.github.io/repo/`, adjust root-relative paths or use a custom domain at root).
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch** (`main` / `/(root)`).
4. Enable **Enforce HTTPS** once DNS propagates. GitHub Pages automatically serves `/404.html` on missing routes.

### 2. Netlify
1. Connect your repository in Netlify (or drag-and-drop the folder in Netlify Drop).
2. Set **Build command** to empty (pre-built static HTML) or `node scripts/build-site.mjs`, and **Publish directory** to `.`.
3. Netlify automatically applies the security and caching headers defined in `_headers` and serves `/404.html` for missing pages.

### 3. Vercel
1. Import the project in Vercel with **Framework Preset: Other** and output directory `.`.
2. `vercel.json` automatically configures `cleanUrls`, `trailingSlash: true`, strict security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `HSTS`), and immutable asset caching.

### Connecting the Contact & Newsletter Forms
Because this is a pure static site, the forms in `/contact/index.html` and the footer newsletter banner run client-side validation only. To receive live submissions:
- **Netlify Forms:** Add `data-netlify="true"` to the `<form>` element.
- **Formspree / Web3Forms:** Set the `<form action="https://formspree.io/f/YOUR_ID" method="POST">` and update `form-action` in your CSP header to allow that endpoint.

## Implemented SEO & Security Checklist

### On-Page & Technical SEO
- [x] Unique `<title>` (50–56 characters) and `<meta name="description">` (146–154 characters) on every page
- [x] Exactly one `<h1>` per page with logical `H1 > H2 > H3` hierarchy and zero skipped levels
- [x] Clean, lowercase, hyphenated URLs with consistent trailing slashes
- [x] Canonical `<link rel="canonical">` tag on every page
- [x] Open Graph (`og:*`) and Twitter Card (`twitter:*`) tags with 1200×630 share image on every page
- [x] JSON-LD structured data: `Organization` + `WebSite` (Home), `BlogPosting` (posts), `FAQPage` (FAQ), `Quiz` (Quiz), `BreadcrumbList` (all inner pages)
- [x] Author name, published date, and "Last Updated" date on every blog post (E-E-A-T signals)
- [x] 6 original blog articles (843–1,061 words each) with "Key Takeaways" boxes and "Related Articles"
- [x] Outbound authoritative links (`CISA`, `NIST`, `Google Safety Center`, `FTC`) with `rel="noopener noreferrer"`
- [x] `sitemap.xml`, `robots.txt`, custom `404.html` (`noindex`), full favicon set, and `site.webmanifest`

### Performance, Accessibility & Security
- [x] Compressed AVIF & WebP images with explicit `width`/`height` attributes, `loading="lazy"` below the fold, and preloaded hero AVIF (`fetchpriority="high"`)
- [x] Inline critical above-the-fold CSS, system font stack (zero font network latency), minified CSS/JS, and deferred JS
- [x] WCAG 2.1 AA contrast ratios, skip-to-content link, visible `:focus-visible` outlines, keyboard-accessible menu & quiz, and labeled form fields
- [x] Production security headers configured for Netlify (`_headers`), Vercel (`vercel.json`), and Nginx (`security-headers.conf`)

## Lighthouse Audit Results (Headless Chrome, Mobile Preset)

| Route | Performance | Accessibility | Best Practices | SEO |
| --- | :---: | :---: | :---: | :---: |
| `/` | 94 | 100 | 100 | 100 |
| `/about/` | 98 | 100 | 100 | 100 |
| `/threats-guide/` | 98 | 100 | 100 | 100 |
| `/safety-tips/` | 97 | 100 | 100 | 100 |
| `/blog/` | 97 | 100 | 100 | 100 |
| `/blog/how-to-spot-phishing-email/` | 95 | 100 | 100 | 100 |
| `/quiz/` | 99 | 100 | 100 | 100 |
| `/faq/` | 98 | 100 | 100 | 100 |
| `/contact/` | 100 | 100 | 100 | 100 |
| `/privacy-policy/` | 100 | 100 | 100 | 100 |

