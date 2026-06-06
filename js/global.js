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
                // Performance: unobserve after animation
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

    // 3. Fluid Progress Bar (Reading Progress)
    const injectProgressBar = () => {
        const progressContainer = document.createElement('div');
        progressContainer.style = 'position:fixed; top:0; left:0; width:100%; height:3px; z-index:2000; background:transparent;';
        const progressBar = document.createElement('div');
        progressBar.style = 'width:0%; height:100%; background:var(--c-accent, #0d9488); transition: width 0.1s;';
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = progress + '%';
        }, { passive: true });
    };
    injectProgressBar();

    // 4. Global Accessible Copy-to-Clipboard Utility
    const initCopyUtility = () => {
        const announcer = document.createElement('div');
        announcer.id = 'copy-announcer';
        announcer.className = 'sr-only';
        announcer.setAttribute('aria-live', 'polite');
        document.body.appendChild(announcer);

        const timeouts = new Map();

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-copy]');
            if (!btn) return;

            const textToCopy = btn.getAttribute('data-copy');
            const label = btn.querySelector('span') || btn;

            // Store original text on first copy if not already stored
            if (!btn.hasAttribute('data-original-text')) {
                btn.setAttribute('data-original-text', label.textContent);
            }
            const originalText = btn.getAttribute('data-original-text');

            if (navigator.clipboard) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Visual feedback
                    label.textContent = 'Copied!';

                    // Accessibility feedback
                    announcer.textContent = `Copied to clipboard: ${textToCopy}`;

                    // Clear existing timeout for this specific button
                    if (timeouts.has(btn)) {
                        clearTimeout(timeouts.get(btn));
                    }

                    const timeout = setTimeout(() => {
                        label.textContent = originalText;
                        announcer.textContent = '';
                        timeouts.delete(btn);
                    }, 2000);

                    timeouts.set(btn, timeout);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            }
        });
    };
    initCopyUtility();

});
