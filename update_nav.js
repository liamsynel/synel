const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'synel-website');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html');

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add data-i18n to nav links
    content = content.replace(/>Trang chủ<\/a>/g, ' data-i18n="nav.home">Trang chủ</a>');
    content = content.replace(/>Giới thiệu<\/a>/g, ' data-i18n="nav.about">Giới thiệu</a>');
    content = content.replace(/>Dịch vụ<\/a>/g, ' data-i18n="nav.services">Dịch vụ</a>');
    content = content.replace(/>Dự án<\/a>/g, ' data-i18n="nav.portfolio">Dự án</a>');
    content = content.replace(/>Blog<\/a>/g, ' data-i18n="nav.blog">Blog</a>');
    content = content.replace(/>Liên hệ<\/a>/g, ' data-i18n="nav.contact">Liên hệ</a>');
    content = content.replace(/>Tư vấn<\/a>/g, ' data-i18n="nav.consult">Tư vấn</a>');
    
    // Add language switcher button
    const langSwitcher = `
            <li class="lang-switcher-li">
              <button id="lang-toggle" class="lang-btn" aria-label="Toggle Language">
                <span class="lang-text">EN</span>
              </button>
            </li>`;
            
    if (!content.includes('class="lang-switcher-li"')) {
        content = content.replace(/<li class="dark-mode-li">/, langSwitcher + '\n            <li class="dark-mode-li">');
    }
    
    // Add i18n.js script before closing body
    if (!content.includes('i18n.js')) {
        content = content.replace(/<\/body>/, '  <script src="js/i18n.js"></script>\n  </body>');
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated nav and scripts in ${file}`);
});
