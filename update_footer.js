const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'synel-website');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html');

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add data-i18n to footer links
    content = content.replace(/<p class="footer-desc">([\s\S]*?)<\/p>/, '<p class="footer-desc" data-i18n="footer.desc">$1</p>');
    content = content.replace(/<h4 class="footer-title">Dịch vụ<\/h4>/g, '<h4 class="footer-title" data-i18n="footer.services">Dịch vụ</h4>');
    content = content.replace(/>Thiết kế Website<\/a>/g, ' data-i18n="footer.webDesign">Thiết kế Website</a>');
    content = content.replace(/>SEO Tổng thể<\/a>/g, ' data-i18n="footer.seo">SEO Tổng thể</a>');
    content = content.replace(/>Web Bán hàng<\/a>/g, ' data-i18n="footer.ecommerce">Web Bán hàng</a>');
    content = content.replace(/>Tối ưu Tốc độ<\/a>/g, ' data-i18n="footer.speed">Tối ưu Tốc độ</a>');
    content = content.replace(/>Bảo trì Website<\/a>/g, ' data-i18n="footer.maintenance">Bảo trì Website</a>');
    
    content = content.replace(/<h4 class="footer-title">Liên kết<\/h4>/g, '<h4 class="footer-title" data-i18n="footer.links">Liên kết</h4>');
    content = content.replace(/>Về chúng tôi<\/a>/g, ' data-i18n="footer.about">Về chúng tôi</a>');
    content = content.replace(/>Dự án đã làm<\/a>/g, ' data-i18n="footer.portfolio">Dự án đã làm</a>');
    content = content.replace(/>Tin tức & Blog<\/a>/g, ' data-i18n="footer.blog">Tin tức & Blog</a>');
    content = content.replace(/>Liên hệ tư vấn<\/a>/g, ' data-i18n="footer.contact">Liên hệ tư vấn</a>');
    
    content = content.replace(/<h4 class="footer-title">Liên hệ<\/h4>/g, '<h4 class="footer-title" data-i18n="footer.contactTitle">Liên hệ</h4>');
    content = content.replace(/<p><strong>Địa chỉ:<\/strong>/g, '<p><strong data-i18n="footer.address">Địa chỉ:</strong>');
    content = content.replace(/<p><strong>Điện thoại:<\/strong>/g, '<p><strong data-i18n="footer.phone">Điện thoại:</strong>');
    content = content.replace(/<p><strong>Email:<\/strong>/g, '<p><strong data-i18n="footer.email">Email:</strong>');
    
    content = content.replace(/<p class="copyright">([\s\S]*?)<\/p>/, '<p class="copyright" data-i18n="footer.copyright">$1</p>');
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated footer in ${file}`);
});
