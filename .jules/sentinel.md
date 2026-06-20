## 2025-05-15 - Granular CSP for CDNs
**Vulnerability:** Broad whitelisting of public CDNs (like `unpkg.com`) in CSP `script-src` allows attackers to bypass the whitelist by loading any package from the CDN.
**Learning:** Whitelisting an entire CDN domain effectively nullifies the script whitelist because any validly signed script on that domain is then trusted.
**Prevention:** Always use granular resource URLs for external dependencies in CSP (e.g., `https://unpkg.com/aos@2.3.1/dist/aos.js`) or host them locally to maintain a strict security posture.
