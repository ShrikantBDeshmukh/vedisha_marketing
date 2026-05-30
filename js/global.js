document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    // PERFORMANCE: Use unobserve() after animation to reduce main thread overhead
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // PERFORMANCE: Stop observing once the element is visible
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

    // 3. Fluid Progress Bar (Reading Progress)
    // PERFORMANCE: Optimized using ResizeObserver, rAF, and GPU-accelerated transform
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // PERFORMANCE: Use transform: scaleX() instead of width to avoid layout reflows
        // PERFORMANCE: Use transform-origin: left to scale from the start
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0ea5e9); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s linear;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let clientHeight = 0;
        let isTicking = false;

        // PERFORMANCE: Cache layout values using ResizeObserver to avoid layout thrashing in scroll events
        const resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                scrollHeight = document.documentElement.scrollHeight;
                clientHeight = document.documentElement.clientHeight;
            }
        });
        resizeObserver.observe(document.documentElement);

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const limit = scrollHeight - clientHeight;
            if (limit > 0) {
                const progress = scrollTop / limit;
                // PERFORMANCE: Update transform which is a composite-only property
                progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
            }
            isTicking = false;
        };

        window.addEventListener('scroll', () => {
            if (!isTicking) {
                // PERFORMANCE: Use requestAnimationFrame to sync with browser refresh rate
                window.requestAnimationFrame(updateProgress);
                isTicking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
