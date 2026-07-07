## 2026-07-07 - Granular CSP for Third-Party CDNs
**Vulnerability:** Broad domain whitelisting in Content-Security-Policy (e.g., `https://unpkg.com`) allows for CSP bypass because anyone can host content on these platforms.
**Learning:** Whitelisting CDNs like `unpkg.com` or `cdn.tailwindcss.com` in `script-src` creates a significant security gap. Attackers can upload malicious scripts to these CDNs and execute them if the domain is whitelisted.
**Prevention:** Always use granular paths for external resources in CSP directives (e.g., `https://unpkg.com/aos@2.3.1/dist/aos.js`) instead of whitelisting the entire domain. This adheres to the principle of least privilege.
