## 2025-05-14 - [Accessible Clipboard Pattern]
**Learning:** For 'Copy to Clipboard' utilities, visual feedback (like changing button text to 'Copied!') is insufficient for accessibility. Screen reader users need an `aria-live` announcer to confirm the action was successful.
**Action:** Always implement an `sr-only` `aria-live="polite"` element alongside clipboard actions and update its text content upon success to provide clear non-visual feedback.
