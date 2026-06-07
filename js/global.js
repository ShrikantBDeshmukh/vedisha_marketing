document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Motion UI: Intersection Observer for fade-up effects
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance: Stop observing once visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to various components
    const elementsToAnimate = document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up');
    elementsToAnimate.forEach((el, index) => {
        if (!prefersReducedMotion) {
            if (!el.classList.contains('fade-up')) {
                el.classList.add('fade-up');
            }
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(el);
        } else {
            // Respect reduced motion: show immediately
            el.classList.add('is-visible');
        }
    });

    // 2. Real-time Form Validation (if forms exist)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.checkValidity()) {
                    input.classList.remove('invalid');
                    input.classList.add('valid');
                } else {
                    input.classList.remove('valid');
                    input.classList.add('invalid');
                }
            });
        });
    });

    // 3. Fluid Progress Bar (Reading Progress) - Optimized for Performance
    const injectProgressBar = () => {
        if (prefersReducedMotion) return;

        const progressContainer = document.createElement('div');
        // Performance: Use fixed position and ensure it's above other elements
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform: scaleX(0) instead of width: 0% to avoid layout reflows
        // transform-origin: left ensures it grows from the left side
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0ea5e9); transform: scaleX(0); transform-origin: left; will-change: transform;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let ticking = false;
        let scrollHeight = 0;
        let clientHeight = 0;

        const updateLayoutValues = () => {
            scrollHeight = document.documentElement.scrollHeight;
            clientHeight = document.documentElement.clientHeight;
        };

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = scrollHeight - clientHeight;

            if (maxScroll > 0) {
                const progress = scrollTop / maxScroll;
                // Performance: scaleX is GPU accelerated and doesn't cause reflow
                progressBar.style.transform = `scaleX(${progress})`;
            }
            ticking = false;
        };

        // Initialize values
        updateLayoutValues();

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });

        // Performance: Cache layout values on resize instead of every scroll
        window.addEventListener('resize', updateLayoutValues, { passive: true });
        window.addEventListener('orientationchange', updateLayoutValues, { passive: true });
    };

    injectProgressBar();
});
