/**
 * Synel CMS - Admin Logic
 */

// Configuration & State
const ADMIN_CREDENTIALS = {
    username: 'admin',
    passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918' // 'admin123' hashed with SHA256
};

let siteData = {
    homepage: {
        heroTitle: "Synel Agency - Giải pháp tăng trưởng số",
        heroDesc: "Chúng tôi giúp doanh nghiệp của bạn bứt phá doanh thu thông qua các giải pháp thiết kế web và SEO chuyên nghiệp.",
        heroCta: "Bắt đầu ngay"
    },
    services: [
        { id: 's1', title: 'Thiết kế Website', icon: 'laptop-code', desc: 'Website chuẩn SEO, tốc độ cao, giao diện độc quyền.', order: 0 },
        { id: 's2', title: 'SEO Tổng thể', icon: 'search-dollar', desc: 'Đưa website lên top Google bền vững, tăng traffic tự nhiên.', order: 1 },
        { id: 's3', title: 'Web Bán hàng', icon: 'shopping-cart', desc: 'Giải pháp thương mại điện tử tối ưu chuyển đổi.', order: 2 }
    ],
    portfolio: [
        { id: 'p1', title: 'Nhung Đà Lạt - Homestay', tags: ['Web du lịch', 'SEO'], result: 'Tăng 200% lượng đặt phòng', order: 0 },
        { id: 'p2', title: 'Nội thất LuxDesign', tags: ['Web nội thất'], result: 'Giao diện sang trọng, chuẩn UX', order: 1 },
        { id: 'p3', title: 'Phòng khám Đa khoa Việt', tags: ['Y tế', 'SEO'], result: 'Top 1 từ khóa chuyên ngành', order: 2 }
    ],
    seo: {
        title: "Synel Agency - Thiết kế web, SEO chuyên nghiệp",
        description: "Synel cung cấp dịch vụ thiết kế website chuẩn SEO, tốc độ cao và SEO tổng thể giúp doanh nghiệp tăng trưởng bền vững",
        keywords: "thiết kế web, SEO, thiết kế website, SEO tổng thể"
    },
    blog: [],
    reviews: [],
    uxSettings: {
        primaryColor: '#800020',
        bgColor: '#0a0a0a',
        fontFamily: "'Inter', sans-serif",
        borderRadius: '8'
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    initNavigation();
    initCharts();
    loadDataFromStorage();
    setupEventListeners();
});

// --- Authentication ---
function checkAuth() {
    const isLoggedIn = localStorage.getItem('synel_admin_logged_in');
    if (isLoggedIn === 'true') {
        showAdminUI();
    } else {
        showLoginUI();
    }
}

function showLoginUI() {
    document.getElementById('login-overlay').style.display = 'flex';
    document.getElementById('admin-main-ui').style.display = 'none';
}

function showAdminUI() {
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('admin-main-ui').style.display = 'flex';
    renderDashboard();
}

function handleLogin(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    
    // Simple SHA256 hashing using CryptoJS
    const passHash = CryptoJS.SHA256(pass).toString();
    
    if (user === ADMIN_CREDENTIALS.username && passHash === ADMIN_CREDENTIALS.passwordHash) {
        localStorage.setItem('synel_admin_logged_in', 'true');
        showAdminUI();
    } else {
        document.getElementById('login-error').textContent = 'Sai tên đăng nhập hoặc mật khẩu!';
    }
}

function handleLogout() {
    localStorage.removeItem('synel_admin_logged_in');
    location.reload();
}

// --- Navigation ---
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            switchTab(target);
            
            // Update active state
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // SEO Tabs
    const seoTabBtns = document.querySelectorAll('.seo-tab-btn');
    seoTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            document.querySelectorAll('.seo-tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            
            seoTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function switchTab(target) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(`section-${target}`);
    if (targetSection) {
        targetSection.classList.add('active');
        document.getElementById('page-title').textContent = getTabTitle(target);
        
        // Load specific tab data
        if (target === 'homepage') loadHomepageData();
        if (target === 'services') renderServicesList();
        if (target === 'portfolio') renderProjectsList();
        if (target === 'blog') renderBlogList();
        if (target === 'testimonials') renderReviewsList();
        if (target === 'ux-editor') renderUXSettings();
    }
}

