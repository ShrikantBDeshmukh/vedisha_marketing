document.addEventListener('DOMContentLoaded', () => {
    'use strict';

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
                // Performance: unobserve after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to various components
    const elementsToAnimate = document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up');
    elementsToAnimate.forEach((el, index) => {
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

    // 3. Optimized Reading Progress Bar
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Use transform: scaleX(0) and transform-origin: left for GPU-accelerated width changes
        // will-change: transform hints the browser for optimization
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #3b82f6); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s linear;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let clientHeight = 0;
        let ticking = false;

        const updateMetrics = () => {
            scrollHeight = document.documentElement.scrollHeight;
            clientHeight = document.documentElement.clientHeight;
        };

        // Initial metrics
        updateMetrics();

        // Use ResizeObserver to cache height values, avoiding layout thrashing during scroll
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(updateMetrics);
            ro.observe(document.documentElement);
            ro.observe(document.body);
        } else {
            window.addEventListener('resize', updateMetrics, { passive: true });
        }

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = scrollHeight - clientHeight;
            const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

            progressBar.style.transform = `scaleX(${progress})`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Throttle with requestAnimationFrame for 60fps performance
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };

    // Only inject if it's a long page (optional, but good for UX)
    if (document.documentElement.scrollHeight > window.innerHeight * 1.5) {
        injectProgressBar();
    }

});
