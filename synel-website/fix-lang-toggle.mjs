import fs from 'fs';
import path from 'path';

const htmlFiles = [
  'trang-chu.html',
  'gioi-thieu.html',
  'dich-vu.html',
  'dich-vu-thiet-ke-website.html',
  'dich-vu-seo.html',
  'du-an.html',
  'chi-tiet-du-an.html',
  'bai-viet.html',
  'chi-tiet-bai-viet.html',
  'lien-he.html'
];

for (const file of htmlFiles) {
  const filePath = path.join(process.cwd(), 'synel-website', file);
  if (!fs.existsSync(filePath)) continue;
  
  let html = fs.readFileSync(filePath, 'utf-8');
  html = html.replace(/<button id="lang-toggle" class="lang-btn" aria-label="Toggle Language" data-i18n="[^"]*">/g, '<button id="lang-toggle" class="lang-btn" aria-label="Toggle Language">');
  
  fs.writeFileSync(filePath, html);
}
console.log('Fixed lang-toggle buttons.');
