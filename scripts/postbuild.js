import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

if (fs.existsSync(distDir)) {
  const indexHtml = path.join(distDir, 'index.html');
  if (fs.existsSync(indexHtml)) {
    const htmlContent = fs.readFileSync(indexHtml, 'utf-8');

    // 1. 404 fallback for GitHub Pages SPA routing
    fs.writeFileSync(path.join(distDir, '404.html'), htmlContent);

    // 2. Direct .html files (serves HTTP 200 on GitHub Pages for /editor.html and /contact.html)
    fs.writeFileSync(path.join(distDir, 'editor.html'), htmlContent);
    fs.writeFileSync(path.join(distDir, 'contact.html'), htmlContent);

    // 3. Directory index files (serves HTTP 200 on GitHub Pages for clean /editor and /contact)
    const editorDir = path.join(distDir, 'editor');
    if (!fs.existsSync(editorDir)) fs.mkdirSync(editorDir, { recursive: true });
    fs.writeFileSync(path.join(editorDir, 'index.html'), htmlContent);

    const contactDir = path.join(distDir, 'contact');
    if (!fs.existsSync(contactDir)) fs.mkdirSync(contactDir, { recursive: true });
    fs.writeFileSync(path.join(contactDir, 'index.html'), htmlContent);

    console.log('✓ Post-build static routing generated:');
    console.log('  - dist/404.html');
    console.log('  - dist/editor.html');
    console.log('  - dist/contact.html');
    console.log('  - dist/editor/index.html');
    console.log('  - dist/contact/index.html');
  }
}
