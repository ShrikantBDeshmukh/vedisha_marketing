document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const serviceCards = document.querySelectorAll('.service-card');

    const toggleCard = (card) => {
        const isExpanded = card.classList.contains('expanded');

        // Close all other cards (accordion style)
        serviceCards.forEach(c => {
            if (c !== card) {
                c.classList.remove('expanded');
                c.setAttribute('aria-expanded', 'false');
            }
        });

        // Toggle the clicked card
        if (isExpanded) {
            card.classList.remove('expanded');
            card.setAttribute('aria-expanded', 'false');
        } else {
            card.classList.add('expanded');
            card.setAttribute('aria-expanded', 'true');
        }
    };

    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // If click is on a link inside the card, don't toggle
            if (e.target.closest('a')) return;
            toggleCard(card);
        });

        // Keyboard accessibility: handle Enter and Space keys
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                // If focus is on a link inside the card, let the link handle it
                if (e.target.closest('a')) return;

                e.preventDefault(); // Prevent page scroll on Space
                toggleCard(card);
            }
        });
    });
});
