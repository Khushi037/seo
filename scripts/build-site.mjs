import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, renderPage } from './templates.mjs';
import { BLOG_POSTS, renderBlogPostPage } from './content-blog.mjs';
import { getCorePages } from './content-pages.mjs';

const root = process.cwd();

function writeHtmlForPath(urlPath, html) {
  let outFile;
  if (urlPath === '/') {
    outFile = path.join(root, 'index.html');
  } else if (urlPath === '/404.html') {
    outFile = path.join(root, '404.html');
  } else {
    const clean = urlPath.replace(/^\/|\/$/g, '');
    const dir = path.join(root, clean);
    fs.mkdirSync(dir, { recursive: true });
    outFile = path.join(dir, 'index.html');
  }
  fs.writeFileSync(outFile, html, 'utf8');
  return outFile;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function validatePage(pageDef, html) {
  const errors = [];
  const titleLen = pageDef.title.length;
  const descLen = pageDef.description.length;

  if (titleLen < 50 || titleLen > 60) {
    errors.push(`Title length ${titleLen} out of [50,60] range: "${pageDef.title}"`);
  }
  if (descLen < 140 || descLen > 160) {
    errors.push(`Meta description length ${descLen} out of [140,160] range: "${pageDef.description}"`);
  }

  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`Expected 1 <h1>, found ${h1Matches.length}`);
  }

  // Check heading order in <main>
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch) {
    const headings = [...mainMatch[1].matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
    let prev = 0;
    for (const lvl of headings) {
      if (prev > 0 && lvl > prev + 1) {
        errors.push(`Skipped heading level: H${prev} -> H${lvl}`);
      }
      prev = lvl;
    }
  }

  // Check images for width, height, alt
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const img of imgTags) {
    if (!/\balt="[^"]+"/i.test(img)) errors.push(`Image missing non-empty alt: ${img}`);
    if (!/\bwidth="\d+"/i.test(img)) errors.push(`Image missing width: ${img}`);
    if (!/\bheight="\d+"/i.test(img)) errors.push(`Image missing height: ${img}`);
  }

  return errors;
}

function validateInternalLinks(allPages) {
  const validRoutes = new Set(allPages.map((p) => p.path));
  validRoutes.add('/sitemap.xml');
  const broken = [];

  for (const { def, html } of allPages.map((p, idx) => ({ def: p, html: generatedHtmls[idx] }))) {
    const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      const routeOnly = href.split('#')[0].split('?')[0];
      const diskPath = path.join(root, routeOnly.replace(/^\//, ''));
      const existsOnDisk = fs.existsSync(diskPath);
      if (!validRoutes.has(routeOnly) && !existsOnDisk) {
        broken.push(`${def.path} -> broken href="${href}"`);
      }
    }
  }
  return broken;
}

const corePages = getCorePages();
const blogPages = BLOG_POSTS.map((post) => renderBlogPostPage(post));
const allPageDefs = [...corePages, ...blogPages];

const generatedHtmls = [];
let allErrors = [];

for (const pageDef of allPageDefs) {
  const html = renderPage(pageDef);
  generatedHtmls.push(html);
  writeHtmlForPath(pageDef.path, html);
  const errs = validatePage(pageDef, html);
  for (const e of errs) {
    allErrors.push(`[${pageDef.path}] ${e}`);
  }
  console.log(
    `Built ${pageDef.path.padEnd(42)} | Title: ${pageDef.title.length}c | Desc: ${pageDef.description.length}c`
  );
}

// Check blog post word counts (>= 800 words)
for (const post of BLOG_POSTS) {
  const words = stripTags(post.bodyHtml).split(/\s+/).filter(Boolean).length;
  console.log(`Blog word count [${post.slug}]: ${words} words`);
  if (words < 800) {
    allErrors.push(`[${post.slug}] Word count ${words} < 800`);
  }
}

// Check broken links
const brokenLinks = validateInternalLinks(allPageDefs);
allErrors.push(...brokenLinks);

// Generate sitemap.xml
const sitemapEntries = allPageDefs
  .filter((p) => !p.noindex)
  .map((p) => {
    const priority = p.path === '/' ? '1.0' : p.path.startsWith('/blog/') && p.path !== '/blog/' ? '0.8' : '0.9';
    const lastmod = p.path.startsWith('/blog/') && p.path !== '/blog/'
      ? (BLOG_POSTS.find((b) => `/blog/${b.slug}/` === p.path)?.updated || '2026-12-02')
      : '2026-12-04';
    return `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('Generated sitemap.xml');

if (allErrors.length) {
  console.error('\nValidation errors found:');
  for (const err of allErrors) console.error(' - ' + err);
  process.exit(1);
} else {
  console.log('\nAll SEO, heading, image, word-count, and link validations PASSED!');
}
