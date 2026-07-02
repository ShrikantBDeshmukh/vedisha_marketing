## 2025-05-15 - Hardening Security Headers and CSP
**Vulnerability:** The initial Content-Security-Policy (CSP) was overly restrictive on some assets while missing modern directives like `form-action` and `frame-ancestors`, leaving the site vulnerable to clickjacking and form hijacking.
**Learning:** In static sites using `_headers` (e.g., Cloudflare Pages), a centralized security policy must carefully balance strictness with whitelisting common external CDNs (Tailwind, Unpkg) used for functionality.
**Prevention:** Always implement `frame-ancestors 'none'` to replace the legacy `X-Frame-Options: DENY` and use `form-action 'self'` as a baseline. Periodically audit external resources to keep whitelists granular.
