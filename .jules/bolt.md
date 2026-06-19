## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2026-06-19 - [DOM Observation & Layout Caching]
**Learning:** `IntersectionObserver` continues to consume resources even after an element has transitioned if not explicitly unobserved. Additionally, accessing `scrollHeight` or `clientHeight` inside a scroll handler forces synchronous layout (reflow). Caching these values on layout-changing events (`resize`, `load`) and using `unobserve()` after initial visibility significantly reduces main-thread work during scrolling.
**Action:** Always call `unobserve()` in one-time entry animations and cache layout-dependent properties outside of high-frequency event loops.
