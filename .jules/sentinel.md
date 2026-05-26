## 2025-05-26 - [Sensitive File Leakage]
**Vulnerability:** Tracked `server.log` and `vedisha_marketing_export.zip` files.
**Learning:** Development-time artifacts (logs, backups) were accidentally committed, potentially exposing server activity and the entire source tree in a single archive.
**Prevention:** Explicitly exclude `*.log` and `*.zip` in `.gitignore` and perform regular audits for untracked artifacts before deployment.
