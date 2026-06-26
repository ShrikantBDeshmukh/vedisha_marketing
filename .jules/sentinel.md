## 2025-05-15 - Hardened Security Headers and CSP

**Vulnerability:** Broad or missing security headers and loose CSP policies that could allow clickjacking or form hijacking.

**Learning:** Implementing `frame-ancestors 'none'` and `form-action 'self'` provides modern protection against clickjacking and form data exfiltration. Using granular resource URLs in CSP (e.g., specific AOS version) rather than broad domain whitelisting minimizes the attack surface.

**Prevention:** Always use granular source authorization in CSP directives and include `X-Permitted-Cross-Domain-Policies: none` to restrict modern web client data loading.
