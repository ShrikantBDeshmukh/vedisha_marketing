document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Motion UI: Intersection Observer for fade-up effects
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Performance: Stop observing once visible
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

        if (prefersReducedMotion) {
            // Accessibility: Immediately show elements if user prefers reduced motion
            el.classList.add('is-visible');
        } else {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(el);
        }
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
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        // Add class for external CSS control (e.g. hiding on reduced motion)
        progressContainer.className = 'reading-progress-container';
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent;';

        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress-bar';
        // Performance: Use transform: scaleX(0) and will-change for GPU acceleration
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s;';

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let lastKnownScrollPosition = 0;
        let ticking = false;
        let maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        const updateScrollLimit = () => {
            maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        window.addEventListener('resize', updateScrollLimit);
        window.addEventListener('orientationchange', updateScrollLimit);
        window.addEventListener('load', updateScrollLimit);

        window.addEventListener('scroll', () => {
            lastKnownScrollPosition = window.scrollY || document.documentElement.scrollTop;

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const progress = maxScroll > 0 ? lastKnownScrollPosition / maxScroll : 0;
                    // Performance: transform is cheaper than width (no reflow)
                    progressBar.style.transform = `scaleX(${progress})`;
                    ticking = false;
                });

                ticking = true;
            }
        }, { passive: true });
    };

    injectProgressBar();
});
