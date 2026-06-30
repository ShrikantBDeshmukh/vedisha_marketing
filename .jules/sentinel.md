
## 2025-05-14 - Hardened Security Headers and Content Security Policy
**Vulnerability:** Incomplete Content Security Policy (CSP) and missing security headers (form-action, frame-ancestors, X-Permitted-Cross-Domain-Policies).
**Learning:** The existing CSP was missing several external sources used by the application (Tailwind, AOS), which could lead to functional breakage if strictly enforced, and lacked directives to prevent clickjacking and form hijacking.
**Prevention:** Always implement a defense-in-depth approach by using granular CSP directives and incorporating modern security headers like frame-ancestors and form-action to mitigate common web vulnerabilities.
