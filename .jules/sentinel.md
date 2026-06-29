## 2026-05-14 - Granular CSP and Hardened Headers
**Vulnerability:** Broad Content Security Policy and missing hardening headers (`X-Permitted-Cross-Domain-Policies`, `form-action`, `frame-ancestors`).
**Learning:** Even static sites require defense-in-depth. Broad CSPs often accidentally allow development CDNs (like Tailwind Play) which can be leveraged for injection if not strictly scoped. Hardening headers like `frame-ancestors 'none'` are critical for preventing UI redressing even when `X-Frame-Options` is present.
**Prevention:** Always use granular resource URLs in CSP directives (e.g., specific versioned JS files from `unpkg.com`) rather than domain-wide whitelisting. Implement `form-action 'self'` by default to prevent form data hijacking.
