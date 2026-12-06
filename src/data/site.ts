/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL CONFIG — edit names, dates and headline copy here.
 * ─────────────────────────────────────────────────────────────
 */
import { zonedTimeToUtc } from "@/utils/time";

export const site = {
  title: "For Bhavishya, On December 7",
  subtitle: "A little universe, made entirely for you.",
  her: "Bhavishya",
  me: "Arjun",

  /** Her local timezone — everything birthday-related is computed in this zone. */
  herTimeZone: "Australia/Melbourne",
  herCity: "Melbourne",
  myTimeZone: "Asia/Kolkata",
  myCity: "India",

  birthday: { year: 2026, month: 12, day: 7 },

  /** The day our relationship began. */
  together: { year: 2019, month: 1, day: 26, label: "26 January 2019" },
} as const;

/** Midnight at the start of December 7 in Melbourne (UTC ms). */
export const BIRTHDAY_START_MS = zonedTimeToUtc(
  site.birthday.year,
  site.birthday.month,
  site.birthday.day,
  0,
  0,
  site.herTimeZone,
);

/** Midnight at the end of December 7 in Melbourne (UTC ms). */
export const BIRTHDAY_END_MS = zonedTimeToUtc(
  site.birthday.year,
  site.birthday.month,
  site.birthday.day + 1,
  0,
  0,
  site.herTimeZone,
);

/**
 * The eight timed letters. Letter n (0-based) opens at
 * LETTERS_START (Melbourne wall-clock) + n × LETTER_INTERVAL_HOURS.
 * Default: 00:00, 03:00, 06:00 … 21:00 on December 7, Melbourne time.
 */
export const LETTERS_START = { hour: 0, minute: 0 };
export const LETTER_INTERVAL_HOURS = 3;

export function letterReleaseMs(index: number): number {
  // Computed from the Melbourne wall clock for each slot, so a DST change
  // in the middle of the day would still land on the intended local hour.
  const totalMinutes = LETTERS_START.hour * 60 + LETTERS_START.minute + index * LETTER_INTERVAL_HOURS * 60;
  const dayOffset = Math.floor(totalMinutes / (24 * 60));
  const minutesOfDay = totalMinutes % (24 * 60);
  return zonedTimeToUtc(
    site.birthday.year,
    site.birthday.month,
    site.birthday.day + dayOffset,
    Math.floor(minutesOfDay / 60),
    minutesOfDay % 60,
    site.herTimeZone,
  );
}

export const navItems = [
  { id: "home", label: "Home" },
  { id: "birthday", label: "Birthday" },
  { id: "story", label: "Our Story" },
  { id: "reasons", label: "100 Reasons" },
  { id: "letters", label: "Letters" },
  { id: "future", label: "Our Future" },
  { id: "surprise", label: "A Little Surprise" },
] as const;
