const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'synel-website');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html');

const replacements = {
    'index.html': 'trang-chu.html',
    'about.html': 'gioi-thieu.html',
    'services.html': 'dich-vu.html',
    'service-seo.html': 'dich-vu-seo.html',
    'service-web.html': 'dich-vu-thiet-ke-website.html',
    'portfolio.html': 'du-an.html',
    'project-detail.html': 'chi-tiet-du-an.html',
    'blog.html': 'bai-viet.html',
    'single-post.html': 'chi-tiet-bai-viet.html',
    'contact.html': 'lien-he.html'
};

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Update canonical links
    for (const [oldName, newName] of Object.entries(replacements)) {
        const regex1 = new RegExp(`href="https://synel.vn/${oldName}"`, 'g');
        const regex2 = new RegExp(`content="https://synel.vn/${oldName}"`, 'g');
        
        content = content.replace(regex1, `href="https://synel.vn/${newName}"`);
        content = content.replace(regex2, `content="https://synel.vn/${newName}"`);
    }
    
    // Also if it's just https://synel.vn/ for trang-chu.html
    if (file === 'trang-chu.html') {
        content = content.replace(/href="https:\/\/synel\.vn\/"/g, 'href="https://synel.vn/trang-chu.html"');
        content = content.replace(/content="https:\/\/synel\.vn\/"/g, 'content="https://synel.vn/trang-chu.html"');
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated canonical links in ${file}`);
});
