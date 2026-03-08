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
    
    for (const [oldName, newName] of Object.entries(replacements)) {
        // Replace href="oldName" and href='oldName'
        const regex1 = new RegExp(`href="${oldName}"`, 'g');
        const regex2 = new RegExp(`href='${oldName}'`, 'g');
        // Also replace action="oldName" if any
        const regex3 = new RegExp(`action="${oldName}"`, 'g');
        
        content = content.replace(regex1, `href="${newName}"`);
        content = content.replace(regex2, `href='${newName}'`);
        content = content.replace(regex3, `action="${newName}"`);
        
        // Replace in JS window.location.href = 'oldName'
        const regex4 = new RegExp(`'${oldName}'`, 'g');
        const regex5 = new RegExp(`"${oldName}"`, 'g');
        content = content.replace(regex4, `'${newName}'`);
        content = content.replace(regex5, `"${newName}"`);
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
});
