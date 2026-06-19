document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Motion UI: Intersection Observer for fade-up effects
    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Performance: Stop observing once visible to save resources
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
    } else {
        // If reduced motion is preferred, show elements immediately
        document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up').forEach(el => {
            el.classList.add('is-visible');
        });
    }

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
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent;';
        const progressBar = document.createElement('div');
        progressBar.style = 'width:0%; height:100%; background:var(--c-accent, #0d9488); transition: width 0.1s;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let ticking = false;
        let cachedHeight = 0;

        const updateHeight = () => {
            cachedHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const progress = cachedHeight > 0 ? (scrollTop / cachedHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        };

        // Initialize height and update on layout changes
        updateHeight();
        window.addEventListener('resize', updateHeight, { passive: true });
        window.addEventListener('orientationchange', updateHeight, { passive: true });
        window.addEventListener('load', updateHeight, { passive: true });

        window.addEventListener('scroll', onScroll, { passive: true });
    };
    injectProgressBar();

});