function getTabTitle(id) {
    const titles = {
        dashboard: 'Bảng điều khiển',
        homepage: 'Quản lý Trang chủ',
        services: 'Quản lý Dịch vụ',
        portfolio: 'Quản lý Dự án',
        blog: 'Quản lý Bài viết',
        testimonials: 'Quản lý Đánh giá',
        'ux-editor': 'Tùy chỉnh Giao diện',
        faq: 'Quản lý FAQ',
        seo: 'SEO Dashboard',
        settings: 'Cài đặt hệ thống'
    };
    return titles[id] || 'Admin';
}

// --- Data Management ---
function loadDataFromStorage() {
    const savedData = localStorage.getItem('synel_site_data');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        siteData = { ...siteData, ...parsedData };
        
        // Ensure arrays exist
        if (!siteData.blog) siteData.blog = [];
        if (!siteData.reviews) siteData.reviews = [];
        if (!siteData.uxSettings) siteData.uxSettings = { primaryColor: '#800020', bgColor: '#0a0a0a', fontFamily: "'Inter', sans-serif", borderRadius: '8' };
    }
}

function saveDataToStorage() {
    // Collect data from forms
    if (document.getElementById('section-homepage').classList.contains('active')) {
        siteData.homepage.heroTitle = document.getElementById('hero-title').value;
        siteData.homepage.heroDesc = document.getElementById('hero-desc').value;
        siteData.homepage.heroCta = document.getElementById('hero-cta').value;
    }
    
    localStorage.setItem('synel_site_data', JSON.stringify(siteData));
    alert('Đã lưu và xuất bản thành công!');
}

function loadHomepageData() {
    document.getElementById('hero-title').value = siteData.homepage.heroTitle;
    document.getElementById('hero-desc').value = siteData.homepage.heroDesc;
    document.getElementById('hero-cta').value = siteData.homepage.heroCta;
}

