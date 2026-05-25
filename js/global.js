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
                // Performance Optimization: Stop observing once visible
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

    // 3. Optimized Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // Performance: Use will-change to promote to compositor layer and pointer-events: none to avoid interaction overhead
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; will-change: transform; pointer-events: none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform: scaleX(0) with transform-origin: left instead of width to avoid layout thrashing (Reflows)
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transition: transform 0.1s; transform: scaleX(0); transform-origin: left;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let lastKnownScrollPosition = 0;
        let ticking = false;
        let cachedScrollHeight = 0;

        // Performance: Cache scrollHeight to avoid layout thrashing in the scroll listener
        const updateCachedHeight = () => {
            cachedScrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        // Update cache on resize or orientation change
        if ('ResizeObserver' in window) {
            new ResizeObserver(updateCachedHeight).observe(document.documentElement);
        } else {
            window.addEventListener('resize', updateCachedHeight, { passive: true });
        }
        updateCachedHeight();

        const updateProgressBar = () => {
            const progress = cachedScrollHeight > 0 ? (lastKnownScrollPosition / cachedScrollHeight) : 0;
            // Performance: transform is handled by the GPU
            progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            lastKnownScrollPosition = window.scrollY || document.documentElement.scrollTop;

            // Performance: Throttle scroll event using requestAnimationFrame
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateProgressBar();
                });
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
