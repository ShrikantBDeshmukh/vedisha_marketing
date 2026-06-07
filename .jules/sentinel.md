## 2025-06-07 - Non-Idempotent Iframe Security Hardening
**Vulnerability:** Insecure defaults for Google Maps iframes (lack of sandbox/referrerpolicy).
**Learning:** Adding security attributes via simple regex replacement in automation scripts (`standardize_site.js`/`.py`) can lead to duplicate attributes if the script is run multiple times on the same file.
**Prevention:** Use a more robust parsing method (like Cheerio or BeautifulSoup) for DOM manipulations in automation scripts, or ensure regex patterns account for existing attributes to maintain idempotency.
