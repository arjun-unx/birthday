/** Frame of Us — themes, backgrounds and wording. */
import type { Age, ArjunOutfit, BhavishyaOutfit, Expression } from "@/components/illustrations/Character";

export type FrameThemeId = "school" | "confession" | "farewell" | "distance" | "sky" | "future";
export type FrameBg = "night" | "dawn" | "sunset" | "day";

export interface FrameTheme {
  id: FrameThemeId;
  label: string;
  date: string;
  caption: string;
  hidden: string;
  age: Age;
  her: BhavishyaOutfit;
  him: ArjunOutfit;
  border: "constellation" | "floral" | "storybook" | "postal" | "gold" | "film";
  defaultBg: FrameBg;
}

export const frameIntro = {
  heading: "Frame of Us",
  sub: "A little keepsake you can arrange however you like — then keep it, print it, or save your favourite.",
};

export const frameThemes: FrameTheme[] = [
  { id: "school", label: "School memories", date: "Section A & Section C", caption: "Two students, one school, no idea yet.", hidden: "You knew who I was before I knew you. I'm so glad I caught up.", age: "school", her: "school", him: "school", border: "storybook", defaultBg: "day" },
  { id: "confession", label: "Republic Day", date: "26 January 2019", caption: "“I think we are in love.”", hidden: "Five words, and everything changed. I still remember exactly how it felt.", age: "school", her: "school", him: "school", border: "gold", defaultBg: "sunset" },
  { id: "farewell", label: "Farewell", date: "Our school farewell", caption: "The first time our hands met.", hidden: "I lost the arm-wrestle. Best loss of my life.", age: "school", her: "school", him: "school", border: "floral", defaultBg: "night" },
  { id: "distance", label: "Long distance", date: "Chennai · Coimbatore · Melbourne", caption: "Miles apart, never far.", hidden: "Every kilometre between us has been worth it. Every single one.", age: "adult", her: "coat", him: "maroon-polo", border: "postal", defaultBg: "dawn" },
  { id: "sky", label: "Same sky", date: "India & Australia", caption: "Different time zones. The same moon.", hidden: "Whenever you look up, I'm probably looking up too.", age: "adult", her: "white", him: "black-polo", border: "constellation", defaultBg: "night" },
  { id: "future", label: "Future together", date: "Someday soon", caption: "Our story is still being written.", hidden: "Same home, same time zone, same birthday cake. That's the dream.", age: "adult", her: "birthday", him: "shirt", border: "film", defaultBg: "sunset" },
];

export const frameBackgrounds: { id: FrameBg; label: string; sky: [string, string, string] }[] = [
  { id: "night", label: "Starry night", sky: ["#070a1c", "#1f2a5c", "#4a3a7a"] },
  { id: "dawn", label: "Soft dawn", sky: ["#3d3a7a", "#c98a9b", "#f5c99f"] },
  { id: "sunset", label: "Golden hour", sky: ["#5b4a8a", "#e3a6b8", "#ffe2b8"] },
  { id: "day", label: "Bright day", sky: ["#8ec5ea", "#cfe7f5", "#fbefdc"] },
];

export const frameExpressions: { id: Expression; label: string }[] = [
  { id: "happy", label: "Happy" },
  { id: "laugh", label: "Laughing" },
  { id: "shy", label: "Shy" },
  { id: "emotional", label: "Soft" },
];
