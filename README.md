# For Bhavishya, On December 7

*A little universe, made entirely for you.* A digital keepsake for Bhavishya's 24th birthday, by Arjun.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Anime.js 5, Framer Motion (existing transitions only), Lucide icons, Supabase (optional, for shared and private features), jsPDF and Astronomy Engine.

---

## 1. Two experiences

| When (Melbourne time) | What she sees |
|---|---|
| **Before 00:00 on 7 Dec 2026** | **Only** the celestial countdown: a night sky, a ring of 24 hour-stars and 60 minute-stars that light up as time passes, a comet orbiting once a minute, her pet names, and the days, hours, minutes and seconds remaining. There's no nav and no birthday content, and none of it is in the page's HTML. |
| **At 00:00** | The clock lights up, the screen glows, and the gift appears: "It's your day, Bhavishya! Happy 24th Birthday!" |
| **Any visit after midnight** | The gift is waiting (the countdown is skipped). "Open Your Birthday Gift" unwraps it with an Anime.js sequence (ribbon, bow, lid, golden light, rising stars) and opens the birthday universe. |

**Time is authoritative.** The server decides the phase when it renders the page (`/` is dynamic). The browser then interpolates with `performance.now()`, a monotonic clock, and re-syncs with `/api/time` every minute, when the tab becomes visible again, and when the network returns. A wrong device clock, the visitor's timezone, background-tab throttling and refreshes can't change the result. Melbourne's daylight saving comes from the IANA database (`Intl`), with no hardcoded offsets.

**This is an experience gate, not a security boundary.** The birthday code ships as a separate JavaScript chunk that loads only after the gift opens, but a determined person could still find it. The genuinely private things are protected on the server: the timed letters, her notes, and the shared board.

### Testing the midnight moment (development only)

```
npm run dev
http://localhost:3000/?simulate=10      → midnight in 10 seconds
http://localhost:3000/?simulate=after   → straight to the gift
```

`simulate` is ignored in production builds (`NODE_ENV === "production"`).

---

## 2. Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node 20 or newer. Without any environment variables, everything works except the shared and private features. Those show clear, honest "not set up yet" states (see §4).

---

## 3. What's inside, after the gift opens

| Section | Highlights |
|---|---|
| **Birthday hero** | 24th-birthday greeting with her pet names, a line-by-line birthday message, an interactive cake (tap, no microphone), a hidden secret envelope, a **wish garden** (12 wishes, no repeats), six "A Day That Belongs to You" moments, and **Twenty-Four, and Becoming** (her growth, facts only) |
| **Main letter** | The envelope arrives and settles, flips to show the wax seal, the seal breaks, the flap opens, the letter slides out and unfolds, and the signature draws itself. **Receive Your Letter** then offers **PDF download** (real A4 file via jsPDF), **Print** (dedicated A4 print stylesheet), **Copy**, **Share**, **Read again** and **Back**. Skippable at every stage. |
| **The Story of Us** | Ten expanded chapters (intro, narrative and ending, all factual), with Republic Day as the emotional centre and the exact quote. **Watch it like a film** opens full-screen film mode: title cards, camera moves (push, pull, pan, rise), subtitles, play/pause/resume, previous and next chapter, restart chapter, skip, music, and a narration toggle. It never autoplays with sound. |
| **Memory Gallery** | Ten moments, each opening into its full story |
| **Frame of Us** | A storybook keepsake: 6 themes × 4 backgrounds × 4 expressions, a hidden message, full screen, **PNG download**, **print**, and **save favourite** |
| **100 Reasons** | The **lantern festival**: 100 lanterns over a lake in 10 themes. Tap one and it rises and glows, then unfolds into a paper note. Includes **Surprise Me** (no repeats until all are seen), favourites, per-theme and overall progress, revisit all, start again, and a completion moment where all 100 gather into a heart. |
| **Eight letters** | Each has its own cover art, colours, preview line and paper style (folded letter, postcard, diary, sticky note, airmail, parchment, dream paper, night sky) |
| **A Thousand Things Still Waiting for Us** | Shared dream board: pin dreams (title, description, 10 categories, target date, sticker), Planned / In progress / Completed, favourites, a "Lived" gallery, a "What should we do next?" picker, recent activity, and "Added by Arjun / Bhavishya" with a portrait and timestamp |
| **Two Hearts, One Sky** | A real star chart (see §6) |
| **The Final Chapter** | Six movements: looking back, celebrating her, your present, your future (as dreams), the final letter, and the final reveal. Replayable. |
| **Keepsakes** | Shortcuts to everything worth revisiting, plus a printable and downloadable **birthday card** |
| **Before You Leave, One Little Thing…** | Her private note to you (see §4) |

