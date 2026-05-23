## 2025-05-23 - Prevent Information Leakage from Artifacts
**Vulnerability:** Exposure of sensitive information via server logs and archive backups (`server.log`, `vedisha_marketing_export.zip`) committed to the repository.
**Learning:** Development-time artifacts and backup files are common but high-risk vectors for data leakage in static sites and small projects. Relying on manual deletion is insufficient.
**Prevention:** Maintain a strict `.gitignore` that explicitly excludes `*.log`, `*.zip`, and `.history/` patterns. Always audit the repository root for unexpected files before a release.
