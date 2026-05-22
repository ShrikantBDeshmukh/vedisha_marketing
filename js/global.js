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
                // Performance Optimization: stop observing once element is visible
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
        // Performance: pointer-events: none to avoid interfering with clicks
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform: scaleX(0) and transform-origin: left to move work to the compositor
        // Performance: will-change: transform hints the browser for optimization
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        // Cache layout properties to avoid layout thrashing
        let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        // Update cached values on resize
        if (window.ResizeObserver) {
            const ro = new ResizeObserver(() => {
                scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            });
            ro.observe(document.documentElement);
        } else {
            window.addEventListener('resize', () => {
                scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            }, { passive: true });
        }

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Performance: throttle updates using requestAnimationFrame
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY || document.documentElement.scrollTop;
                    const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
                    // transform: scaleX is much cheaper than changing width
                    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
