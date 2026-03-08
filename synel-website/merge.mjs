import fs from 'fs';
import path from 'path';

const extractedPath = path.join(process.cwd(), 'synel-website', 'extracted.json');
const i18nPath = path.join(process.cwd(), 'synel-website', 'js', 'i18n.js');

const data = JSON.parse(fs.readFileSync(extractedPath, 'utf-8'));

let i18nContent = fs.readFileSync(i18nPath, 'utf-8');

const translationsMatch = i18nContent.match(/const translations = (\{[\s\S]*?\});\s*document\.addEventListener/);

let existingTranslations = { vi: {}, en: {} };
if (translationsMatch) {
  try {
    existingTranslations = new Function('return ' + translationsMatch[1])();
  } catch (e) {
    console.error('Failed to parse existing translations', e);
  }
}

const newTranslations = {
  vi: { ...existingTranslations.vi, ...data.vi },
  en: { ...existingTranslations.en, ...data.en }
};

const jsCode = `const translations = ${JSON.stringify(newTranslations, null, 4)};

document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('lang-toggle');
    const langText = langToggle ? langToggle.querySelector('.lang-text') : null;
    
    let currentLang = localStorage.getItem('lang') || 'vi';
    
    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else if (el.tagName === 'TITLE') {
                    document.title = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });
        
        if (langText) {
            langText.textContent = lang === 'vi' ? 'EN' : 'VI';
        }
        document.documentElement.lang = lang;
        localStorage.setItem('lang', lang);
    }
    
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'vi' ? 'en' : 'vi';
            updateLanguage(currentLang);
        });
    }
    
    // Initial load
    updateLanguage(currentLang);
});
`;

fs.writeFileSync(i18nPath, jsCode);
console.log('Merged successfully.');
