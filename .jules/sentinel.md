## 2025-06-15 - Exposure of Internal Logs and Artifacts
**Vulnerability:** Tracked internal logs (`server.log`) and build artifacts (`vedisha_marketing_export.zip`) were committed to the repository, potentially exposing internal server interactions and sensitive metadata.
**Learning:** Default `.gitignore` lacked broad exclusion patterns for common sensitive file types like `.log` and `.zip`, and build-specific directories like `dist/`.
**Prevention:** Enforce a strict `.gitignore` that proactively excludes logs, archives, and environment files. Regularly audit tracked files using `git ls-files` to ensure no sensitive leakage.
