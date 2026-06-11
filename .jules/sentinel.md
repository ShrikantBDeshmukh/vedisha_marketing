## 2026-06-11 - Exposed sensitive files in repository
**Vulnerability:** Committing internal log files (`server.log`) and site export archives (`vedisha_marketing_export.zip`) to version control.
**Learning:** Internal logs can expose metadata, IP addresses, and internal request patterns, while large archives can contain sensitive data or PII. These files are often created during development or debugging and accidentally committed.
**Prevention:** Explicitly exclude `*.log` and `*.zip` in the root `.gitignore` to prevent accidental inclusion of sensitive metadata or data dumps.
