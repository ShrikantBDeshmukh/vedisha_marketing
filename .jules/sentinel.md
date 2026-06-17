## 2025-05-15 - Security Hardening of Global Headers
**Vulnerability:** Missing modern security headers (COOP, COEP) and potential clickjacking risk due to lack of `frame-ancestors` in CSP.
**Learning:** Adding `Cross-Origin-Embedder-Policy: require-corp` is a high-security measure that requires all cross-origin resources to be explicitly authorized via CORS or CORP, which can break third-party integrations if they are not correctly configured with the `crossorigin` attribute in HTML.
**Prevention:** When implementing COEP, always verify that external assets (like Google Maps or Analytics) are either served with the correct headers or that the application can function if they are blocked. Complement `X-Frame-Options` with `frame-ancestors` in CSP for comprehensive clickjacking protection.
