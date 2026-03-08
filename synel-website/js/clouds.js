/* synel-website/js/clouds.js */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const cloudContainer = document.getElementById('cloud-container');
    if (!cloudContainer) return;

    const cloudPaths = [
        "M10,40 Q10,20 30,20 Q40,10 60,15 Q80,10 90,30 Q100,45 85,55 Q70,60 50,58 Q30,60 15,55 Q0,45 10,40 Z",
        "M20,50 Q20,30 40,30 Q50,20 70,25 Q90,20 100,40 Q110,55 95,65 Q80,70 60,68 Q40,70 25,65 Q10,55 20,50 Z",
        "M5,35 Q5,15 25,15 Q35,5 55,10 Q75,5 85,25 Q95,40 80,50 Q65,55 45,53 Q25,55 10,50 Q-5,40 5,35 Z"
    ];

    const clouds = [];
    const cloudCount = 12;

    // 1. Create Clouds
    for (let i = 0; i < cloudCount; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        
        const size = Math.random() * 300 + 200;
        const x = Math.random() * 120 - 10; // -10% to 110%
        const y = 70 + Math.random() * 30; // Start at bottom 70-100%
        
        cloud.style.width = `${size}px`;
        cloud.style.height = `${size * 0.6}px`;
        cloud.style.left = `${x}%`;
        cloud.style.top = `${y}%`;
        
        const path = cloudPaths[Math.floor(Math.random() * cloudPaths.length)];
        cloud.innerHTML = `
            <svg viewBox="0 0 120 80" preserveAspectRatio="none">
                <path d="${path}" fill="white" />
            </svg>
        `;
        
        cloudContainer.appendChild(cloud);
        clouds.push(cloud);

        // Initial fade in
        gsap.to(cloud, { opacity: 0.6, duration: 1, delay: Math.random() * 0.5 });
    }

    // 2. Cloud Scroll Animation (Fly Up)
    clouds.forEach((cloud, index) => {
        const speed = 1 + Math.random() * 1.5;
        const xOffset = (Math.random() - 0.5) * 200;
        
        gsap.to(cloud, {
            y: -window.innerHeight * 2,
            x: xOffset,
            opacity: 0,
            scale: 2,
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "800px top", // Fly away within the first 800px of scroll
                scrub: speed,
            }
        });
    });

    // 3. Content Reveal Animations
    
    // Ensure cloud container is hidden after fly-away to prevent any potential blocking
    ScrollTrigger.create({
        trigger: "body",
        start: "800px top",
        onEnter: () => {
            gsap.to(cloudContainer, { opacity: 0, duration: 0.5, onComplete: () => {
                cloudContainer.style.display = 'none';
                if (typeof AOS !== 'undefined') AOS.refresh();
            }});
        },
        onEnterBack: () => {
            cloudContainer.style.display = 'block';
            gsap.to(cloudContainer, { opacity: 1, duration: 0.5 });
        }
    });

    // Hero Entrance (On Load, not scrubbed)
    const heroTl = gsap.timeline();
    heroTl.from(".badge", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" })
          .from(".hero-content h1", { y: 50, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
          .from(".hero-image", { scale: 0.8, opacity: 0, rotation: -5, duration: 1.2, ease: "power3.out" }, "-=0.8")
          .from(".hero-desc", { y: 20, opacity: 0, duration: 0.8 }, "-=0.8")
          .from(".stat-item", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8 }, "-=0.6")
          .from(".hero-btns", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6");

    // Stage 3: Services (Reveal as they enter viewport)
    gsap.utils.toArray(".section-header").forEach(header => {
        gsap.from(header, {
            y: 30,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: header,
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Refresh ScrollTrigger after all animations are set
    ScrollTrigger.refresh();

    // Also refresh on window load to handle images
    window.addEventListener('load', () => {
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 200);
    });
});
