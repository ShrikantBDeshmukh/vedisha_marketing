## 2025-05-15 - [Font Loading & Scroll Performance]
**Learning:** Using CSS `@import` for fonts creates a sequential loading waterfall that blocks rendering. Consolidating into HTML `<link>` tags with `preconnect` allows parallel downloads. Additionally, unthrottled scroll listeners can cause significant jank; `requestAnimationFrame` and `passive: true` are essential for maintaining 60fps.
**Action:** Always prefer `<link>` over `@import` for critical assets and wrap scroll/resize handlers in `requestAnimationFrame`.

## 2025-05-16 - [CSS Waterfall Elimination via Script Injection]
**Learning:** Using `@import` inside page-specific CSS files to load a `global.css` creates a sequential waterfall (HTML -> Page CSS -> Global CSS) that significantly delays the Critical Rendering Path. In a static site without a complex bundler, automating the injection of global styles directly into HTML `<head>` using maintenance scripts is the most efficient way to achieve parallel loading without manual overhead.
**Action:** Remove `@import` from CSS and use `sync-components.js` or equivalent build scripts to manage global asset injection with relative path awareness.

## 2025-05-23 - [UI Thread Optimization: Scroll & IntersectionObserver]
**Learning:** Even simple UI features like reading progress bars can cause layout thrashing if the `scroll` event listener is unthrottled, especially as it triggers DOM writes. Combining `requestAnimationFrame` with a `ticking` flag ensures style/layout calculations only occur once per refresh cycle. Furthermore, keeping elements in an `IntersectionObserver` after they've already animated is a silent CPU drain; calling `unobserve()` immediately after the desired state is reached preserves main-thread resources for actual user interaction.
**Action:** Always throttle scroll/resize events that write to the DOM and unobserve intersection targets once their one-time animation is complete.
