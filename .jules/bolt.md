## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2026-06-03 - [GPU-Accelerated Progress Bar & IntersectionObserver Optimization]
**Learning:** Modifying `width` on scroll causes continuous layout recalculations (reflow). Using `transform: scaleX()` with `will-change: transform` promotes the element to its own compositor layer, offloading rendering to the GPU and maintaining 60fps. Throttling scroll listeners with `requestAnimationFrame` prevents redundant work between frames. Additionally, calling `unobserve()` after an IntersectionObserver trigger reduces background CPU overhead.
**Action:** Use CSS transforms for scroll-linked animations and always `unobserve` elements in one-time entry animations.
