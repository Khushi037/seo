import fs from 'node:fs';
import path from 'node:path';
import CleanCSS from 'clean-css';
import { minify as minifyJS } from 'terser';

const root = process.cwd();

async function run() {
  const cssPath = path.join(root, 'css', 'styles.css');
  const cssRaw = fs.readFileSync(cssPath, 'utf8');
  const cssResult = new CleanCSS({ level: 2 }).minify(cssRaw);
  if (cssResult.errors.length) {
    throw new Error('CSS minify errors: ' + cssResult.errors.join('; '));
  }
  fs.writeFileSync(path.join(root, 'css', 'styles.min.css'), cssResult.styles, 'utf8');
  console.log(`CSS minified: ${cssRaw.length}B -> ${cssResult.styles.length}B`);

  const jsFiles = ['main.js', 'blog-filter.js', 'quiz.js', 'contact.js'];
  for (const file of jsFiles) {
    const srcPath = path.join(root, 'js', file);
    const code = fs.readFileSync(srcPath, 'utf8');
    const out = await minifyJS(code, { compress: true, mangle: true });
    if (!out.code) throw new Error(`Failed to minify ${file}`);
    const outName = file.replace(/\.js$/, '.min.js');
    fs.writeFileSync(path.join(root, 'js', outName), out.code, 'utf8');
    console.log(`JS minified (${file}): ${code.length}B -> ${out.code.length}B`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
