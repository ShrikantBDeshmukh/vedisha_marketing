## 2025-05-15 - Hardening Third-Party Iframes
**Vulnerability:** Third-party iframes (like Google Maps) were included without `sandbox` or `referrerpolicy` attributes, potentially allowing for unwanted script execution or referrer data leakage.
**Learning:** Even trusted third-party widgets should be sandboxed to minimize the attack surface and follow the principle of least privilege.
**Prevention:** Always include `sandbox` and `referrerpolicy` attributes on `<iframe>` elements. For Google Maps, a sandbox value of `"allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox"` is typically sufficient for full functionality while providing a security boundary.
