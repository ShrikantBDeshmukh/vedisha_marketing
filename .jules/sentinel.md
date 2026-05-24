## 2025-05-24 - Information Leakage via Root Artifacts
**Vulnerability:** Discovery of `server.log` and `vedisha_marketing_export.zip` in the project root.
**Learning:** Development-time artifacts and full site backups were being left in the production-ready root directory, exposing internal paths and full codebase/asset snapshots.
**Prevention:** Updated `.gitignore` to explicitly block `*.log` and `*.zip` files. Standardized root directory audits as a mandatory pre-deployment security check.
