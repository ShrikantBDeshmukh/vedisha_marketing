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
                // Optimization: Stop observing once visible to reduce main thread load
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

    // 3. Fluid Progress Bar (Reading Progress) - Optimized with Transform, rAF and ResizeObserver
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // Optimization: pointer-events: none to avoid interfering with clicks
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Optimization: Use transform: scaleX() and transform-origin for GPU acceleration (avoids layout thrashing)
        // Optimization: will-change: transform hints the browser for optimization
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0d9488); transform: scaleX(0); transform-origin: left; transition: transform 0.1s; will-change: transform;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let cachedScrollHeight = 0;
        let cachedClientHeight = 0;
        let ticking = false;

        // Optimization: Cache layout properties to avoid thrashing during scroll
        const updateDimensions = () => {
            cachedScrollHeight = document.documentElement.scrollHeight;
            cachedClientHeight = document.documentElement.clientHeight;
        };

        // Update dimensions initially and on resize/dynamic content changes
        updateDimensions();
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(updateDimensions);
            ro.observe(document.documentElement);
            // Also observe body if it's the scrolling element or content container
            ro.observe(document.body);
        } else {
            window.addEventListener('resize', updateDimensions, { passive: true });
        }

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = cachedScrollHeight - cachedClientHeight;
            if (maxScroll > 0) {
                const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
                progressBar.style.transform = `scaleX(${progress})`;
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Optimization: Use requestAnimationFrame for smooth 60fps updates and throttling
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
