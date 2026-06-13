## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2025-06-13 - [Scroll and Animation Optimization]
**Learning:** `IntersectionObserver` callbacks continue to run if elements aren't unobserved, which can add up on long pages. Throttling scroll events with `requestAnimationFrame` is critical for ensuring smooth UI updates like progress bars. Detecting `prefers-reduced-motion` not only improves accessibility but also offers a performance "win" by skipping non-essential DOM manipulations and listeners.
**Action:** Call `unobserve()` in `IntersectionObserver` after initial trigger and use `requestAnimationFrame` for high-frequency event handlers. Always check for `prefers-reduced-motion` to optimize for performance and accessibility.
