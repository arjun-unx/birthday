/**
 * Star-map settings. The positions are computed from a real catalogue for the
 * chosen place and time. The exact time and place of January 26, 2019 weren't
 * recorded, so the default is an explicit, clearly-labelled reference.
 */
export interface SkyLocation {
  id: string;
  name: string;
  lat: number;
  lon: number;
  timeZone: string;
}

export const skyLocations: SkyLocation[] = [
  { id: "chennai", name: "Chennai, India", lat: 13.0827, lon: 80.2707, timeZone: "Asia/Kolkata" },
  { id: "coimbatore", name: "Coimbatore, India", lat: 11.0168, lon: 76.9558, timeZone: "Asia/Kolkata" },
  { id: "melbourne", name: "Melbourne, Australia", lat: -37.8136, lon: 144.9631, timeZone: "Australia/Melbourne" },
];

export const skyDefaults = {
  location: "chennai",
  /** Local wall-clock time at the chosen location. A reference, not a recorded moment. */
  date: { year: 2019, month: 1, day: 26, hour: 21, minute: 0 },
  /** Our two stars (by name). Both are above the horizon over Chennai on that evening. */
  ours: { arjun: "Sirius", bhavishya: "Canopus" },
};

export const skyCopy = {
  heading: "Two Hearts, One Sky",
  sub: "Different places. Different time zones. Still looking at the same sky.",
  lines: [
    "January 26, 2019. The beginning of our story.",
    "Somewhere beneath the same universe, two people began choosing each other.",
    "Today, we may be looking at the sky from different places, but we still share the same universe.",
  ],
  reference:
    "We don't know the exact minute we looked up that night, so this shows a reference moment: 9:00 pm over Chennai on 26 January 2019. Change the time and place below — the stars move to match.",
  source:
    "Star positions (J2000), names and constellation figures from d3-celestial by Olaf Frohn (BSD-3-Clause), derived from the Hipparcos catalogue and IAU names. Positions computed with Astronomy Engine (MIT).",
  ourLine: "The gold dashed line between our two stars is ours — an artistic touch, not an official constellation.",
};
