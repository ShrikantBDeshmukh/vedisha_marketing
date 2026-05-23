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
                // Performance: Stop observing once visible to reduce main thread load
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

    // 3. Optimized Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // Performance: Use pointer-events: none and will-change: transform
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // Performance: Use transform instead of width to avoid layout reflows
        // transform-origin: left is critical for scaleX to work correctly from the start
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s linear;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let ticking = false;

        // Performance: Cache scrollHeight and update on resize using ResizeObserver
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

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
            // Performance: scaleX is GPU-accelerated
            progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Performance: Throttle using requestAnimationFrame
                requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
