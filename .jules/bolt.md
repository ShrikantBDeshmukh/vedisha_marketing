## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2025-05-17 - [Observer Cleanup & Scroll Throttling]
**Learning:** Performance in `global.js` is often degraded by "set and forget" observers and event listeners. `IntersectionObserver` should always call `unobserve()` once its task (e.g., initial fade-in) is complete to reduce runtime overhead. Scroll-based progress indicators must use a `ticking` flag with `requestAnimationFrame` to decouple DOM updates from the scroll event frequency, preventing layout thrashing on high-refresh-rate displays.
**Action:** Audit all observers for cleanup opportunities and ensure scroll listeners are throttled via `requestAnimationFrame`.
