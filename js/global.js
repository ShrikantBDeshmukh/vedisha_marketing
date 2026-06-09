document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance: Stop observing once element is visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to various components
    const elementsToAnimate = document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up');

    if (prefersReducedMotion) {
        // If reduced motion is preferred, show all elements immediately
        elementsToAnimate.forEach(el => el.classList.add('is-visible'));
    } else {
        elementsToAnimate.forEach((el, index) => {
            if (!el.classList.contains('fade-up')) {
                el.classList.add('fade-up');
            }
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(el);
        });
    }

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

    // 3. Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        // Accessibility: Skip if user prefers reduced motion
        if (prefersReducedMotion) return;

        const progressContainer = document.createElement('div');
        // Layout: Use fixed positioning
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform: scaleX for GPU acceleration and set will-change
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0d9488); transform: scaleX(0); transform-origin: left; will-change: transform;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let clientHeight = 0;
        let ticking = false;

        const updateLayout = () => {
            scrollHeight = document.documentElement.scrollHeight;
            clientHeight = document.documentElement.clientHeight;
        };

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = scrollHeight - clientHeight;
            const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

            // Limit to 3 decimal places for performance
            progressBar.style.transform = `scaleX(${progress.toFixed(3)})`;
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(updateProgress);
                ticking = true;
            }
        };

        // Cache layout values
        updateLayout();
        window.addEventListener('resize', updateLayout, { passive: true });
        window.addEventListener('orientationchange', updateLayout, { passive: true });
        window.addEventListener('load', updateLayout, { passive: true });

        window.addEventListener('scroll', onScroll, { passive: true });
    };
    injectProgressBar();

});
