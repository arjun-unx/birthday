/**
 * Swap any built-in vector scene for a painted illustration.
 *
 * 1. Put the image in /public/illustrations/ (WebP or AVIF, 2400×1600 recommended, 3:2).
 * 2. Add an entry below, e.g.  "birthday-hero": "/illustrations/birthday-hero.webp"
 *
 * The site will use your image everywhere that scene appears (story, gallery, etc.).
 * Remove the entry to fall back to the vector scene.
 * See docs/ASSET_MANIFEST.md for the full list and a generation prompt for each one.
 */
import type { SceneKey } from "@/components/illustrations/scenes";

export const illustrationOverrides: Partial<Record<SceneKey, string>> = {
  // "birthday-hero": "/illustrations/birthday-hero.webp",
};
