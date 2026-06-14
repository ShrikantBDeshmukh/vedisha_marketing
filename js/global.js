document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance: Stop observing once visible to reduce main thread overhead
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to various components
    const elementsToAnimate = document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up');
    elementsToAnimate.forEach((el, index) => {
        if (prefersReducedMotion) {
            // Accessibility: Immediately show elements if user prefers reduced motion
            el.classList.add('is-visible');
            return;
        }

        if (!el.classList.contains('fade-up')) {
            el.classList.add('fade-up');
        }
        el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        observer.observe(el);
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

    // 3. Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';
        const progressBar = document.createElement('div');
        progressBar.style = 'width:0%; height:100%; background:var(--c-accent); transition: width 0.1s;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let lastScrollTop = 0;
        let ticking = false;
        let scrollHeightCache = 0;

        const updateCache = () => {
            scrollHeightCache = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        const updateProgressBar = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const progress = scrollHeightCache > 0 ? (scrollTop / scrollHeightCache) * 100 : 0;
            progressBar.style.width = `${progress}%`;
            ticking = false;
        };

        // Performance: Update layout dimensions only when necessary to avoid layout thrashing
        window.addEventListener('resize', updateCache, { passive: true });
        window.addEventListener('orientationchange', updateCache, { passive: true });
        window.addEventListener('load', updateCache, { passive: true });
        updateCache();

        window.addEventListener('scroll', () => {
            lastScrollTop = window.scrollY || document.documentElement.scrollTop;
            if (!ticking) {
                // Performance: Throttle scroll event using requestAnimationFrame (60fps)
                window.requestAnimationFrame(updateProgressBar);
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
