## 2025-05-25 - Information Leakage Prevention
**Vulnerability:** Discovery of `server.log` (access logs containing IPs and paths) and `vedisha_marketing_export.zip` (full site backup) in the web root.
**Learning:** Development-time artifacts and backups are recurring risk vectors for information leakage in this repository. These files can expose sensitive server information or internal project structures to the public.
**Prevention:** Explicitly exclude `*.log` and `*.zip` in `.gitignore` and ensure a clean production environment by removing non-essential files before deployment.
