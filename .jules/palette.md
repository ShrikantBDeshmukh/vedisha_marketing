## 2026-07-03 - Mega-Menu Active State Persistence
**Learning:** For injected navigation components with mega-menus, highlighting the sub-link alone is insufficient for orientation; the parent trigger must also maintain an active visual state to provide context when the menu is closed or when navigating within a category.
**Action:** When implementing active link highlighting, traverse up from the active link to find and style the associated `[data-mega-trigger]`.
