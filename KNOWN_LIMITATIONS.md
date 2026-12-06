# Known Limitations

## Blocked: missing credentials or services
- **Supabase not configured** (no URL or keys anywhere): the shared live bucket list, two-account sync, realtime updates, RLS enforcement, cross-device "letter opened" marks, saving her note, and the `/notes` archive data are **code-complete but unverified**. Without configuration: the board works on one device, letter marks stay on her device, and her note shows an honest error with a "Copy my note" fallback.
- **Resend not configured**: email notification is unverified; **no real emails were sent**. The note is always saved first; email is only a notification.
- **Narration audio**: none provided. The film's narration toggle stays disabled until real recordings are added (no synthetic voice by design).
- **Reference photos and image/video generation**: none were available. Characters are original vector art drawn from your written descriptions; `docs/ASSET_MANIFEST.md` and `docs/VIDEO_MANIFEST.md` list replacement requirements and prompts.

## Blocked: browsers and devices
- Tested in Chromium only (desktop and mobile emulation, touch on). **Not tested:** Safari / iOS (incl. the iOS audio-gesture fix and the print dialog), Firefox, Android Chrome on hardware.

## Known design trade-offs
- The countdown gate is a user-experience gate, not a security boundary (the birthday code chunk is fetchable). Private items are protected on the server.
- First lines of the eight letters (their "preview" text) ship with the page by design; the full bodies don't.
- Rate limiting for notes is in memory, per server instance (fine at this scale; not a hard global limit).
- The shared board is last-write-wins if both of you edit the *same field of the same item* at the same moment; status and favourite updates are field-level, and realtime pushes the final state to both devices.
- Magic links must be opened in the same browser where sign-in started.
- No Content-Security-Policy header yet.
- No ESLint or Prettier configured; type checking (`tsc --strict`) and tests are the automated gates.
- `src/components/Opening.tsx` and the v1 `opening` / `starMap` exports in `src/data/birthday.ts` are superseded by the countdown gate and are currently unused. They're harmless and left in place.

## Not verified in production
Nothing was deployed by this audit. Everything above is **verified locally** unless marked otherwise. After you push, open the production URL once on your phone to confirm the countdown and Melbourne time.

## Email sign-in needs custom SMTP
Supabase's built-in sender only delivers to members of your Supabase organization (about 2 emails per hour). Without custom SMTP (SETUP_GUIDE.md §B3), Bhavishya will **not** receive her sign-in link. The setup guide uses a Gmail app password, which needs no domain.
