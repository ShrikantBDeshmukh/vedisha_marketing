## 2025-05-14 - [Harden Google Maps iframes]
**Vulnerability:** Third-party iframes (Google Maps) lacked `sandbox` and `referrerpolicy` attributes, potentially allowing the embedded content to perform unauthorized actions or leak sensitive referrer information.
**Learning:** This repository uses maintenance scripts (`standardize_site.js` and `standardize_site.py`) for site-wide updates. Applying security fixes only to static HTML files is insufficient as they can be regressed by these scripts.
**Prevention:** Always audit and update the project's maintenance/standardization scripts when applying security enhancements to ensure they are preserved and propagated during automated updates.