Music is an original music-box lullaby generated in the browser (`src/utils/musicBox.ts`). There are no audio files and nothing to license. It never autoplays; play, pause and mute are in the top bar and in the film.

---

## 4. Shared and private features (Supabase)

These need a free Supabase project. Without one, the site says so honestly:

- **Bucket list:** works on this device only, with a banner explaining that.
- **Her note:** shows "The note box isn't connected yet" and offers **Copy my note**, so her words are never lost.
- **Letter "opened" marks:** stay on her device. The letter schedule itself is always server-side.

### Set-up (about 10 minutes)

1. Create a project at https://supabase.com.
2. **SQL Editor → New query**: paste `supabase/migrations/0001_birthday.sql` and run it. It creates `members` (seeded with your two email addresses), `bucket_items`, `letter_opens` and `feedback`, with row-level security, triggers and a realtime publication.
3. **Authentication → URL configuration**: set **Site URL** to your production URL (e.g. `https://for-bhavishya.vercel.app`) and add it under **Redirect URLs**, plus `http://localhost:3000` for local testing.
4. **Authentication → Providers → Email**: keep it enabled (magic links).
5. **Recommended:** under **Authentication → Users**, use **Invite user** for both addresses, then turn off new sign-ups (**Authentication → Sign In / Providers → Allow new users to sign up**). Even without this, row-level security means only the two member emails can read or change anything.
6. **Project Settings → API**: copy the URL, the `anon` key and the `service_role` key into your environment (see §5).

### How identity and privacy work

- Sign-in is a **magic link sent to the email address**. Identity comes from that verified email, never from a dropdown.
- "Added by" and "Completed by" are **set by database triggers** from the signed-in user, so they can't be spoofed from the browser.
- Only the two members can read or write the board (RLS `is_member()`).
- Her notes are written **only by the server** (`/api/feedback`, using the service-role key) and are **readable only by the owner** (RLS `is_owner()`, which is you). There's no public API for reading them.
- **Your private archive:** `https://<your-site>/notes`. It isn't linked anywhere. Sign in with your email to read her notes.
- `/api/feedback` validates and trims every field, rate-limits to 6 notes per IP per hour, uses a hidden honeypot field against bots, and an idempotency key so a double tap can't save the same note twice.

### Optional: email when she sends a note

Create a key at https://resend.com, verify a sending domain, and set `RESEND_API_KEY`, `FEEDBACK_NOTIFY_TO` (your address) and `FEEDBACK_NOTIFY_FROM`. Nothing is emailed unless all three are set. The note is always saved first; the email is only a notification.

---

## 5. Environment variables

Copy `.env.example` to `.env.local` for local use, and add the same values in Vercel under **Settings → Environment Variables**.

| Variable | Where it's used | Required? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | browser + server | For shared and private features |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser | Same (safe to expose; RLS protects data) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** (`/api/feedback`) | To save her notes. **Never** prefix with `NEXT_PUBLIC_`. |
| `RESEND_API_KEY`, `FEEDBACK_NOTIFY_TO`, `FEEDBACK_NOTIFY_FROM` | server | Optional email |
| `LETTERS_PREVIEW_KEY` | server | Optional: `/?preview=KEY` unlocks all eight letters so you can proofread |

---

## 6. The star map: what's real and what isn't

- **Real:** 1,627 stars down to magnitude 5, with names and conventional constellation figures, from the d3-celestial dataset (Olaf Frohn, BSD-3-Clause, derived from Hipparcos and IAU names; `public/sky/`). Positions are converted from J2000 to the observer's altitude and azimuth with **Astronomy Engine** (precession and refraction included) for the chosen place and time. The Milky Way band follows the true galactic equator.
- **Reference, not a recorded moment:** the exact time and place you looked up on 26 January 2019 aren't known, so the default is **9:00 pm IST over Chennai**, and the page says so. Change the place (Chennai, Coimbatore, Melbourne) and time, or switch to **Melbourne tonight**. Defaults live in `src/data/sky.ts`.
- **Artistic:** the gold dashed line between "Arjun's star" (Sirius) and "Bhavishya's star" (Canopus) is labelled as decoration, not a constellation. She can choose different stars.
- **Why 2D, not Three.js:** a planisphere (zenith in the centre, horizon at the rim) is far easier to read on a phone than a 3D dome, and costs a fraction of the CPU and battery. The catalogue loads lazily, only when the section approaches.

---

## 7. Editing the content

Everything personal is in `src/data/`. You never need to touch a component to change wording.

