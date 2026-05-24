## 2026-04-17 - [Variable Scope in Shared Components]
**Learning:** In static HTML projects using shared JavaScript files (like js/header.js), variable collisions can occur if the shared script is included on pages that also contain manual or older versions of the same component structure. Using generic variable names like 'menuToggle' can cause "Redeclaration" errors if the page already has a script or global variable with that name.
**Action:** Use specific, prefixed variable names (e.g., 'headerMenuToggle' instead of 'menuToggle') for DOM elements in shared scripts to ensure compatibility across all pages, including those with legacy or duplicate content.

## 2026-05-22 - [Accessible Interactive Cards]
**Learning:** Interactive "cards" or "tiles" that use inline `onclick` often lack keyboard support and screen reader context. Simply adding a click listener is insufficient for true accessibility.
**Action:** Always implement the following for interactive cards: `role="button"`, `tabindex="0"`, `aria-expanded` (if toggling state), and `aria-labelledby` linked to the card's internal heading. In JS, handle both `click` and `keydown` (Enter/Space) to ensure all users can interact with the element.

## 2026-05-24 - [Tabbable Content in Collapsed Panels]
**Learning:** Content inside collapsed accordion panels (e.g., links, buttons) remains in the tab order if only `opacity: 0` or `max-height: 0` is used, causing a confusing "ghost focus" for keyboard users.
**Action:** Use `visibility: hidden` on collapsed panels and `visibility: visible` on expanded ones. To maintain smooth animations, use a timed transition for visibility (e.g., `transition: ..., visibility 0s linear 0.6s`) so the element becomes truly "hidden" only after the height/opacity animation completes.
