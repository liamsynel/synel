import fs from 'fs';
import * as cheerio from 'cheerio';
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

const translations = { vi: {}, en: {} };
let keyCounter = 1;

for (const file of htmlFiles) {
  const filePath = path.join(process.cwd(), 'synel-website', file);
  if (!fs.existsSync(filePath)) continue;
  
  const html = fs.readFileSync(filePath, 'utf-8');
  const $ = cheerio.load(html, { decodeEntities: false });
  
  // Find all text nodes that don't have data-i18n yet
  const elements = $('h1, h2, h3, h4, h5, h6, p, span, a, button, li, label, th, td');
  
  elements.each((i, el) => {
    const $el = $(el);
    // Skip if it already has data-i18n
    if ($el.attr('data-i18n')) return;
    
    // Skip if it has children (we only want leaf nodes or nodes with simple text)
    // Actually, some nodes have <br> or <i> inside.
    // Let's just check if it has text and no block children
    const htmlContent = $el.html()?.trim();
    const textContent = $el.text().trim();
    
    if (!textContent) return;
    if ($el.children().length > 0 && $el.children('br, i, b, strong, span').length !== $el.children().length) return;
    
    // Skip script and style tags
    if (el.tagName === 'script' || el.tagName === 'style') return;
    
    // Skip if it's just a number or symbol
    if (/^[\d\s\W]+$/.test(textContent)) return;
    
    const key = `auto.${file.replace('.html', '')}.${keyCounter++}`;
    $el.attr('data-i18n', key);
    translations.vi[key] = htmlContent;
    translations.en[key] = textContent + ' (EN)'; // Placeholder
  });
  
  fs.writeFileSync(filePath, $.html());
}

fs.writeFileSync(path.join(process.cwd(), 'synel-website', 'extracted.json'), JSON.stringify(translations, null, 2));
console.log('Extraction complete.');
