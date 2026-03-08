/**
 * Synel CMS - Frontend Sync Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    loadDynamicContent();
});

function loadDynamicContent() {
    const savedData = localStorage.getItem('synel_site_data');
    if (!savedData) return;

    const siteData = JSON.parse(savedData);

    // Apply UX Settings
    if (siteData.uxSettings) {
        document.documentElement.style.setProperty('--primary-color', siteData.uxSettings.primaryColor);
        document.documentElement.style.setProperty('--bg-color', siteData.uxSettings.bgColor);
        document.documentElement.style.setProperty('--font-main', siteData.uxSettings.fontFamily);
        document.documentElement.style.setProperty('--border-radius', siteData.uxSettings.borderRadius + 'px');
    }

    // Update Hero Section
    const heroTitle = document.querySelector('.hero-content h1');
    const heroDesc = document.querySelector('.hero-content p');
    const heroCta = document.querySelector('.hero-btns .btn-primary');

    if (heroTitle && siteData.homepage.heroTitle) {
        heroTitle.textContent = siteData.homepage.heroTitle;
    }
    if (heroDesc && siteData.homepage.heroDesc) {
        heroDesc.textContent = siteData.homepage.heroDesc;
    }
    if (heroCta && siteData.homepage.heroCta) {
        heroCta.textContent = siteData.homepage.heroCta;
    }

    // Update Services (if on index or services page)
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid && siteData.services) {
        servicesGrid.innerHTML = '';
        siteData.services.sort((a, b) => a.order - b.order).forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.setAttribute('data-aos', 'fade-up');
            card.innerHTML = `
                <div class="service-icon"><i class="fas fa-${service.icon}"></i></div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-desc">${service.desc}</p>
                <a href="#" class="service-link">Tìm hiểu thêm <i class="fas fa-arrow-right"></i></a>
            `;
            servicesGrid.appendChild(card);
        });
    }

    // Update Portfolio
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (portfolioGrid && siteData.portfolio) {
        portfolioGrid.innerHTML = '';
        siteData.portfolio.sort((a, b) => a.order - b.order).forEach(proj => {
            const card = document.createElement('div');
            card.className = 'portfolio-card';
            card.setAttribute('data-aos', 'fade-up');
            card.innerHTML = `
                <div class="portfolio-img">
                    <img src="https://picsum.photos/seed/${proj.id}/600/400" alt="${proj.title}" loading="lazy">
                    <div class="portfolio-overlay">
                        <a href="#" class="btn-view"><i class="fas fa-link"></i></a>
                    </div>
                </div>
                <div class="portfolio-info">
                    <div class="portfolio-tags">
                        ${proj.tags.map(t => `<span>${t}</span>`).join('')}
                    </div>
                    <h3>${proj.title}</h3>
                    <p class="portfolio-result"><i class="fas fa-chart-line"></i> ${proj.result}</p>
                </div>
            `;
            portfolioGrid.appendChild(card);
        });
    }

    // Update Blog
    const blogGrid = document.querySelector('.blog-grid');
    if (blogGrid && siteData.blog) {
        blogGrid.innerHTML = '';
        siteData.blog.forEach(article => {
            const card = document.createElement('article');
            card.className = 'blog-card';
            card.setAttribute('data-aos', 'fade-up');
            card.innerHTML = `
                <div class="blog-img">
                    <img src="https://picsum.photos/seed/${article.id}/600/400" alt="${article.title}" loading="lazy">
                    <span class="blog-date">${article.date}</span>
                </div>
                <div class="blog-info">
                    <h3 class="blog-title"><a href="#">${article.title}</a></h3>
                    <p class="blog-excerpt">${article.desc}</p>
                    <a href="#" class="read-more">Đọc tiếp <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            blogGrid.appendChild(card);
        });
    }

    // Update Testimonials
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (testimonialsGrid && siteData.reviews) {
        testimonialsGrid.innerHTML = '';
        siteData.reviews.forEach(review => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.setAttribute('data-aos', 'fade-up');
            card.innerHTML = `
                <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
                <p class="testimonial-text">${review.content}</p>
                <div class="client-info">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=random" alt="${review.name}" class="client-img">
                    <div>
                        <h4 class="client-name">${review.name}</h4>
                        <span class="client-role">${review.company}</span>
                    </div>
                </div>
            `;
            testimonialsGrid.appendChild(card);
        });
    }

    // Update SEO Meta Tags
    if (siteData.seo) {
        if (siteData.seo.title) document.title = siteData.seo.title;
        
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && siteData.seo.description) {
            metaDesc.setAttribute('content', siteData.seo.description);
        }
        
        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords && siteData.seo.keywords) {
            metaKeywords.setAttribute('content', siteData.seo.keywords);
        }
    }
}
