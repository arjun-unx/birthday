# For Bhavishya, On December 7

*A little universe, made entirely for you.*

An illustrated birthday website for Bhavishya, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

---

## 1. Run it locally

You need Node.js 20 or newer.

```bash
cd birthday
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## 2. What's inside

| Section (nav) | What it does |
|---|---|
| **Opening** | Night-sky intro that spells out her birthday, with a travelling star. Includes "Skip intro" and an optional music-box tune. |
| **Home** | Main birthday hero illustration plus an interactive cake. Tap the candles or "Blow them all out" to get the wish and confetti. |
| **Birthday** | Six illustrated "A Day That Belongs to You" chapters, a live **Melbourne-time countdown** (before, during and after Dec 7, never negative), and the main **birthday letter** in an envelope. |
| **Our Story** | Ten-chapter interactive timeline with a sticky chapter rail. Chapter 3 (Republic Day) is a six-frame cinematic sequence ending on the exact quote. Followed by a 10-item **memory gallery** with a lightbox. |
| **100 Reasons** | Ten categories × ten reasons as folded notes, with a progress bar, **Surprise Me**, and a "Read all 100" view. Progress is saved on her device. |
| **Letters** | Eight timed letters, opening every 3 hours on Dec 7 (Melbourne). |
| **Our Future** | Dream-board bucket list (add, complete, un-complete, categorise, delete, progress) and the "Two Hearts, One Sky" star map. |
| **A Little Surprise** | The finale. |

## 3. Editing the words

All personal content lives in `src/data/`, separate from the UI:

| File | Contents |
|---|---|
| `site.ts` | Names, birthday date, timezones, letter schedule, nav labels |
| `birthday.ts` | Opening lines, hero copy, cake wish, the six day moments, countdown copy, **main letter**, star-map notes, **finale** |
| `story.ts` | All ten story chapters and gallery captions |
| `reasons.ts` | The 100 reasons |
| `letterMeta.ts` | Titles and hints of the eight timed letters (public) |
| `letters.server.ts` | **Bodies** of the eight timed letters (server-only, never sent early) |
| `bucketList.ts` | Starting bucket-list items and categories |
| `illustrations.ts` | Optional image overrides (see §5) |

One deliberate wording change: the finale says **"Almost eight years behind us"** rather than "Eight years behind us". On Dec 7, 2026 it's about 7 years 10 months since Jan 26, 2019. To use your original line, change `finale.closing[0]` in `birthday.ts`.

## 4. How the timed letters work (and their limits)

- **Schedule:** letter *n* opens at `00:00 + 3n hours` on **7 Dec 2026, Australia/Melbourne**: 12 am, 3 am, 6 am, 9 am, 12 pm, 3 pm, 6 pm and 9 pm. The times are computed with the IANA timezone database (`Intl`), with no hardcoded offsets, so daylight saving is handled automatically. To change the start time or interval, edit `LETTERS_START` / `LETTER_INTERVAL_HOURS` in `site.ts`.
- **Server-gated:** the letter text is in `letters.server.ts` and is only returned by `/api/letters/[id]` once the **server's** clock has passed the release time. Before that, the API answers `423 Locked`. Changing the phone's clock, refreshing, or reading the page source won't reveal a letter early.
- **Clock:** the countdowns sync to `/api/time`, so a wrong device clock doesn't skew them.
- **Refresh-safe:** release times are fixed moments, so nothing resets. "Read" marks are kept in her browser's localStorage.
- **No notifications:** the site doesn't send push notifications or messages. She sees new letters when she opens the site. If you want her to know, send her a text at those times.
- **Needs a server:** this only works on a host that runs Next.js API routes (Vercel, Netlify, or `npm start`). A pure static export won't deliver letters.

### Proofreading before the day (preview mode)

Set an environment variable `LETTERS_PREVIEW_KEY` (for example in `.env.local`, or in your host's dashboard), then open:

```
https://your-site/?preview=YOUR_KEY
```

All eight letters unlock for you only. Without the key nothing changes. Keep the key private.

## 5. Illustrations: how to replace them

Every picture on the site is an **original vector illustration** drawn in code (`src/components/illustrations/`). A single `<Character>` component draws both of you, so faces, hair and skin tone stay consistent across ages (school, college, adult) and outfits. No photographs or downloaded images are used anywhere.

To swap any scene for a painted illustration:

1. Create the image. `docs/ASSET_MANIFEST.md` has a ready-to-use prompt for every scene. Use a 3:2 ratio, ideally 2400×1600, in WebP or AVIF.
2. Save it in `public/illustrations/`, e.g. `public/illustrations/birthday-hero.webp`.
3. Register it in `src/data/illustrations.ts`:
   ```ts
   export const illustrationOverrides = {
     "birthday-hero": "/illustrations/birthday-hero.webp",
   };
   ```

The new image then appears everywhere that scene is used: hero, story, gallery and lightbox. Remove the entry to go back to the vector version.

**Reference photos:** the five reference photos mentioned in the brief weren't included with the request, so the characters are drawn from the written descriptions. To fine-tune a character (hair shape, skin tone, outfits), edit the constants at the top of `src/components/illustrations/Character.tsx` (`SKIN`, `HAIR`, `OUTFITS`). Keep the photos themselves out of `public/`: they should never ship with the site.

## 6. Deploy publicly (recommended: Vercel, free)

The easiest route, with full support for the timed letters:

1. Push this folder to a GitHub repository (private is fine).
2. Go to https://vercel.com/new, import the repository, and keep the defaults (it detects Next.js).
3. *(Optional)* Under **Settings → Environment Variables**, add `LETTERS_PREVIEW_KEY`.
4. Click **Deploy**. You get a link like `https://for-bhavishya.vercel.app`, which you can rename in project settings.

