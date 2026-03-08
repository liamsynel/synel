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

let keyCounter = Object.keys(translations.vi).length + 1000;

for (const file of htmlFiles) {
  const filePath = path.join(process.cwd(), 'synel-website', file);
  if (!fs.existsSync(filePath)) continue;
  
  const html = fs.readFileSync(filePath, 'utf-8');
  const $ = cheerio.load(html, { decodeEntities: false });
  
  // Find inputs and textareas with placeholders
  const elements = $('input[placeholder], textarea[placeholder]');
  
  elements.each((i, el) => {
    const $el = $(el);
    if ($el.attr('data-i18n')) return;
    
    const placeholder = $el.attr('placeholder').trim();
    if (!placeholder) return;
    
    const key = `auto.placeholder.${file.replace('.html', '')}.${keyCounter++}`;
    $el.attr('data-i18n', key);
    translations.vi[key] = placeholder;
    translations.en[key] = placeholder; // We will translate this later
  });
  
  // Also let's find any text directly inside divs that we missed
  // This is tricky, maybe we just target specific missing things.
  // Let's also check <title>
  const title = $('title');
  if (title.length > 0 && !title.attr('data-i18n')) {
    const titleText = title.text().trim();
    if (titleText) {
       const key = `auto.title.${file.replace('.html', '')}.${keyCounter++}`;
       title.attr('data-i18n', key);
       translations.vi[key] = titleText;
       translations.en[key] = titleText;
    }
  }

  fs.writeFileSync(filePath, $.html());
}

fs.writeFileSync(extractedPath, JSON.stringify(translations, null, 2));
console.log('Placeholders extracted.');
