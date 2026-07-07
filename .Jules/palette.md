## 2025-07-07 - Accessible Floating Action Button
**Learning:** For floating components like 'Back to Top', using `opacity-0` alone isn't enough for accessibility; combining it with `invisible` (visibility: hidden) ensures the button is correctly removed from the keyboard tab order when not visible to the user.
**Action:** Always pair transition-based visibility (opacity) with structural visibility (hidden/invisible) for floating UI elements to maintain a clean focus experience.
