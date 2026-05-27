## 2026-05-27 - Information Leakage via Sensitive Artifacts
**Vulnerability:** Found `server.log` and `vedisha_marketing_export.zip` tracked in the repository.
**Learning:** Development logs and site exports often contain sensitive environmental data or PII, and their presence in the repo poses a significant risk of information disclosure.
**Prevention:** Ensure `.gitignore` explicitly excludes `*.log` and `*.zip` files and perform periodic audits of tracked files using `git ls-files`.

## 2026-05-27 - Iframe Security Regression
**Vulnerability:** Google Maps iframes were missing `sandbox` and `referrerpolicy` attributes.
**Learning:** Security attributes on third-party embeds are frequent regression points during site updates or content additions.
**Prevention:** Hardening should be automated or verified during the build/deployment process to ensure defense-in-depth remains active across all pages.
