## 2026-05-22 - Sensitive Artifact Leakage
**Vulnerability:** Commitment of sensitive artifacts including `server.log`, `*.zip` backups, and `.history/` directories.
**Learning:** These files were not only present but lacked entries in `.gitignore`, leading to accidental commitment of telemetry and historical data.
**Prevention:** Explicitly ignore logging and archival patterns in `.gitignore` and audit for these files before any major release or site build.
