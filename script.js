console.log("Script.js: Loaded");

function init() {
    console.log("Script.js: Init started");

    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => setTimeout(() => preloader.classList.add('loaded'), 600));
        setTimeout(() => preloader.classList.add('loaded'), 2500);
    }

    // Scroll Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            scrollProgress.style.width = (scrollTop / scrollHeight) * 100 + '%';
        });
    }

    // Hero Reveal
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) setTimeout(() => heroContent.classList.add('is-loaded'), 300);

    // Mobile Menu
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const nav = document.querySelector('.nav-links');
            if (nav) {
                const isOpen = nav.classList.toggle('active');
                nav.style.cssText = isOpen ? 'display:flex;position:fixed;top:90px;left:0;right:0;background:#fff;flex-direction:column;padding:2rem;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:999;' : '';
            }
        });
    }

    // Scroll Animations
    const elements = document.querySelectorAll('.section-title, .feature-card, .testimonial-card, .gallery-item, .timeline-item, .day-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('is-visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -80px 0px" });
    elements.forEach(el => { el.classList.add('animate-on-scroll'); observer.observe(el); });

    // --- Google Analytics Logic ---
    function loadGoogleAnalytics() {
        if (window.gaLoaded) return; // Prevent double loading

        console.log("Script.js: Initializing Google Analytics...");
        const validId = 'G-GJW14BJZKP'; // Real ID

        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${validId}`;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', validId);

        window.gaLoaded = true;
        console.log("Script.js: Google Analytics Loaded");
    }

    // --- Cookie Consent Banner Logic ---
    console.log("Script.js: Checking cookie consent...");
    const cookieConsent = localStorage.getItem('st_georges_cookie_consent');

    // Case 1: Already accepted
    if (cookieConsent === 'true') {
        loadGoogleAnalytics();
    }

    // Case 2: No choice made yet (Show Banner)
    if (!cookieConsent) {
        // Create Banner HTML
        const banner = document.createElement('div');
        banner.id = 'cookie-banner';
        banner.innerHTML = `
            <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
                <p style="margin:0; padding-right:1rem;">We use cookies to improve your experience. <a href="privacy.html" style="text-decoration: underline; color:inherit;">Learn More</a></p>
                <div class="cookie-btn-group" style="flex-shrink:0;">
                    <button id="decline-cookies" class="btn btn-outline" style="padding: 0.6rem 1.2rem; font-size: 0.9rem; color: inherit; border-color: currentColor; margin-right:0.5rem; background:transparent;">Decline</button>
                    <button id="accept-cookies" class="btn btn-primary" style="padding: 0.6rem 1.2rem; font-size: 0.9rem;">Accept</button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);

        // Show banner after a slight delay for smooth entry
        setTimeout(() => {
            banner.classList.add('show');
        }, 1000);

        // Handle Accept Click
        const acceptBtn = document.getElementById('accept-cookies');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', () => {
                console.log("Script.js: Consent ACCEPTED");
                localStorage.setItem('st_georges_cookie_consent', 'true');
                loadGoogleAnalytics(); // Trigger GA load
                banner.classList.remove('show');
                setTimeout(() => banner.remove(), 600);
            });
        }

        // Handle Decline Click
        const declineBtn = document.getElementById('decline-cookies');
        if (declineBtn) {
            declineBtn.addEventListener('click', () => {
                console.log("Script.js: Consent DECLINED");
                localStorage.setItem('st_georges_cookie_consent', 'false');
                banner.classList.remove('show');
                setTimeout(() => banner.remove(), 600);
            });
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
