document.addEventListener("DOMContentLoaded", function () {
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
});
