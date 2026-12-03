# FIRSTLIGHT public website (tree 6.2)

Static, dependency-free, Arabic-first RTL. Any static host can serve this directory.

- `index.html` — brand, three service descriptions, lead/contact form.
- Lead form posts to `<api-base>/api/public/leads` where `api-base` comes from the
  `<meta name="api-base" content="...">` tag (empty = same origin). Consent is
  required, a hidden honeypot field catches bots, and UTM/referrer attribution
  is captured from the URL automatically.
- The API side lives in `src/crm/public-intake.ts` (rate-limited, audited,
  dedup-flagged). The API server must be configured with `publicSiteTenantId`.
