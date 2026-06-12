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

        if (prefersReducedMotion) {
            // Immediately show elements if user prefers reduced motion
            el.classList.add('is-visible');
        } else {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(el);
        }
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
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent;';
        const progressBar = document.createElement('div');
        progressBar.style = 'width:0%; height:100%; background:var(--c-accent); transition: width 0.1s;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let ticking = false;
        // Cache layout values to prevent layout thrashing on every scroll event
        let maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const progress = (scrollTop / maxScroll) * 100;
            progressBar.style.width = progress + '%';
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                // Use requestAnimationFrame for smoother performance and to avoid blocking the main thread
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });

        // Update cached layout values on resize or orientation change
        window.addEventListener('resize', () => {
            maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        }, { passive: true });
    };
    injectProgressBar();

});
