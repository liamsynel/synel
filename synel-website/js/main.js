/* synel-website/js/main.js */
document.addEventListener('DOMContentLoaded', () => {
    // 0. Preloader & Dark Mode Initialization
    const preloader = document.getElementById('preloader');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // Preloader fade out
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                    // Refresh AOS after preloader is gone
                    if (typeof AOS !== 'undefined') {
                        AOS.refresh();
                    }
                }, 500);
            }
        }, 500);
    });

    // Dark Mode Logic
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark' && darkModeToggle) {
            darkModeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
        }
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            let theme = 'light';
            const icon = darkModeToggle.querySelector('i');
            
            if (body.getAttribute('data-theme') !== 'dark') {
                body.setAttribute('data-theme', 'dark');
                theme = 'dark';
                icon.classList.replace('fa-moon', 'fa-sun');
            } else {
                body.removeAttribute('data-theme');
                icon.classList.replace('fa-sun', 'fa-moon');
            }
            
            localStorage.setItem('theme', theme);
        });
    }

    // 1. Navbar Scroll Effect
    const header = document.querySelector('.header');
    const backToTop = document.getElementById('back-to-top');
    
    // Custom Cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const hoverElements = document.querySelectorAll('a, button, .service-card, .portfolio-card, .mobile-toggle');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        if (window.scrollY > 300) {
            if(backToTop) backToTop.classList.add('show');
        } else {
            if(backToTop) backToTop.classList.remove('show');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Typed.js Initialization (if element exists)
    const typedElement = document.querySelector('.typed-text');
    if (typedElement && typeof Typed !== 'undefined') {
        new Typed('.typed-text', {
            strings: ['Chuẩn SEO', 'Tốc độ cao', 'Hiệu ứng đẹp', 'Thân thiện Google'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    // 4. Counter Animation
    const counters = document.querySelectorAll('.counter-number');
    let hasCounted = false;
    
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };

    // Intersection Observer for Counters and Skills
    const observerOptions = {
        threshold: 0.5
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Counters
                if (entry.target.classList.contains('counter-section') && !hasCounted) {
                    animateCounters();
                    hasCounted = true;
                }
                
                // Skills Progress Bars
                if (entry.target.classList.contains('skills-section')) {
                    const progressBars = document.querySelectorAll('.skill-progress');
                    progressBars.forEach(bar => {
                        const width = bar.getAttribute('data-width');
                        bar.style.width = width + '%';
                    });
                }
            }
        });
    }, observerOptions);

    const counterSection = document.querySelector('.counter-section');
    if (counterSection) sectionObserver.observe(counterSection);
    
    const skillsSection = document.querySelector('.skills-section');
    if (skillsSection) sectionObserver.observe(skillsSection);

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 6. Portfolio Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 7. Back to Top
    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 8. Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
        
        // Refresh AOS after a delay to account for dynamic content and clouds
        window.addEventListener('load', () => {
            setTimeout(() => {
                AOS.refresh();
            }, 1000);
        });
    }

    // 8.1 Initialize Vanilla Tilt
    if (typeof VanillaTilt !== 'undefined' && window.innerWidth > 991) {
        VanillaTilt.init(document.querySelectorAll(".service-card, .portfolio-card, .hero-img-wrapper"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }

    // 8.2 GSAP Animations (Handled by clouds.js for scroll-based reveal)
    /*
    if (typeof gsap !== 'undefined') {
        gsap.from(".hero-content h1", {
            duration: 1.5,
            y: 50,
            opacity: 0,
            ease: "power4.out",
            delay: 0.2
        });
        
        gsap.from(".hero-content p", {
            duration: 1.5,
            y: 30,
            opacity: 0,
            ease: "power4.out",
            delay: 0.4
        });

        gsap.from(".hero-btns", {
            duration: 1.5,
            y: 20,
            opacity: 0,
            ease: "power4.out",
            delay: 0.6
        });
    }
    */

    // Parallax effect for hero image
    if (typeof gsap !== 'undefined') {
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            const heroImg = document.querySelector('.hero-img-wrapper');
            if (heroImg) {
                heroImg.style.transform = `translateY(${scroll * 0.1}px)`;
            }
        });
    }

    // 9. Set Active Menu Item based on current page
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });

    // 10. FormSubmit AJAX Handler
    const forms = document.querySelectorAll('form[action^="https://formsubmit.co/"]');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Đang gửi...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            const actionUrl = form.action.includes('/ajax/') ? form.action : form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');

            fetch(actionUrl, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.text().then(text => {
                    try {
                        return JSON.parse(text);
                    } catch (e) {
                        // If response is OK but not JSON (e.g. activation page), consider it success
                        return { success: true, message: "OK" };
                    }
                });
            })
            .then(data => {
                if(data.success || data.success === "true") {
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.innerText = 'Đã gửi thành công';
                    successMsg.style.color = '#155724';
                    successMsg.style.backgroundColor = '#d4edda';
                    successMsg.style.border = '1px solid #c3e6cb';
                    successMsg.style.padding = '10px';
                    successMsg.style.marginTop = '15px';
                    successMsg.style.borderRadius = '5px';
                    successMsg.style.textAlign = 'center';
                    successMsg.style.fontWeight = '500';
                    successMsg.style.fontSize = '0.95rem';
                    
                    if (form.classList.contains('newsletter-form')) {
                        successMsg.style.maxWidth = '500px';
                        successMsg.style.margin = '15px auto 0';
                    }
                    
                    // Remove any existing success message
                    const existingMsg = form.nextElementSibling;
                    if (existingMsg && existingMsg.classList.contains('success-msg')) {
                        existingMsg.remove();
                    }
                    
                    successMsg.className = 'success-msg';
                    form.parentNode.insertBefore(successMsg, form.nextSibling);
                    form.reset();
                    
                    setTimeout(() => {
                        successMsg.style.opacity = '0';
                        successMsg.style.transition = 'opacity 0.5s ease';
                        setTimeout(() => successMsg.remove(), 500);
                    }, 5000);
                } else {
                    alert('Có lỗi xảy ra, vui lòng thử lại sau.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Có lỗi xảy ra, vui lòng thử lại sau.');
            })
            .finally(() => {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    });
});
