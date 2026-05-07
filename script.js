document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatableElements = document.querySelectorAll('.fade-in, .slide-up, .reveal-text');
    animatableElements.forEach(el => observer.observe(el));

    // Floating CTA visibility based on scroll position
    const floatingCta = document.getElementById('floating-cta');
    const heroSection = document.getElementById('hero');

    window.addEventListener('scroll', () => {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        
        // Show CTA when user scrolls past the hero section
        if (heroBottom < 0) {
            floatingCta.classList.add('visible');
        } else {
            floatingCta.classList.remove('visible');
        }
    });

    // Parallax effect on scroll for background elements
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Particles movement
        const particles = document.getElementById('particles');
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});
