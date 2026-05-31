## 2026-04-17 - [Variable Scope in Shared Components]
**Learning:** In static HTML projects using shared JavaScript files (like js/header.js), variable collisions can occur if the shared script is included on pages that also contain manual or older versions of the same component structure. Using generic variable names like 'menuToggle' can cause "Redeclaration" errors if the page already has a script or global variable with that name.
**Action:** Use specific, prefixed variable names (e.g., 'headerMenuToggle' instead of 'menuToggle') for DOM elements in shared scripts to ensure compatibility across all pages, including those with legacy or duplicate content.

## 2026-05-22 - [Accessible Interactive Cards]
**Learning:** Interactive "cards" or "tiles" that use inline `onclick` often lack keyboard support and screen reader context. Simply adding a click listener is insufficient for true accessibility.
**Action:** Always implement the following for interactive cards: `role="button"`, `tabindex="0"`, `aria-expanded` (if toggling state), and `aria-labelledby` linked to the card's internal heading. In JS, handle both `click` and `keydown` (Enter/Space) to ensure all users can interact with the element.

## 2026-05-31 - [Hybrid Hover/Focus Mega-Menus]
**Learning:** Pure CSS hover menus are inaccessible to keyboard users, but forced-hide JS rules (e.g. `aria-expanded="false"`) can break the menu for non-JS users if not scoped correctly.
**Action:** Use a `.js-enabled` class on the `body` to scope high-specificity CSS rules that hide menus based on ARIA states. This ensures the `Escape` key can close a menu for JS users while preserving standard hover behavior for users with JS disabled.

## 2026-05-31 - [Clipboard Feedback Accessibility]
**Learning:** Visual-only feedback for "Copy to Clipboard" (like changing a button label) is invisible to screen reader users.
**Action:** Always include a hidden `aria-live="polite"` region (an "announcer") that is updated with a success message (e.g., "Copied to clipboard") when the action completes.
