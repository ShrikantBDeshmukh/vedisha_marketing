## 2025-05-15 - [Exposed Sensitive Data and Clickjacking Protection]
**Vulnerability:** Discovery of `server.log` containing access logs and `vedisha_marketing_export.zip` build artifact in the git repository.
**Learning:** Build artifacts and logs were being tracked in version control, leading to potential data leakage of infrastructure metadata and proprietary site structure.
**Prevention:** Strictly enforce `.gitignore` rules for `*.log`, `*.zip`, and `dist/` directories. Additionally, implemented `frame-ancestors 'none'` in CSP as a modern defense-in-depth measure against clickjacking.
