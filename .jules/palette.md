## 2026-06-27 - [Shared Component Regressions]
**Learning:** Surgical UX fixes are preferred over full-file synchronizations or refactors of shared components like headers/footers to avoid accidental removal of critical site-wide CTAs (e.g., "Get Free Audit").
**Action:** Use targeted search-and-replace or granular patches for UX improvements in shared scripts.

## 2026-06-27 - [Aria Label Requirement]
**Learning:** Icon-only interactive elements like mobile navigation toggles must have explicit `aria-label` attributes to meet baseline accessibility standards in this repository.
**Action:** Always check for missing `aria-label` on buttons containing only SVGs during UI audits.
