# Setup Guide: test locally, then make everything fully work

Commands are for **Windows PowerShell**, run from `Downloads\website\birthday`.

---

## Part A: Test the entire website locally (about 5 minutes, no accounts needed)

### A1. Install and create your local env file

```powershell
cd "$HOME\Downloads\website\birthday"
npm install
Copy-Item .env.example .env.local
notepad .env.local
```

In `.env.local`, set just this one line for now, then save:

```
LETTERS_PREVIEW_KEY=test
```

### A2. Start the dev server

```powershell
npm run dev
```

### A3. Open these links in Chrome

| Link | What you'll see |
|---|---|
| `http://localhost:3000` | The real thing: before midnight in Melbourne, **only the countdown** |
| `http://localhost:3000/?simulate=10` | Watch midnight happen: the countdown hits zero in 10 s, the screen lights up, and the gift appears |
| `http://localhost:3000/?simulate=after&preview=test` | **The full site**: open the gift. `preview=test` also unlocks all eight timed letters so you can read them. |
| `http://localhost:3000/notes` | Your private notes page (needs Supabase, Part B) |
| `http://localhost:3000/anything` | The themed 404 page |

`simulate` only works in development. The deployed site always uses the real Melbourne time.

**Without Supabase, in local testing:**
- The bucket list works but saves on this browser only, with a banner explaining that.
- "Send My Little Note" shows an honest "not connected yet" message and a **Copy my note** button.

That's expected; Part B makes them shared and private.

### A4. Test on a phone-sized screen

- **Quickest:** in Chrome press **F12**, then **Ctrl+Shift+M** (device toolbar), and pick an iPhone or Pixel.
- **On your real phone (same Wi-Fi):**
  1. Run `ipconfig` and note the IPv4 address (e.g. `192.168.1.23`).
  2. In `.env.local`, set `DEV_ORIGINS=192.168.1.23`.
  3. Run `npm run dev -- -H 0.0.0.0`.
  4. On the phone, open `http://192.168.1.23:3000/?simulate=after&preview=test`.
  5. If it doesn't load, allow Node.js through Windows Firewall when prompted.

### A5. Reset your test progress

Lit lanterns, favourites, the local bucket list and "letter received" are saved in the browser. To start fresh: **F12 → Application → Storage → Clear site data**, or use an Incognito window.

### A6. Optional checks

```powershell
npm test            # 20 unit tests (timezone, letter schedule, validation, content)
npm run typecheck   # TypeScript
npm run build       # production build
npm start           # run the production build at http://localhost:3000
```

The browser journey tests (`tests/e2e/journeys.py`) need Python + Playwright: `pip install playwright`, then `python tests/e2e/journeys.py http://localhost:3000` while `npm run dev` is running with `LETTERS_PREVIEW_KEY=test`. Set `CHROME` to your Chrome path if needed.

---

## Part B: Make the shared and private features fully work (about 20 minutes)

This covers the **shared bucket list** (live on both phones), **letter "opened" marks across devices**, **saving her note**, and **your private `/notes` page**.

### B1. Create the Supabase project

1. Go to https://supabase.com, sign up (free), and click **New project**. Pick a region near you (e.g. Mumbai or Sydney), set a database password, and save it somewhere safe.
2. Open **SQL Editor → New query**, paste the whole of `supabase/migrations/0001_birthday.sql`, and click **Run**. You should see "Success". This creates the tables and security rules, and registers your two emails as the only members.

### B2. Copy the keys into `.env.local`

