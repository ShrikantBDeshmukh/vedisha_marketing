document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    // Optimized: Added unobserve() to reduce main thread overhead after element is visible
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance optimization: stop observing once animation is triggered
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

    // 2. Real-time Form Validation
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

    // 3. High-Performance Reading Progress Bar
    // Optimized: Uses transform: scaleX() for GPU acceleration,
    // ResizeObserver for layout caching, and requestAnimationFrame for throttling.
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'reading-progress-container';
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:rgba(0,0,0,0.05); pointer-events:none;';

        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress-bar';
        // Use transform instead of width to avoid layout reflows
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0d9488); transform: scaleX(0); transform-origin: left; will-change: transform;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let clientHeight = 0;
        let ticking = false;

        const updateMetrics = () => {
            scrollHeight = document.documentElement.scrollHeight;
            clientHeight = document.documentElement.clientHeight;
        };

        // Cache layout values using ResizeObserver to avoid layout thrashing during scroll
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(updateMetrics);
            ro.observe(document.documentElement);
        } else {
            window.addEventListener('resize', updateMetrics, { passive: true });
        }
        updateMetrics();

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = scrollHeight - clientHeight;
            if (maxScroll > 0) {
                const progress = scrollTop / maxScroll;
                // scaleX is clamped between 0 and 1
                progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };

    if (document.body.classList.contains('home-page') || document.querySelector('article') || document.querySelector('.insight-content')) {
        injectProgressBar();
    }

});
