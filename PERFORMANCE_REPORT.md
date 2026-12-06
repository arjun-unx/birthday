# Performance Report

## Measured

**Lighthouse 12, mobile preset (simulated mid-range phone, 4× CPU slowdown), production build, countdown page `/`:**

| Metric | Value |
|---|---|
| Performance score | 81 |
| First Contentful Paint | 0.8 s |
| Largest Contentful Paint | 3.7 s (87% "render delay"; LCP element = the handwritten pet-names line) |
| Total Blocking Time | 380 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 1.5 s |
| Time to Interactive | 3.9 s |
| JavaScript transferred | ~177 KB (gzip) |
| Accessibility / Best Practices | 100 / 100 |
| SEO | 60, solely because the site is noindex by design |

**Birthday experience (after opening the gift, desktop Chromium):**

| Metric | Before audit | After audit |
|---|---|---|
| DOM nodes on open | 10,455 | **7,477** |
| SVG scenes rendered immediately | 252 | only those near the viewport |
| JS heap on open | 53 MB | (not re-measured) |

The birthday experience is a separate JavaScript chunk, loaded only after the gift opens (and preloaded while she looks at the gift), so it doesn't affect the countdown's load.

## Improvements made

- Lazy rendering of off-screen illustrations (IntersectionObserver, 800 px margin); scenes that change in view (film, carousels, finale, modals) opt out.
- Removed the star-map layout shift (CLS) when the catalogue loads.
- The star catalogue (80 KB) is fetched only when the section approaches; jsPDF is imported only when "Download PDF" is pressed.

## Bottlenecks and remaining opportunities

1. **Countdown LCP 3.7 s on throttled mobile.** Main thread: ~1.7 s "Other", ~1 s script evaluation, mostly hydrating the large star-field SVG (230 stars plus fireflies) and the countdown, then the Caveat font swap re-renders the LCP line. Options: render the star field as a CSS/background image or canvas; preload the Caveat font; reduce initial star count on small screens. Not changed this close to the birthday to avoid risking the live countdown.
2. Many decorative SVG `twinkle` and `floaty` CSS animations run in parallel; they're transform/opacity-only (GPU-friendly) and switched off under reduced motion.
3. Database queries: not measurable without Supabase. The schema has indexes on `created_at` and `category`; the board loads a single small table.
