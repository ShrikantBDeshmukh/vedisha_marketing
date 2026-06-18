
## 2026-06-18 - Securing Global Headers and CSP Refinement
**Vulnerability:** Broad Content Security Policy (CSP) and missing modern security headers.
**Learning:** Initially attempted to implement full cross-origin isolation (COOP, COEP, CORP), but identified that COEP (`require-corp`) would break common third-party integrations like Google Maps and Google Fonts that don't yet consistently serve the required CORP headers. Also, using broad domain whitelists for CDNs like `unpkg.com` in `script-src` is a known bypass vector.
**Prevention:** Use granular CSP whitelisting for specific library versions (e.g., `https://unpkg.com/aos@2.3.1/dist/aos.js`) rather than entire domains. Prefer defense-in-depth with `frame-ancestors 'none'` and avoid deprecated headers like `X-XSS-Protection` which can be counterproductive in modern browsers.
