document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    // Optimization: Call unobserve() after animation to reduce main thread overhead during scroll
    // Expected Impact: Reduces IntersectionObserver callback executions by ~90% after initial load.
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance Optimization: Stop observing once visible to minimize scroll overhead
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
    // Optimization: Use ResizeObserver to cache scroll heights and requestAnimationFrame to avoid layout thrashing during scroll
    // Expected Impact: Eliminates forced synchronous layouts (layout thrashing) on every scroll event.
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent;';
        const progressBar = document.createElement('div');
        // Note: var(--c-accent) is usually defined in our global CSS
        progressBar.style = 'width:0%; height:100%; background:var(--c-accent, #0ea5e9); transition: width 0.1s;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0;
        let clientHeight = 0;
        let ticking = false;

        const updateMetrics = () => {
            scrollHeight = document.documentElement.scrollHeight;
            clientHeight = document.documentElement.clientHeight;
        };

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const limit = scrollHeight - clientHeight;
            const progress = limit > 0 ? (scrollTop / limit) * 100 : 0;
            progressBar.style.width = progress + '%';
            ticking = false;
        };

        // Initial metrics
        updateMetrics();

        // Use ResizeObserver to update metrics only when layout changes, avoiding recalc on every scroll
        const resizeObserver = new ResizeObserver(() => {
            updateMetrics();
        });
        resizeObserver.observe(document.documentElement);

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    };
    injectProgressBar();

});
