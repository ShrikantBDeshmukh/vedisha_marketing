## 2025-05-15 - Hardening Security Headers and CSP
**Vulnerability:** Missing modern security headers (frame-ancestors, X-Permitted-Cross-Domain-Policies) and overly broad/deprecated headers (X-XSS-Protection).
**Learning:** Modern browsers prefer Content-Security-Policy 'frame-ancestors' over X-Frame-Options for clickjacking protection. Granular CSP path authorization (e.g., specific library versions on UNPKG) is safer than whitelisting entire CDNs.
**Prevention:** Regularly audit the `_headers` file to remove deprecated headers and ensure the CSP is as restrictive as possible while maintaining functionality.
