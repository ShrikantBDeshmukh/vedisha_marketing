document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    // Optimized: unobserve() after animation to reduce long-term overhead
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

    // 3. High-Performance Fluid Progress Bar (Reading Progress)
    // Optimized: Uses transform: scaleX() for compositor-thread animations and ResizeObserver to cache layout values
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // pointer-events: none ensures the bar doesn't block clicks
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';

        const progressBar = document.createElement('div');
        // will-change: transform promotes to own layer; transform-origin: left for scaleX; scaleX(0) initially
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent, #0d9488); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s cubic-bezier(0.4, 0, 0.2, 1);';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let ticking = false;

        // Cache layout values only when the document or window changes size, preventing layout thrashing during scroll
        const updateLayoutValues = () => {
            scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        const resizeObserver = new ResizeObserver(updateLayoutValues);
        resizeObserver.observe(document.documentElement);
        updateLayoutValues();

        const updateProgress = () => {
            if (scrollHeight > 0) {
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const progress = Math.min(1, Math.max(0, scrollTop / scrollHeight));
                // scaleX is much more efficient than changing width as it avoids reflows
                progressBar.style.transform = `scaleX(${progress})`;
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Use requestAnimationFrame to sync updates with the browser's refresh rate
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };

    // Initialize progress bar
    injectProgressBar();

});
