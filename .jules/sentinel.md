## 2025-05-22 - Information Leakage via Development Artifacts
**Vulnerability:** Sensitive files like `server.log` (containing access logs/IPs) and `vedisha_marketing_export.zip` (containing full site backups) were found tracked in the repository.
**Learning:** The lack of strict exclusion patterns in `.gitignore` for common development artifacts allowed these files to be accidentally committed, exposing internal infrastructure details and codebase snapshots.
**Prevention:** Explicitly exclude `*.log`, `*.zip`, and `.history/` in the root `.gitignore` and perform regular audits of the file list for unexpected binary or log files.
