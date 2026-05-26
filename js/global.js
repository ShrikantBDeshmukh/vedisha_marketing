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
                // Performance: Stop observing once animation is triggered to reduce main thread load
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

    // 3. Optimized Reading Progress Bar
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // Performance: will-change for GPU acceleration, pointer-events none to avoid interaction blocking
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform: scaleX() and transform-origin: left for composited animations (cheaper than width)
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #6366f1); transform: scaleX(0); transform-origin: left; transition: transform 0.1s linear; will-change: transform;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let isTicking = false;

        const updateScrollHeight = () => {
            scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        // Cache scrollHeight using ResizeObserver to avoid layout thrashing on scroll
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(() => {
                updateScrollHeight();
            });
            ro.observe(document.documentElement);
        } else {
            window.addEventListener('resize', updateScrollHeight, { passive: true });
        }

        // Initial calculation
        updateScrollHeight();

        window.addEventListener('scroll', () => {
            if (!isTicking) {
                // Performance: Throttle with requestAnimationFrame to sync with display refresh rate
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
                    progressBar.style.transform = `scaleX(${progress})`;
                    isTicking = false;
                });
                isTicking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
