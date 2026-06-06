
## 2026-06-06 - Scope Management in Security PRs
**Vulnerability:** Environmental side effects and out-of-scope changes during security hardening.
**Learning:** Combining multiple security improvements (like iframe hardening and log cleanup) with environmental tasks (like dependency installation for verification) can lead to bloated PRs and unintended lockfile changes. This complicates review and risks regressions.
**Prevention:** Strictly isolate security fixes. Do not commit environmental artifacts (logs, lockfile changes) unless they are the primary goal. Verify changes in a clean environment and revert any temporary diagnostic files before submission.
