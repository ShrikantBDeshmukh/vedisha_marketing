## 2025-05-15 - [Exposed Sensitive Data in Version Control]
**Vulnerability:** Tracked log files and compressed archives in the repository.
**Learning:** `server.log` and `vedisha_marketing_export.zip` were being tracked by Git, potentially exposing internal request patterns, metadata, and sensitive site data.
**Prevention:** Explicitly exclude `*.log` and `*.zip` in `.gitignore` and ensure sensitive build artifacts or runtime logs are never added to the repository.
