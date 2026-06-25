## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2025-05-24 - [Site-wide Scroll Jank Reduction]
**Learning:** In this project's architecture, `js/global.js` manages a site-wide reading progress bar and fade-up animations. Unthrottled scroll listeners for the progress bar were causing layout thrashing, especially on long-form content pages like 'Insights'. Furthermore, keeping `IntersectionObserver` active after initial element reveal caused unnecessary main-thread overhead as the user continued to scroll.
**Action:** Decouple DOM updates from scroll events using `requestAnimationFrame` and call `unobserve()` immediately after an element's fade-up animation is triggered to prune the observer tree.
