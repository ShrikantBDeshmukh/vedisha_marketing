## 2026-07-08 - Accessible Mega-Menu Synchronization
**Learning:** Navigation dropdowns (mega-menus) implemented solely with CSS `:hover` are a major accessibility barrier for keyboard users. In this repository, the "source of truth" for the header is distributed across source files (`js/header.js`) and generator scripts (`update_site.js`, `build_site.js`).
**Action:** When fixing accessibility issues in shared components, use `grep` to identify all generator templates that produce that component to ensure the fix persists across site builds.
