import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const heroSrc = 'C:\\Users\\Khushi\\.gemini\\antigravity\\brain\\ac4c605d-6e28-45c1-8ef3-7ada1a472c71\\hero_source_v2_1796366957614.jpg';
const phishingSrc = 'C:\\Users\\Khushi\\.gemini\\antigravity\\brain\\ac4c605d-6e28-45c1-8ef3-7ada1a472c71\\phishing_source_1796366934344.jpg';
const faviconSvg = path.join(root, 'images', 'favicon.svg');

function createIcoFromPng(pngBuffer, width = 32, height = 32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(width === 256 ? 0 : width, 0);
  entry.writeUInt8(height === 256 ? 0 : height, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuffer.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, pngBuffer]);
}

async function run() {
  // 1. Hero image (720x540 4:3)
  await sharp(heroSrc)
    .resize(720, 540, { fit: 'cover' })
    .webp({ quality: 82 })
    .toFile(path.join(root, 'images', 'cybersecurity-awareness-hero.webp'));

  await sharp(heroSrc)
    .resize(720, 540, { fit: 'cover' })
    .avif({ quality: 62 })
    .toFile(path.join(root, 'images', 'cybersecurity-awareness-hero.avif'));

  // 2. Open Graph & Twitter share image (1200x630 PNG)
  const ogOverlaySvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0B1F3A"/>
          <stop offset="100%" stop-color="#0F2D52"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect x="44" y="44" width="1112" height="542" rx="20" fill="none" stroke="#2DD4BF" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="76" y="102" width="170" height="36" rx="18" fill="#0F766E"/>
      <text x="161" y="126" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="16" font-weight="700">SHIELDWISE</text>
      <text x="76" y="218" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="50" font-weight="800">Cybersecurity Awareness</text>
      <text x="76" y="278" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="50" font-weight="800">for Everyday Online Safety</text>
      <text x="76" y="346" fill="#CBD5E1" font-family="system-ui, sans-serif" font-size="25">Practical threat guides, phishing protection,</text>
      <text x="76" y="382" fill="#CBD5E1" font-family="system-ui, sans-serif" font-size="25">best-practice checklists, and interactive quizzes.</text>
      <text x="76" y="520" fill="#5EEAD4" font-family="system-ui, sans-serif" font-size="22" font-weight="600">shieldwise-cyber.org</text>
    </svg>
  `);
  const heroThumb = await sharp(heroSrc).resize(440, 330, { fit: 'cover' }).png().toBuffer();
  await sharp(ogOverlaySvg)
    .composite([{ input: heroThumb, top: 150, left: 690 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'images', 'cybersecurity-awareness-og.png'));

  // 3. Phishing featured image (800x450 16:9)
  await sharp(phishingSrc)
    .resize(800, 450, { fit: 'cover' })
    .webp({ quality: 82 })
    .toFile(path.join(root, 'images', 'blog', 'how-to-spot-phishing-email.webp'));

  await sharp(phishingSrc)
    .resize(800, 450, { fit: 'cover' })
    .avif({ quality: 62 })
    .toFile(path.join(root, 'images', 'blog', 'how-to-spot-phishing-email.avif'));

  // 4. Convert educational SVG diagrams into WebP/AVIF as well for <picture> progressive enhancement
  const svgs = [
    'ransomware-321-backup-rule',
    'strong-password-vs-weak-password',
    'two-factor-authentication-flow',
    'public-wifi-safety-checklist',
    'deepfake-ai-scam-verification'
  ];
  for (const name of svgs) {
    const svgPath = path.join(root, 'images', 'blog', `${name}.svg`);
    await sharp(svgPath).webp({ quality: 84 }).toFile(path.join(root, 'images', 'blog', `${name}.webp`));
    await sharp(svgPath).avif({ quality: 64 }).toFile(path.join(root, 'images', 'blog', `${name}.avif`));
  }

  // 5. Favicons
  await sharp(faviconSvg).resize(16, 16).png().toFile(path.join(root, 'images', 'favicon-16x16.png'));
  const png32 = await sharp(faviconSvg).resize(32, 32).png().toBuffer();
  fs.writeFileSync(path.join(root, 'images', 'favicon-32x32.png'), png32);
  fs.writeFileSync(path.join(root, 'favicon.ico'), createIcoFromPng(png32, 32, 32));
  await sharp(faviconSvg).resize(180, 180).png().toFile(path.join(root, 'images', 'apple-touch-icon.png'));
  await sharp(faviconSvg).resize(192, 192).png().toFile(path.join(root, 'images', 'icon-192.png'));
  await sharp(faviconSvg).resize(512, 512).png().toFile(path.join(root, 'images', 'icon-512.png'));

  console.log('All images and favicons generated successfully.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
