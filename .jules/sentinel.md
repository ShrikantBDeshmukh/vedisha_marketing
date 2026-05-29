## 2025-05-29 - Recurring Sensitive Artifact Leakage and Iframe Regression
**Vulnerability:** Information leakage via `server.log` and `vedisha_marketing_export.zip` being tracked in Git, and unhardened Google Maps iframes.
**Learning:** Development-time artifacts (logs, backups) and third-party embeds (iframes) frequently regress to insecure states in this repository, likely due to manual site-wide updates or "export" processes that include sensitive files.
**Prevention:** Maintain strict `.gitignore` rules for `*.log` and `*.zip`. Use automated scripts or linting to enforce `sandbox` and `referrerpolicy` on all `<iframe>` tags during the build or deployment process.
