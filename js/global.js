document.addEventListener('DOMContentLoaded', () => {
    'use strict';
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elementsToAnimate = document.querySelectorAll('.glass-card, .service-item, .metric-card, .work-item, .section-header, h1, h2, .fade-up');

    if (prefersReducedMotion) {
        elementsToAnimate.forEach(el => el.classList.add('is-visible'));
    } else {
        elementsToAnimate.forEach((el, index) => {
            if (!el.classList.contains('fade-up')) el.classList.add('fade-up');
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(el);
        });
    }

    document.querySelectorAll('form').forEach(form => {
        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => {
                const isValid = input.checkValidity();
                input.classList.toggle('valid', isValid);
                input.classList.toggle('invalid', !isValid);
            });
        });
    });

    const injectProgressBar = () => {
        if (prefersReducedMotion) return;
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent; pointer-events:none;';
        const progressBar = document.createElement('div');
        progressBar.style = 'width:100%; height:100%; background:var(--c-accent); transform: scaleX(0); transform-origin: left; will-change: transform; transition: transform 0.1s linear;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        let scrollHeight = 0, ticking = false;
        const updateScrollHeight = () => {
            scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        };
        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            progressBar.style.transform = `scaleX(${scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0})`;
            ticking = false;
        };
        updateScrollHeight();
        window.addEventListener('scroll', () => {
            if (!ticking) { window.requestAnimationFrame(updateProgress); ticking = true; }
        }, { passive: true });
        window.addEventListener('resize', updateScrollHeight, { passive: true });
        window.addEventListener('load', updateScrollHeight, { passive: true });
    };
    injectProgressBar();
});
