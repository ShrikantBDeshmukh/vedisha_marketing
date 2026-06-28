## 2026-06-28 - Component Update Strategy for JS-Injected UI
**Learning:** For components injected via JavaScript templates (like the site header), replacing the entire HTML string to make small UX or accessibility changes (like adding an ARIA label) often exceeds the 50-line PR limit and increases regression risk. Surgical DOM manipulation or targeted string replacement is preferred for small enhancements.
**Action:** Use `element.setAttribute()` or specific sub-template updates instead of overwriting the entire `innerHTML` of large components when performing micro-UX improvements.
