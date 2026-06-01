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
                // Stop observing once visible to save resources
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

    // 3. Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';
        const progressBar = document.createElement('div');
        // Optimization: Use transform: scaleX() for GPU-accelerated rendering and will-change: transform to avoid layout reflows.
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transform:scaleX(0); transform-origin:left; will-change:transform;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let maxScroll = 0;
        let ticking = false;

        // Optimization: Cache scroll height using ResizeObserver to avoid layout thrashing during scroll.
        const updateMaxScroll = () => {
            maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        if (window.ResizeObserver) {
            new ResizeObserver(updateMaxScroll).observe(document.documentElement);
        }
        updateMaxScroll();

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Optimization: Throttle scroll updates with requestAnimationFrame.
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;
                    progressBar.style.transform = `scaleX(${progress})`;
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