function renderServicesList() {
    const list = document.getElementById('services-list');
    list.innerHTML = '';
    
    siteData.services.sort((a, b) => a.order - b.order).forEach(service => {
        const item = document.createElement('div');
        item.className = 'admin-card service-item-admin';
        item.innerHTML = `
            <div class="item-drag-handle"><i class="fas fa-grip-vertical"></i></div>
            <div class="item-content">
                <strong>${service.title}</strong>
                <p>${service.desc}</p>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editService('${service.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-delete" onclick="deleteService('${service.id}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });

    // Init Sortable
    new Sortable(list, {
        handle: '.item-drag-handle',
        animation: 150,
        onEnd: function() {
            // Update orders
            const items = list.querySelectorAll('.service-item-admin');
            // Logic to update siteData.services order based on DOM position
        }
    });
}

// --- Charts ---
function initCharts() {
    const trafficCtx = document.getElementById('trafficChart').getContext('2d');
    new Chart(trafficCtx, {
        type: 'line',
        data: {
            labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
            datasets: [{
                label: 'Lượt truy cập',
                data: [120, 190, 150, 210, 180, 250, 230],
                borderColor: '#800020',
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(128, 0, 32, 0.1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    const sourceCtx = document.getElementById('sourceChart').getContext('2d');
    new Chart(sourceCtx, {
        type: 'doughnut',
        data: {
            labels: ['Organic', 'Direct', 'Social', 'Referral'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#800020', '#a52a2a', '#5c0017', '#e0e0e0']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// --- UX Editor Logic ---
function renderUXSettings() {
    document.getElementById('ux-primary-color').value = siteData.uxSettings.primaryColor;
    document.getElementById('ux-bg-color').value = siteData.uxSettings.bgColor;
    document.getElementById('ux-font-family').value = siteData.uxSettings.fontFamily;
    document.getElementById('ux-border-radius').value = siteData.uxSettings.borderRadius;
    document.getElementById('ux-border-radius-val').textContent = siteData.uxSettings.borderRadius + 'px';
    
    document.getElementById('ux-border-radius').addEventListener('input', function() {
        document.getElementById('ux-border-radius-val').textContent = this.value + 'px';
    });
}

function saveUXSettings() {
    siteData.uxSettings.primaryColor = document.getElementById('ux-primary-color').value;
    siteData.uxSettings.bgColor = document.getElementById('ux-bg-color').value;
    siteData.uxSettings.fontFamily = document.getElementById('ux-font-family').value;
    siteData.uxSettings.borderRadius = document.getElementById('ux-border-radius').value;
    
    localStorage.setItem('synel_site_data', JSON.stringify(siteData));
    alert('Đã lưu cấu hình giao diện!');
}

// --- Real SEO Scanner ---
async function scanRealSEO() {
    const resultsContainer = document.getElementById('real-seo-results');
    resultsContainer.innerHTML = '<p style="text-align:center;"><i class="fas fa-spinner fa-spin"></i> Đang quét mã nguồn...</p>';
    
    try {
        // Fetch the actual index.html
        const response = await fetch('index.html');
        const htmlText = await response.text();
        
        // Parse HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
        
        let resultsHTML = '';
        
        // Check Title
        const title = doc.querySelector('title');
        if (title) {
            const len = title.textContent.length;
            if (len >= 50 && len <= 60) {
                resultsHTML += createCheckItem('success', 'Thẻ Title', `Độ dài hoàn hảo (${len} ký tự): ${title.textContent}`);
            } else {
                resultsHTML += createCheckItem('warning', 'Thẻ Title', `Độ dài chưa tối ưu (${len} ký tự). Nên từ 50-60 ký tự.`);
            }
        } else {
            resultsHTML += createCheckItem('error', 'Thẻ Title', 'Không tìm thấy thẻ Title!');
        }
        
        // Check Meta Description
        const metaDesc = doc.querySelector('meta[name="description"]');
        if (metaDesc) {
            const len = metaDesc.getAttribute('content').length;
            if (len >= 150 && len <= 160) {
                resultsHTML += createCheckItem('success', 'Meta Description', `Độ dài hoàn hảo (${len} ký tự).`);
            } else {
                resultsHTML += createCheckItem('warning', 'Meta Description', `Độ dài chưa tối ưu (${len} ký tự). Nên từ 150-160 ký tự.`);
            }
        } else {
            resultsHTML += createCheckItem('error', 'Meta Description', 'Không tìm thấy thẻ Meta Description!');
        }
        
        // Check H1
        const h1s = doc.querySelectorAll('h1');
        if (h1s.length === 1) {
            resultsHTML += createCheckItem('success', 'Thẻ H1', `Có duy nhất 1 thẻ H1: "${h1s[0].textContent}"`);
        } else if (h1s.length === 0) {
            resultsHTML += createCheckItem('error', 'Thẻ H1', 'Trang không có thẻ H1 nào!');
        } else {
            resultsHTML += createCheckItem('error', 'Thẻ H1', `Trang có quá nhiều thẻ H1 (${h1s.length} thẻ). Chỉ nên có 1 thẻ H1.`);
        }
        
        // Check Images Alt
        const images = doc.querySelectorAll('img');
        let missingAlt = 0;
        images.forEach(img => {
            if (!img.getAttribute('alt')) missingAlt++;
        });
        
        if (missingAlt === 0) {
            resultsHTML += createCheckItem('success', 'Thẻ Alt Ảnh', `Tất cả ${images.length} ảnh đều có thẻ alt.`);
        } else {
            resultsHTML += createCheckItem('error', 'Thẻ Alt Ảnh', `Có ${missingAlt}/${images.length} ảnh thiếu thẻ alt.`);
        }
        
        resultsContainer.innerHTML = resultsHTML;
        
    } catch (error) {
        resultsContainer.innerHTML = '<p style="color:red; text-align:center;">Lỗi khi quét trang: ' + error.message + '</p>';
    }
}

function createCheckItem(type, title, desc) {
    let icon = '';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-circle';
    if (type === 'error') icon = 'fa-times-circle';
    
    return `
        <div class="check-item ${type}">
            <i class="fas ${icon}"></i>
            <div class="check-info">
                <h5>${title}</h5>
                <p>${desc}</p>
            </div>
        </div>
    `;
}

// --- Services & Portfolio Logic ---
function addService() {
    openModal('Thêm dịch vụ mới', `
        <div class="form-group">
            <label>Tiêu đề dịch vụ</label>
            <input type="text" id="modal-service-title">
        </div>
        <div class="form-group">
            <label>Icon (FontAwesome class)</label>
            <input type="text" id="modal-service-icon" placeholder="laptop-code">
        </div>
        <div class="form-group">
            <label>Mô tả</label>
            <textarea id="modal-service-desc"></textarea>
        </div>
    `, () => {
        const title = document.getElementById('modal-service-title').value;
        const icon = document.getElementById('modal-service-icon').value;
        const desc = document.getElementById('modal-service-desc').value;
        
        const newService = {
            id: 's' + Date.now(),
            title,
            icon,
            desc,
            order: siteData.services.length
        };
        
        siteData.services.push(newService);
        renderServicesList();
        closeModal();
    });
}

function editService(id) {
    const service = siteData.services.find(s => s.id === id);
    if (!service) return;

    openModal('Chỉnh sửa dịch vụ', `
        <div class="form-group">
            <label>Tiêu đề dịch vụ</label>
            <input type="text" id="modal-service-title" value="${service.title}">
        </div>
        <div class="form-group">
            <label>Icon (FontAwesome class)</label>
            <input type="text" id="modal-service-icon" value="${service.icon}">
        </div>
        <div class="form-group">
            <label>Mô tả</label>
            <textarea id="modal-service-desc">${service.desc}</textarea>
        </div>
    `, () => {
        service.title = document.getElementById('modal-service-title').value;
        service.icon = document.getElementById('modal-service-icon').value;
        service.desc = document.getElementById('modal-service-desc').value;
        
        renderServicesList();
        closeModal();
    });
}

function deleteService(id) {
    if (confirm('Bạn có chắc chắn muốn xóa dịch vụ này?')) {
        siteData.services = siteData.services.filter(s => s.id !== id);
        renderServicesList();
    }
}

function renderProjectsList() {
    const list = document.getElementById('projects-list');
    list.innerHTML = '';
    
    if (!siteData.portfolio) siteData.portfolio = [];
    siteData.portfolio.sort((a, b) => a.order - b.order).forEach(proj => {
        const item = document.createElement('div');
        item.className = 'admin-card service-item-admin';
        item.innerHTML = `
            <div class="item-drag-handle"><i class="fas fa-grip-vertical"></i></div>
            <div class="item-content">
                <strong>${proj.title}</strong>
                <p>${proj.tags.join(', ')} - ${proj.result}</p>
            </div>
            <div class="item-actions">
                <button class="btn-delete" onclick="deleteProject('${proj.id}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

function addProject() {
    openModal('Thêm dự án mới', `
        <div class="form-group">
            <label>Tên dự án</label>
            <input type="text" id="modal-proj-title">
        </div>
        <div class="form-group">
            <label>Tags (cách nhau bằng dấu phẩy)</label>
            <input type="text" id="modal-proj-tags" placeholder="Web du lịch, SEO">
        </div>
        <div class="form-group">
            <label>Kết quả đạt được</label>
            <input type="text" id="modal-proj-result" placeholder="Tăng 200% traffic">
        </div>
    `, () => {
        const title = document.getElementById('modal-proj-title').value;
        const tags = document.getElementById('modal-proj-tags').value.split(',').map(t => t.trim());
        const result = document.getElementById('modal-proj-result').value;
        
        siteData.portfolio.push({
            id: 'p' + Date.now(),
            title, tags, result,
            order: siteData.portfolio.length
        });
        renderProjectsList();
        closeModal();
    });
}

function deleteProject(id) {
    if (confirm('Xóa dự án này?')) {
        siteData.portfolio = siteData.portfolio.filter(p => p.id !== id);
        renderProjectsList();
    }
}

function renderBlogList() {
    const list = document.getElementById('blog-list');
    list.innerHTML = '';
    
    if (!siteData.blog || siteData.blog.length === 0) {
        list.innerHTML = '<p style="padding: 20px; text-align: center; color: #888;">Chưa có bài viết nào.</p>';
        return;
    }
    
    siteData.blog.forEach(article => {
        const item = document.createElement('div');
        item.className = 'admin-card service-item-admin';
        item.innerHTML = `
            <div class="item-content">
                <strong>${article.title}</strong>
                <p>${article.date}</p>
            </div>
            <div class="item-actions">
                <button class="btn-delete" onclick="deleteArticle('${article.id}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

function addArticle() {
    openModal('Thêm bài viết mới', `
        <div class="form-group">
            <label>Tiêu đề bài viết</label>
            <input type="text" id="modal-blog-title">
        </div>
        <div class="form-group">
            <label>Nội dung tóm tắt</label>
            <textarea id="modal-blog-desc"></textarea>
        </div>
    `, () => {
        const title = document.getElementById('modal-blog-title').value;
        const desc = document.getElementById('modal-blog-desc').value;
        const date = new Date().toLocaleDateString('vi-VN');
        
        siteData.blog.push({
            id: 'b' + Date.now(),
            title, desc, date
        });
        renderBlogList();
        closeModal();
    });
}

function deleteArticle(id) {
    if (confirm('Xóa bài viết này?')) {
        siteData.blog = siteData.blog.filter(b => b.id !== id);
        renderBlogList();
    }
}

function renderReviewsList() {
    const list = document.getElementById('reviews-list');
    list.innerHTML = '';
    
    if (!siteData.reviews || siteData.reviews.length === 0) {
        list.innerHTML = '<p style="padding: 20px; text-align: center; color: #888;">Chưa có đánh giá nào.</p>';
        return;
    }
    
    siteData.reviews.forEach(review => {
        const item = document.createElement('div');
        item.className = 'admin-card service-item-admin';
        item.innerHTML = `
            <div class="item-content">
                <strong>${review.name} (${review.company})</strong>
                <p>"${review.content}"</p>
            </div>
            <div class="item-actions">
                <button class="btn-delete" onclick="deleteReview('${review.id}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

function addReview() {
    openModal('Thêm đánh giá', `
        <div class="form-group">
            <label>Tên khách hàng</label>
            <input type="text" id="modal-review-name">
        </div>
        <div class="form-group">
            <label>Công ty / Chức vụ</label>
            <input type="text" id="modal-review-company">
        </div>
        <div class="form-group">
            <label>Nội dung đánh giá</label>
            <textarea id="modal-review-content"></textarea>
        </div>
    `, () => {
        const name = document.getElementById('modal-review-name').value;
        const company = document.getElementById('modal-review-company').value;
        const content = document.getElementById('modal-review-content').value;
        
        siteData.reviews.push({
            id: 'r' + Date.now(),
            name, company, content
        });
        renderReviewsList();
        closeModal();
    });
}

function deleteReview(id) {
    if (confirm('Xóa đánh giá này?')) {
        siteData.reviews = siteData.reviews.filter(r => r.id !== id);
        renderReviewsList();
    }
}

// --- Modal System ---
function openModal(title, bodyHtml, onConfirm) {
    const modal = document.getElementById('modal-container');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    
    const confirmBtn = modal.querySelector('.btn-confirm');
    // Remove old listeners
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    newConfirmBtn.addEventListener('click', onConfirm);
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('modal-container').style.display = 'none';
}

// --- Event Listeners ---
function setupEventListeners() {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('btn-save-all').addEventListener('click', saveDataToStorage);
    
    document.getElementById('btn-preview').addEventListener('click', () => {
        window.open('index.html?preview=true', '_blank');
    });

    // Modal close
    document.querySelector('.close').addEventListener('click', closeModal);
    document.querySelector('.btn-cancel').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target == document.getElementById('modal-container')) closeModal();
    });
}

// --- Dashboard Rendering ---
function renderDashboard() {
    // Mock data update
    console.log('Dashboard rendered');
}