Without GitHub: `npm i -g vercel`, then run `vercel` and later `vercel --prod` inside the folder.

**Netlify** also works (it supports Next.js API routes automatically). Avoid plain static hosts such as GitHub Pages, because the letters need the server.

**Timing:** December 7 begins in Melbourne at **6:30 pm IST on December 6**. Deploy and test the link on your own phone before then.

## 7. Persistence and what's device-only

| Feature | Where it's saved | Notes |
|---|---|---|
| Reasons discovered | Her browser (localStorage) | Per device |
| Letters marked as read | Her browser | Per device. The release schedule itself is server-side. |
| Bucket list | Her browser | **Doesn't sync** between her phone and yours. Shared, synced editing would need a database (e.g. Vercel KV, Supabase or Firebase) plus a small API. The data model in `bucketList.ts` is ready for that. |

## 8. Music

The optional music is an **original music-box lullaby generated in the browser** with the Web Audio API (`src/utils/musicBox.ts`). There are no audio files and no copyrighted music. It never autoplays: it starts only if she leaves "Play a soft music-box tune" ticked and taps **Enter**. Play/pause and mute stay in the top bar.

## 9. Accessibility and performance

- Semantic sections and headings, labelled buttons, keyboard-operable candles and stars, focus-trapped dialogs that close with Esc, live regions for countdowns and progress.
- `prefers-reduced-motion` turns off animation site-wide (Framer `MotionConfig` plus CSS).
- No raster images, so there are no heavy downloads. The illustrations are lightweight SVG. If you add painted images, `next/image` lazy-loads and optimises them.
- Tap targets are at least 44 px. Tested at 390 px (phone) and 1440 px (desktop) with no horizontal overflow.

## 10. Project structure

```
src/
  app/                 layout, page, global styles, API routes (/api/time, /api/letters)
  components/          Nav, Opening, cake, cinematic sequence, carousel, audio controls
    illustrations/     Character.tsx (both characters), primitives.tsx, scenes.tsx (27 scenes), Scene.tsx
    ui/                Reveal, Modal, Confetti, StarField, SectionHeading
  sections/            Hero, BirthdayDay, Countdown, BirthdayLetter, OurStory, Gallery,
                       Reasons, Letters, BucketList, StarMap, Finale
  data/                all editable content (see §3)
  hooks/               useServerClock, useLocalStorage
  utils/               timezone maths, seeded random, music box
docs/
  ASSET_MANIFEST.md    every illustration, where it's used, and a generation prompt
  CHARACTER_BIBLE.md   character and design-system reference
```
