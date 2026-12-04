import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const root = process.cwd();
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon'
};

function startServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(reqUrl.pathname);

    let filePath = path.join(root, pathname);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    const headers = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
    };

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      const notFoundPath = path.join(root, '404.html');
      res.writeHead(404, { ...headers, 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPath).pipe(res);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { ...headers, 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function auditUrl(url) {
  const outPath = path.join(root, 'scripts', 'lh-temp.json');
  const cliPath = path.join(root, 'node_modules', 'lighthouse', 'cli', 'index.js');

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await execFileAsync(
        process.execPath,
        [
          cliPath,
          url,
          '--output=json',
          `--output-path=${outPath}`,
          '--only-categories=performance,accessibility,best-practices,seo',
          `--chrome-path=${CHROME_PATH}`,
          '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
          '--quiet'
        ],
        { maxBuffer: 20 * 1024 * 1024 }
      );
      break;
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, 800));
    }
  }

  const report = JSON.parse(fs.readFileSync(outPath, 'utf8'));
  fs.unlinkSync(outPath);

  const cats = report.categories;
  const scores = {
    performance: Math.round(cats.performance.score * 100),
    accessibility: Math.round(cats.accessibility.score * 100),
    bestPractices: Math.round(cats['best-practices'].score * 100),
    seo: Math.round(cats.seo.score * 100)
  };

  const issues = [];
  for (const [key, cat] of Object.entries(cats)) {
    for (const ref of cat.auditRefs) {
      const audit = report.audits[ref.id];
      if (audit && audit.score !== null && audit.score < 1 && ref.weight > 0) {
        issues.push(`[${key}] ${ref.id} (score=${audit.score}): ${audit.title} ${audit.displayValue || ''}`);
      }
      if (audit && audit.score === 0 && ref.weight === 0 && (key === 'accessibility' || key === 'seo' || key === 'best-practices')) {
        issues.push(`[${key}] ${ref.id}: ${audit.title}`);
      }
    }
  }

  return { scores, issues };
}

async function run() {
  const { server, port } = await startServer();
  const routes = [
    '/',
    '/about/',
    '/threats-guide/',
    '/safety-tips/',
    '/blog/',
    '/blog/how-to-spot-phishing-email/',
    '/quiz/',
    '/faq/',
    '/contact/',
    '/privacy-policy/'
  ];

  try {
    for (const route of routes) {
      const url = `http://127.0.0.1:${port}${route}`;
      const { scores, issues } = await auditUrl(url);
      console.log(
        `${route.padEnd(36)} | Perf: ${scores.performance} | A11y: ${scores.accessibility} | BP: ${scores.bestPractices} | SEO: ${scores.seo}`
      );
      if (issues.length) {
        for (const issue of issues) {
          console.log(`   -> ${issue}`);
        }
      }
    }
  } finally {
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
