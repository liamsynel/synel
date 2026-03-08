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

const extractedPath = path.join(process.cwd(), 'synel-website', 'extracted.json');
const translations = JSON.parse(fs.readFileSync(extractedPath, 'utf-8'));

let keyCounter = Object.keys(translations.vi).length + 2000;

for (const file of htmlFiles) {
  const filePath = path.join(process.cwd(), 'synel-website', file);
  if (!fs.existsSync(filePath)) continue;
  
  const html = fs.readFileSync(filePath, 'utf-8');
  const $ = cheerio.load(html, { decodeEntities: false });
  
  // Find divs that contain text directly
  const elements = $('div');
  
  elements.each((i, el) => {
    const $el = $(el);
    if ($el.attr('data-i18n')) return;
    
    // Check if it has direct text nodes that are not just whitespace
    let hasDirectText = false;
    let textContent = '';
    
    // We only want divs that are leaf nodes or only contain br/i/span etc
    if ($el.children().length > 0 && $el.children('br, i, b, strong, span').length !== $el.children().length) return;
    
    const htmlContent = $el.html()?.trim();
    textContent = $el.text().trim();
    
    if (!textContent) return;
    
    // Skip if it's just a number or symbol
    if (/^[\d\s\W]+$/.test(textContent)) return;
    
    const key = `auto.div.${file.replace('.html', '')}.${keyCounter++}`;
    $el.attr('data-i18n', key);
    translations.vi[key] = htmlContent;
    translations.en[key] = textContent; // Placeholder
  });

  fs.writeFileSync(filePath, $.html());
}

fs.writeFileSync(extractedPath, JSON.stringify(translations, null, 2));
console.log('Divs extracted.');