Go to **Project Settings → API** (or **API Keys**) and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=        ← "Project URL"
NEXT_PUBLIC_SUPABASE_ANON_KEY=   ← "anon" / "publishable" key
SUPABASE_SERVICE_ROLE_KEY=       ← "service_role" / "secret" key (keep private)
```

Restart `npm run dev` after editing `.env.local`.

### B3. Let Supabase email the sign-in link to Bhavishya (required)

Supabase's built-in email sender only delivers to members of your Supabase team and allows about 2 emails an hour, so **Bhavishya would never receive her sign-in link** without this step. The simplest fix is your Gmail:

1. On your Google account, turn on **2-Step Verification**. Then open https://myaccount.google.com/apppasswords, create an app password named "Supabase", and copy the 16-character code.
2. In Supabase, go to **Authentication → Emails → SMTP Settings → Enable custom SMTP** and enter:
   - Host `smtp.gmail.com`, Port `465`
   - Username: your Gmail address
   - Password: the 16-character app password
   - Sender email: your Gmail address
   - Sender name: `Arjun 💌`
3. Save. Supabase tests the connection when you save.

(Any SMTP provider works instead, e.g. Resend or Brevo with your own domain.)

### B4. Tell Supabase which addresses it may redirect to

Go to **Authentication → URL Configuration**:

- **Site URL:** your Vercel URL once you have it (e.g. `https://for-bhavishya.vercel.app`). Use `http://localhost:3000` until then.
- **Redirect URLs:** add `http://localhost:3000/**` and `https://YOUR-VERCEL-URL/**`. If you test from your phone, also add `http://192.168.1.23:3000/**` (your IP).

### B5. Lock it down (recommended)

1. **Authentication → Users → Invite user**: invite both email addresses.
2. Then turn **off** "Allow new users to sign up" (under **Authentication → Sign In / Providers**).

Even without this, the database only lets those two emails read or change anything, but it's tidier.

### B6. Test the shared features locally

1. Open `http://localhost:3000/?simulate=after` and open the gift.
2. Scroll to **A Thousand Things Still Waiting for Us**, enter your email, and click the link in your inbox **in the same browser**. You'll be signed in as Arjun, and the board fills with the starting dreams.
3. Add, edit, favourite and complete a dream. Refresh: it stays.
4. In an Incognito window (or another browser), sign in with Bhavishya's email if you can access it, or ask her later. Changes appear live in both windows.
5. Scroll to the note at the bottom, write a test note, and send it. You should see "Your little note has been safely delivered."
6. Open `http://localhost:3000/notes`, sign in with your email, and the note is there.
7. Optional: delete your test note in Supabase (**Table Editor → feedback**) so she starts clean.

### B7. Email you when she leaves a note (optional)

1. Sign up at https://resend.com **with arjunramesh163@gmail.com** and create an API key.
2. Set these in `.env.local`:
   ```
   RESEND_API_KEY=re_...
   FEEDBACK_NOTIFY_TO=arjunramesh163@gmail.com
   FEEDBACK_NOTIFY_FROM=Birthday Site <onboarding@resend.dev>
   ```
   Without a verified domain, Resend only sends to your own signup address, which is exactly who should receive this.
3. Sending one test note confirms it. (This sends a real email to you.)

---

## Part C: Deploy

1. Push: `git push`.
2. On https://vercel.com/new, import `arjun-unx/birthday`.
3. In **Settings → Environment Variables**, add every key from your `.env.local` **except** `DEV_ORIGINS`. Keep `LETTERS_PREVIEW_KEY` only if you want to proofread letters on the live site.
4. Deploy, then put the production URL into Supabase (step B4).
5. Open the live URL on your phone: you should see the countdown until 18:30 IST / 00:00 Melbourne.

---

## Quick reference: what each piece needs

| Feature | Works with no setup | Needs |
|---|---|---|
| Countdown, midnight, gift | ✔ | — |
| Birthday, letter (PDF / print), story film, frame, 100 reasons, star map, finale, keepsakes | ✔ | — |
| Eight timed letters | ✔ (server-timed) | — |
| Letter "opened" marks on both devices | this device only | Supabase (B1–B4), and she signs in once |
| Shared bucket list | this device only | Supabase (B1–B4) + SMTP (B3) |
| Saving her note + `/notes` | copy fallback | Supabase (B1–B4) |
| Email when she writes | — | Resend (B7) |

**Never share or commit** `.env.local`, the service-role/secret key, or your Gmail app password. Keep the GitHub repo private.
