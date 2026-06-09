## 2025-05-15 - [Exposed Sensitive Data in Logs and Backups]
**Vulnerability:** Internal access logs (`server.log`) and full site exports (`vedisha_marketing_export.zip`) were committed to the repository.
**Learning:** Development artifacts and backup files are often overlooked and can leak sensitive metadata, internal paths, or full source/data when committed.
**Prevention:** Explicitly exclude `*.log` and `*.zip` (and other archive/log formats) in the root `.gitignore` file from the start of the project.