| File | Contents |
|---|---|
| `site.ts` | Names, dates, timezones, letter schedule (`LETTERS_START`, `LETTER_INTERVAL_HOURS`), nav |
| `gate.ts` | Countdown and gift wording, pet names |
| `birthday.ts` | Hero, birthday message, wishes, secret note, growth, day moments, **main letter**, **finale** (including the final letter), star notes |
| `story.ts` | Ten chapters: intro, paragraphs, ending, film shots and subtitles, optional `narration` audio path |
| `reasons.ts` | The 100 reasons (10 themes × 10, with lantern colours) |
| `letterMeta.ts` | Eight letters: titles, previews, colours, paper styles |
| `letters.server.ts` | **Bodies** of the eight letters (server-only) |
| `frames.ts` | Frame of Us themes, backgrounds, expressions, hidden messages |
| `bucketList.ts` | Categories, stickers, first dreams |
| `sky.ts` | Star-map locations, reference time, your two stars |
| `feedback.ts` | Note questions, reactions, confirmation text |
| `illustrations.ts` | Optional painted-image overrides (§9) |

Two honest wording choices: the finale says **"Almost eight years behind us"** (on Dec 7, 2026 it's about 7 years 10 months since Jan 26, 2019), and the star map labels its default time as a reference.

---

## 8. Narration and video

- **Narration:** film mode plays a chapter's recording if you add one, e.g. put `ch3.mp3` in `public/narration/` and set `narration: "/narration/ch3.mp3"` on chapter 3 in `story.ts`. Only use real recordings of your own voice; nothing is synthesised. Subtitles always work without audio.
- **Video:** no video-generation tool was available while building this, so the film is made from the original vector scenes with camera moves. `docs/VIDEO_MANIFEST.md` lists every shot, with prompts and the character references to use if you generate real clips later.

---

## 9. Illustrations

Every picture is an original vector illustration drawn in code (`src/components/illustrations/`), with one `<Character>` component for both of you. That keeps faces, hair and complexion consistent across ages and outfits (`docs/CHARACTER_BIBLE.md`). No photographs are used anywhere. To swap a scene for a painted version, save it to `public/illustrations/<scene>.webp` and register it in `src/data/illustrations.ts` (prompts in `docs/ASSET_MANIFEST.md`).

---

## 10. Deploy (Vercel)

1. Push to GitHub. Keep the repo **private**: the letter bodies and member emails are in the source.
2. Import it at https://vercel.com/new (defaults are fine).
3. Add the environment variables from §5.
4. Deploy. Every later `git push` redeploys automatically.

---

## 11. What was tested

- Countdown before midnight, a simulated 10-second approach, the midnight transition, the gift opening, and refresh after midnight going straight to the gift. The simulation is confirmed ignored in production. The pre-midnight HTML contains no birthday content.
- Release times verified for `Australia/Melbourne` (letter 1 at 00:00 AEDT = 18:30 IST on 6 Dec).
- Letter API returns `423 Locked` before release; preview key works; letter bodies are absent from client bundles; no secrets or emails in client bundles.
- Cake, secret envelope, wish garden, envelope stages, PDF download (real file), print layout (rendered to A4), film mode, Frame PNG download, lanterns and reveals, all eight letter styles, dream board add / complete / favourite / picker (local mode), star selection, finale movements, keepsake card, feedback validation and the honest not-configured path.
- Desktop (1280–1440 px) and phone (390 px): no horizontal overflow after fixing a grid min-width bug. Reduced motion respected throughout.
- **Not testable here:** a live Supabase project (realtime, magic links, RLS) and Resend delivery, because no credentials exist in this environment. The SQL and integration code are complete, but please run the set-up in §4 and try both accounts once. Safari, Firefox and real iOS/Android devices weren't available either; Chromium desktop and mobile emulation were used.

---

## 12. Project structure

```
src/
  app/            page (server-timed gate), layout, globals.css (incl. print), /notes, API routes
  components/
    gate/         CelestialCountdown, GiftBox, GateSky, BirthdayGate
    birthday/     MessageSequence, WishGarden, SecretEnvelope
    letter/       LetterPrint         print/  PrintProvider
    story/        StoryFilm           frame/  FrameArt
    bucket/       useBucketBoard      sky/    skyMath
    keepsake/     BirthdayCard        illustrations/  Character, scenes, primitives
    ui/           Modal, Reveal, Confetti, StarField, SectionHeading
  sections/       Hero, BirthdayDay, Growth, Countdown, BirthdayLetter, OurStory, Gallery,
                  FrameOfUs, Reasons, Letters, BucketList, StarMap, Finale, Keepsakes, Feedback
  data/           all editable content (§7)
  lib/supabase/   client, useMember (magic-link auth + membership)
  hooks/ utils/   server clock, local storage, timezone maths, PDF, SVG→PNG, music box
supabase/migrations/0001_birthday.sql
public/sky/       star catalogue + licence
docs/             CHARACTER_BIBLE.md, ASSET_MANIFEST.md, VIDEO_MANIFEST.md
```
