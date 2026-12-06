# Audit Report — "For Bhavishya, On December 7"

*Release audit performed 6 December 2026, about an hour before the birthday unlocks (00:00 Melbourne = 18:30 IST).*
Companion reports: `TEST_REPORT.md`, `SECURITY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `KNOWN_LIMITATIONS.md`. Setup steps: `SETUP_GUIDE.md`.

## 1. Repository and Git state

- Branch `main`; working tree **clean and fully pushed** at the start of the audit (no uncommitted user work to preserve). No `.env` file exists locally.
- Commits before the audit: `65aa3db` → `2163a58` → `f974c44` → `d9904e9` → `ad89522`. Audit fixes: `e3542cd`. Reports: the commit containing this file.

## 2. Architecture overview

| Area | What's used |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 5 (strict) |
| Styling | Tailwind CSS 3.4, custom tokens in `tailwind.config.ts`, `globals.css` (incl. print stylesheet) |
| Animation | Anime.js 5 (timelines, SVG), Framer Motion 15 (section reveals and transitions), CSS keyframes. No Three.js (2D planisphere chosen deliberately; see report §6). |
| Data / backend | Next Route Handlers: `/api/time`, `/api/letters`, `/api/letters/[id]`, `/api/feedback`. Supabase (Postgres + Auth + Realtime) is optional, via `src/lib/supabase`. |
| Auth | Supabase email magic links; membership and roles enforced by RLS (`members` table) |
| Email | Resend REST API (optional, server-side only) |
| Astronomy | Astronomy Engine + d3-celestial star catalogue (`public/sky/sky.json`) |
| PDF / images | jsPDF (dynamic import) and SVG→canvas→PNG |
| Hosting | Designed for Vercel (dynamic `/`, server routes) |
| Tests | `node:test` + `tsx` unit tests (`npm test`); Playwright-Python journeys (`tests/e2e/journeys.py`) |
| Lint | No ESLint configured (Next 16 removed `next lint`); `npm run typecheck` / `npm run lint` run `tsc --noEmit` |

**Routes:** `/` (server-timed gate → gift → experience), `/notes` (private archive, unlinked), the four APIs above, and a themed 404 (`not-found.tsx`) and error page (`error.tsx`).

## 3. Feature audit matrix

Status key: PASS = verified in a real browser and/or by tests · PARTIAL = works, with a stated gap · BLOCKED = needs external credentials or devices.

| # | Feature | UI | Functionality | Backend | Mobile | Tests | Status |
|---|---|---|---|---|---|---|---|
| 1 | Countdown-only page before midnight (Melbourne) | ✔ | ✔ server-timed, monotonic clock, resync | `/api/time` | ✔ 320–414 px | unit + e2e A1–A2 | PASS |
| 2 | Midnight transition without refresh | ✔ | ✔ | — | ✔ | e2e A3 | PASS |
| 3 | After midnight → gift directly; refresh keeps gift | ✔ | ✔ | server render | ✔ | e2e B1–B2 | PASS |
| 4 | Gift opening (Anime.js) → site | ✔ | ✔ | — | ✔ | e2e A4/B3 | PASS |
| 5 | Dev-only `?simulate` ignored in production | — | ✔ | — | — | curl on prod build | PASS |
| 6 | Birthday hero, 24th greeting, pet names | ✔ | ✔ | — | ✔ | e2e B3 + content tests | PASS |
| 7 | Line-by-line birthday message | ✔ | ✔ | — | ✔ | manual browser | PASS |
| 8 | Cake (tap, no microphone) | ✔ | ✔ | — | ✔ | e2e B5 | PASS |
| 9 | Secret envelope | ✔ | ✔ | — | ✔ | manual browser | PASS |
| 10 | Wish garden (no repeats) | ✔ | ✔ | — | ✔ | e2e B6 | PASS |
| 11 | Day moments, Growth section | ✔ | static | — | ✔ | visual | PASS |
| 12 | In-site countdown section (during/after states) | ✔ | ✔ | — | ✔ | visual | PASS |
| 13 | Main letter: envelope stages, skip | ✔ | ✔ | — | ✔ | e2e D1 | PASS |
| 14 | Letter: PDF download (real file) | ✔ | ✔ text encoding verified | — | — | browser + pdftotext | PASS |
| 15 | Letter: print layout (A4) | ✔ | ✔ only the letter prints | — | — | e2e D3 | PASS |
| 16 | Letter: copy / share | ✔ | copy ✔; share uses Web Share or copies the link | — | — | e2e D2 | PASS (share sheet itself not automatable) |
| 17 | Story timeline + chapter rail | ✔ | ✔ | — | ✔ | visual + content tests | PASS |
| 18 | Story film mode (play, pause, prev/next, skip, subtitles, music) | ✔ | ✔ | — | ✔ portrait framing | e2e C1–C5 | PASS |
| 19 | Film narration | toggle disabled | needs real recordings | — | — | — | PARTIAL (by design) |
| 20 | Memory gallery + lightbox (keyboard, Esc) | ✔ | ✔ | — | ✔ | browser | PASS |
| 21 | Frame of Us (themes, bg, expressions, hidden msg, full screen) | ✔ | ✔ | — | ✔ | browser | PASS |
| 22 | Frame / card PNG download, print | ✔ | ✔ PNG verified (812 KB) | — | — | browser | PASS |
| 23 | 100 Reasons lantern lake (reveal, Surprise Me, favourites, progress, revisit, restart, completion) | ✔ | ✔ persists after refresh | localStorage | ✔ | e2e E1–E4, I3; content test (100 distinct) | PASS |
| 24 | Eight letters: schedule, lock/unlock, server gating | ✔ | ✔ | `/api/letters` | ✔ | unit (8 windows, delayed visit), curl 423/404, e2e G1 | PASS |
| 25 | Eight letters: "opened" sync across devices | ✔ | local ✔ | Supabase `letter_opens` | — | — | BLOCKED (no Supabase) |
| 26 | Bucket list: create / edit / status / favourite / delete / picker / activity (this device) | ✔ | ✔ persists after refresh | localStorage | ✔ | e2e F1–F3 | PASS |
| 27 | Bucket list: shared live board, auth, RLS, realtime, two accounts | ✔ | code complete | Supabase | — | — | BLOCKED (no credentials) |
| 28 | Star map (real catalogue, Astronomy Engine, zoom/rotate/select, keyboard picker) | ✔ | ✔ positions cross-checked | static JSON | ✔ | browser; Sirius alt/az checked vs independent calc | PASS |
| 29 | Finale (6 movements, final letter, replay) | ✔ | ✔ | — | ✔ | e2e H1–H4 | PASS |
| 30 | Keepsakes + birthday card | ✔ | ✔ | — | ✔ | browser | PASS |
| 31 | Her note: validation, honeypot, rate limit, idempotency | ✔ | ✔ honest error when not configured | `/api/feedback` | ✔ | unit (6) + curl + e2e H5 | PASS (save path) / BLOCKED (live DB) |
| 32 | Note email notification | — | code complete | Resend | — | — | BLOCKED (no key; no emails sent) |
| 33 | `/notes` private archive | ✔ | sign-in gate ✔ | Supabase RLS owner-only | ✔ | route loads; data path BLOCKED | PARTIAL / BLOCKED |
| 34 | Navigation (desktop + mobile menu, anchors, deep links) | ✔ | ✔ | — | ✔ | e2e B7, I1–I2 | PASS |
| 35 | Music (generated in browser, play/pause/mute, no autoplay) | ✔ | ✔ starts inside a tap | — | iOS unverified | browser | PASS (iOS BLOCKED) |
| 36 | Reduced motion | ✔ | ✔ CSS + MotionConfig + Anime guards | — | — | code review + earlier emulation | PASS |
| 37 | 404 / error pages, section error boundaries | ✔ | ✔ | — | ✔ | curl 404 | PASS |

37 features reviewed: **31 PASS**, **3 PARTIAL** (narration by design, share sheet, `/notes` data path), **4 BLOCKED** parts (Supabase live board, cross-device letter marks, email, real-device iOS audio). **0 FAIL** after fixes.

## 4. Issues found and fixed

| ID | Priority | Issue | Root cause | Files | Fix |
|---|---|---|---|---|---|
| A1 | P1 | One crashing section (e.g. a malformed Supabase URL) would blank the entire birthday page | No error isolation | `Experience.tsx`, new `ui/SectionBoundary.tsx`, `app/error.tsx` | Per-section error boundaries with a retry, plus a route error page |
| A2 | P1 (preventive) | `.env` / `.env.production` would be committed (only `.env*.local` ignored) | Incomplete `.gitignore` | `.gitignore` | Ignore `.env`, `.env.*`, keep `.env.example` |
| A3 | P2 | iOS Safari: music wouldn't start after the gift (started ~4 s after the tap), but UI showed "playing" | AudioContext created outside a user gesture; UI assumed success | `utils/musicBox.ts`, `gate/BirthdayGate.tsx`, `AudioControls.tsx`, `story/StoryFilm.tsx` | Start audio inside the tap; `play()` reports the real state; all controls subscribe to one source of truth |
| A4 | P2 | Bucket list items couldn't be edited (brief Scenario F) | Feature missing | `bucket/useBucketBoard.ts`, `sections/BucketList.tsx` | Edit dialog with validation and rollback on failure |
| A5 | P2 | Star map threw "radius (-18) is negative" when drawn before layout | No size guard | `sections/StarMap.tsx` | Skip draws until the canvas has a size (the ResizeObserver redraws) |
| A6 | P2 | Nav links to sections below the star map landed ~172 px off | Layout shift when the catalogue finished loading | `sections/StarMap.tsx`, `data/sky.ts` | Reserve the picker and credits from the first render |
| A7 | P2 | Star selection impossible without a pointer | Canvas-only interaction | `sections/StarMap.tsx` | "Find a bright star" select; position shows "below the horizon" when relevant |
| A8 | P2 | All 252 SVG scenes rendered at once after the gift (10,455 DOM nodes) | Eager rendering | `illustrations/Scene.tsx` (+ opt-outs in film, carousels, finale, modals) | Render scenes near the viewport only → 7,477 nodes on open |
| A9 | P2 | No security headers | Not configured | `next.config.mjs` | nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy (camera, microphone, geolocation, payment off), X-Robots-Tag on `/notes` and `/api/*` |
| A10 | P3 | A member could rewrite "completed by / when" on an already-completed item | Trigger only handled status changes | `supabase/migrations/0001_birthday.sql` | Preserve the original values while status stays completed |
| A11 | P3 | Countdown page had no `<h1>` | Name rendered as `<p>` | `gate/CelestialCountdown.tsx` | `<h1>BHAVISHYA</h1>` |
| A12 | P3 | In-site countdown heading said "Counting down…" on and after the day | Static label | `sections/Countdown.tsx` | Phase-aware heading |
| A13 | P3 | Unstyled default 404 | Not implemented | `app/not-found.tsx` | Themed 404 with a link home |
| A14 | P3 | Film music toggle and top-bar music button could disagree | Two local states | `musicBox.ts` subscribe | Shared state |
| A15 | P3 | No automated tests | — | `tests/*`, `package.json` | 20 unit tests + 43-check e2e suite |

Earlier in this session (pre-audit), a mobile horizontal-overflow bug (grid min-width) was found and fixed; the overflow sweep in `TEST_REPORT.md` confirms it stays fixed at all ten sizes.

## 5. Content audit

Checked against the facts you supplied (and enforced by `tests/content.test.ts` where possible):

- Section A / Section C, tuition in 9th–10th, 11th-standard first bench / floor / PT smiles, Republic Day House Captain award, the exact quote "I think we are in love." (26 Jan 2019), cheek pinch, 12th-standard focus, farewell bottle-spin arm-wrestle (first touch, lost first round), Chennai → Coimbatore (father's transfer), COVID calls up to 12 h/day, secret visits (no invented places), Australia / Master's in Data Science, a 4.5–5.5 h time difference, 27 Dec 2025 families found out, acceptance after about six months, future as dreams. ✔
- **Never** claims eight completed years ("almost / approaching" everywhere). ✔ 24th birthday consistent; pet names used together, in the intimate passages only. ✔
- Celebrates her individually (Growth section, letter, reasons themes). ✔
- No grammar or spelling errors found in the editable content files. The only deliberate reference value is the star-map time, which is labelled.

## 6. Remaining issues (not fixed)

See `KNOWN_LIMITATIONS.md` for detail. In summary: live Supabase, Resend and real-device checks are BLOCKED; there's no CSP header (needs nonce work); the throttled-mobile LCP on the countdown is 3.7 s; in-memory rate limiting is per serverless instance; the board is last-write-wins on simultaneous edits of the same item; `Opening.tsx` and the v1 `starMap`/`opening` data are now dead code (superseded by the gate; harmless, left in place); no ESLint.

## 7. Overall readiness

**READY WITH LIMITATIONS.** Everything she'll experience without signing in (countdown, midnight transition, gift, birthday, letter, story film, frame, reasons, eight timed letters, star map, finale, keepsakes) is verified locally in Chromium at ten viewport sizes, with tests passing. The shared board, cross-device letter marks, private note storage and email are code-complete but **unverified against a live Supabase / Resend project**. Until you configure them they degrade honestly (this-device board; "copy my note" fallback). Safari/iOS and Firefox weren't available for testing.
