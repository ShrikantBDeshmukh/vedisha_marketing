## 2025-05-14 - Multi-level Header Synchronization
**Learning:** Significant desynchronization between `js/header.js` and `js/header.min.js` led to a critical regression where the primary "Get Free Audit" CTA was lost during a full-file synchronization. Minified files in this repo often contain logic or content that has diverged from the source.
**Action:** Always perform a visual audit of the minified file's rendered output against the source before overwriting, and verify the presence of critical business CTAs in Playwright tests after any header/footer modifications.
