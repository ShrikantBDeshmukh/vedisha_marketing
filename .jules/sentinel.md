## 2025-05-14 - [Sensitive Data Leakage]
**Vulnerability:** Committed internal log files (`server.log`) and full-site backups (`vedisha_marketing_export.zip`) were discovered in the repository history and tracking.
**Learning:** Development servers and build scripts often generate artifacts that contain sensitive metadata, IP addresses, or complete data dumps. If these are not explicitly ignored, they can be accidentally committed, exposing internal infrastructure and proprietary data.
**Prevention:** Strictly enforce `.gitignore` rules for `*.log`, `*.zip`, and `.env`. Regularly audit tracked files using `git ls-files` to ensure no sensitive artifacts have bypassed the ignore rules.
