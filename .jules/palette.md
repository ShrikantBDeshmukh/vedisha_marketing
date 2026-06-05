## 2025-05-15 - Accessible Copy-to-Clipboard Feedback
**Learning:** Implementing a global event-delegated copy utility with an `aria-live` announcer improves both reusability and accessibility. Using a `Map` to track timeouts prevents "race conditions" where rapid multiple clicks can cause UI labels to revert inconsistently.
**Action:** Always use a central feedback announcer and state-managed timeouts for temporary UI transitions.
