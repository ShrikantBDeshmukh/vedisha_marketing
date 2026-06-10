## 2026-06-10 - [Data Leakage via Tracked Logs and Archives]
**Vulnerability:** Presence of `server.log` and `vedisha_marketing_export.zip` in the version control system.
**Learning:** Development artifacts like server logs and full-site backups were accidentally committed, potentially exposing internal request patterns, metadata, and site structure.
**Prevention:** Explicitly exclude `*.log` and `*.zip` in `.gitignore` and ensure a pre-commit check or awareness of what files are being staged.
