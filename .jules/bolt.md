## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2025-06-16 - [Scroll Performance & Layout Thrashing]
**Learning:** Recalculating layout-triggering properties like `scrollHeight` inside a scroll event listener causes layout thrashing and degrades performance. Combining `requestAnimationFrame` with cached layout measurements (updated only on resize/load) significantly reduces main-thread load and ensures 60fps. Additionally, using `IntersectionObserver.unobserve()` once an element is visible prevents unnecessary background tracking during the rest of the session.
**Action:** Always cache layout measurements outside of high-frequency events and use `requestAnimationFrame` for UI updates. Clean up observers once their task is complete.
