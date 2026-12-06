# Security Audit

No secret values appear in this document. No credentials exist in the repository or the local environment.

| # | Finding | Risk | Area | Status |
|---|---|---|---|---|
| S1 | `.gitignore` didn't exclude `.env` / `.env.production` | **High (preventive)**: a service-role key could be committed | repo | **Fixed** (`.env`, `.env.*` ignored; `.env.example` kept) |
| S2 | Missing security headers | Medium: clickjacking, MIME sniffing, unneeded device permissions | `next.config.mjs` | **Fixed** (nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy) |
| S3 | Private routes and APIs were indexable by header | Low | `/notes`, `/api/*` | **Fixed** (`X-Robots-Tag: noindex`); the site-wide `robots` metadata is also noindex |
| S4 | Completion identity on a completed bucket item could be rewritten by a member | Low (integrity between the two of you) | SQL trigger | **Fixed** |
| S5 | No Content-Security-Policy | Low–Medium: defence in depth against XSS | headers | **Open**: needs nonce-based CSP for Next inline scripts; no XSS vector found (no `dangerouslySetInnerHTML`, no user HTML rendered; email HTML is escaped) |
| S6 | Countdown gate is client-side UX | Informational | `/` | **By design and documented.** The birthday JS chunk is fetchable by a determined person before midnight. Truly private content is server-protected (S7–S9). |
| S7 | Timed letters | — | `/api/letters/[id]` | **Verified**: bodies only in a server module; 423 before release (server clock); not in client bundles (grep of `.next/static`); preview requires the env key |
| S8 | Her notes | — | `/api/feedback`, RLS | **Code-verified**: inserted only with the service-role key on the server; readable only by `is_owner()`; no read API; validated, rate-limited (6/h/IP per instance), honeypot, UUID idempotency. **Live RLS BLOCKED** (no Supabase). |
| S9 | Shared board identity | — | RLS + triggers | **Code-verified**: identity from the verified JWT email, never from client input; `created_by` / `completed_by` set by triggers; only members can select, insert, update or delete. **Live BLOCKED.** |
| S10 | Service-role key exposure | — | bundles | **Verified**: `SUPABASE_SERVICE_ROLE_KEY` is referenced only in a server route; not present in `.next/static` |
| S11 | Personal email addresses | — | bundles, metadata | **Verified**: not in client bundles or metadata. They're present in `supabase/migrations/0001_birthday.sql` (needed to seed members). **Keep the GitHub repo private.** |
| S12 | SQL injection | — | — | None: all queries go through supabase-js (parameterised) or static SQL |
| S13 | Open redirects | — | auth | `emailRedirectTo` is the current page URL; Supabase only allows URLs on the configured allow-list (README §4) |
| S14 | Error leakage | — | APIs | Generic messages only; no stack traces returned |
| S15 | Dependencies | — | npm | `npm audit`: 0 vulnerabilities |
| S16 | Permissions | — | browser | Microphone and camera are never requested (cake is tap-only); Permissions-Policy forbids them |

## External verification needed

1. After creating the Supabase project and running the migration, sign in once with each email and confirm: Bhavishya cannot open `/notes` data; Arjun can; a third email sees "This space is private".
2. Turn off public sign-ups in Supabase (README §4.5) for defence in depth.
3. Keep the repository private.
