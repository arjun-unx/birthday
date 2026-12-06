# Test Report

Environment: Linux, Node 22.23, Chromium (Google Chrome) via Playwright for Python, local `next dev` (with `LETTERS_PREVIEW_KEY=test`) and a local production build (`next start`). No Supabase or Resend credentials were present.

## Commands executed and results

| Command | Purpose | Result |
|---|---|---|
| `npm audit` / `npm audit --omit=dev` | Dependency vulnerabilities | **0 vulnerabilities** |
| `npx tsc --noEmit` (`npm run typecheck`) | Type checking (strict) | **Pass**, 0 errors |
| ESLint | — | **Not run**: no ESLint configuration exists (Next 16 removed `next lint`); documented in KNOWN_LIMITATIONS |
| Prettier / format check | — | **Not run**: not configured |
| `npm test` (`node --import tsx --test tests/*.test.ts`) | Unit tests | **20 / 20 passed**, 0 failed, 0 skipped |
| `npm run build` | Production build | **Pass** (routes: `/` dynamic, `/notes` static, 4 API routes) |
| `curl` against `next start` | Headers, 404, APIs, prod gate | **Pass** (details below) |
| `python3 tests/e2e/journeys.py http://localhost:3100` | End-to-end journeys A–I | **43 / 43 checks passed** (final run; an earlier run found 7 failures, see below) |
| Overflow sweep (`/home/claude/audit1.py`, at 10 widths) | Responsive horizontal overflow | **Pass at all 10 widths** |
| Lighthouse 12 (mobile preset) on prod `/` | Performance / a11y / best practices | Perf 81 · A11y 100 · BP 100 · SEO 60 (noindex by design) |

## Unit tests (`tests/`)

**time.test.ts (8):** Melbourne midnight = 2026-12-06T13:00Z; = 18:30 IST; 24-hour day; offsets +10 (winter) / +11 (summer) from the IANA database; DST start day 4 Oct 2026; `remainingUntil` for 2d 3h 4m 5s, 1 s before, exactly at, and after the target (never negative); eight letters at 00,03,…,21 h Melbourne, 3 h apart, letter 1 = birthday start; a visit 7 h after midnight opens exactly letters 1–3.

**feedback.test.ts (6):** rejects empty/null/non-object; trims; whitelists questions and reactions (drops unknown keys and `<script>`); caps at 5,000 chars; idempotency key must be a UUID (SQL-ish strings rejected); honeypot flags spam.

**content.test.ts (6):** exactly 100 distinct reasons, 10 × 10; exact confession quote and 26 January 2019; chapters 1–10 in order, with 27 December 2025; no unqualified "eight years"; 24th + pet names; letter metadata and bodies 1–8.

## End-to-end journeys (final run: 43/43)

| Scenario | Checks |
|---|---|
| **A** Before the birthday | countdown visible; no nav or birthday content; transition at a controlled 6-second target **without refresh**; gift opens the site |
| **B** After midnight | skips the countdown; refresh keeps the gift; 24th greeting + pet names; initial DOM 7,477 nodes; cake wish; wish garden; all 6 nav anchors land under the header |
| **C** Story | film plays; pause holds; next → Republic Day; previous; skip closes; 0 broken images |
| **D** Letter | envelope stages → full letter; copy → clipboard contains the letter; print → PDF contains only the letter (no site chrome) |
| **E** 100 reasons | lantern reveal; Surprise Me; progress + favourite stored; persisted after full reload |
| **F** Bucket list (this-device mode) | create; edit; persisted after reload |
| **G** Letters | letter 5 opens via the preview key |
| **H** Finale + feedback | movement 1; final letter; final reveal text; replay; note shows an honest "not connected" error, **no false success**, copy fallback offered |
| **I** Mobile (360 px, touch) | menu opens; link navigates and closes the menu; reason modal fits the phone; no horizontal scroll |
| **Z** | no console or page errors across all journeys |

**Failures found by the first run and fixed:** (1) star-map canvas `arc` negative-radius exception → size guard; (2) nav anchors landing off-target → the test waited 0.7 s for a ~1.5 s smooth scroll (harness fix), and investigating it revealed a genuine 172 px layout shift from the star map, which is now fixed.

Not covered by e2e here, but verified manually earlier in this session: Frame of Us PNG download (812 KB file), letter PDF download (11 KB A4, text extracted correctly incl. em dashes), film portrait framing at 390 px, star selection by tap.

## Responsive sweep (site after opening the gift)

| Width | Gate overflow | Site overflow | Result |
|---|---|---|---|
| 320 | none | none | OK |
| 360 | none | none | OK |
| 375 | none | none | OK |
| 390 | none | none | OK |
| 414 | none | none | OK |
| 768 | none | none | OK |
| 1024 | none | none | OK |
| 1280 | none | none | OK |
| 1440 | none | none | OK |
| 1920 | none | none | OK |

## Production server checks (`next start`)

- Headers on `/`: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy` (camera, microphone, geolocation, payment disabled), `Cache-Control: private, no-store`; `/notes` sends `X-Robots-Tag: noindex, nofollow`.
- `/nope` → 404 with the themed page. `/?simulate=after` → countdown (the dev shortcut is ignored).
- `/api/letters` 200; `/api/letters/1` before midnight → **423**; `/99` and `/abc` → 404; a preview param with no key configured → 423.
- `/api/feedback`: GET → 405; malformed JSON → 400; empty → 422 (unit-tested); valid with no DB → 503 with an honest message.

## Not tested (and why)

- Live Supabase (magic links, RLS, realtime between two accounts, `letter_opens`, feedback storage, `/notes` data): **no credentials**.
- Resend email delivery: **no key; no emails sent**, per your instruction.
- Safari / iOS, Firefox, Android Chrome on real hardware: **not available here**. Chromium desktop and mobile emulation only.
- Native share sheet (`navigator.share`): not automatable; the copy-link fallback is exercised.
