/**
 * Public, client-safe information about the eight timed letters.
 * The letter bodies live in `letters.server.ts` and are only sent by the
 * server once a letter's Melbourne release time has passed.
 */
export type LetterStyle = "folded" | "postcard" | "diary" | "note" | "airmail" | "parchment" | "dream" | "night";
export type LetterMotif = "sun" | "sparkles" | "school" | "heart" | "moon" | "mountain" | "home" | "stars";

export interface LetterMeta {
  id: number; // 1-8
  title: string;
  hint: string;
  preview: string;
  style: LetterStyle;
  motif: LetterMotif;
  /** cover colours */
  paper: string;
  accent: string;
  ink: string;
}

export const lettersIntro = {
  heading: "Eight Letters for Your Birthday",
  sub: "One opens every three hours across December 7, Melbourne time — eight little gifts arriving through your day. Once a letter opens, it stays open forever.",
};

export const letterMeta: LetterMeta[] = [
  { id: 1, title: "For when your birthday begins", hint: "Open this the moment it's December 7 — or when you wake up.", preview: "It's December 7. It's officially your birthday…", style: "folded", motif: "sun", paper: "#fbefd9", accent: "#e8b45f", ink: "#7a4a1f" },
  { id: 2, title: "How special you are", hint: "A reminder, in case you need one.", preview: "Some people are special because of what they've done…", style: "postcard", motif: "sparkles", paper: "#f6e1ea", accent: "#c98a9b", ink: "#7a2335" },
  { id: 3, title: "Our school days", hint: "First bench. Classroom floor.", preview: "Do you remember when we were just Section A and Section C?", style: "diary", motif: "school", paper: "#eef3fb", accent: "#24305e", ink: "#24305e" },
  { id: 4, title: "The little things", hint: "The things I adore that you might not notice.", preview: "This one is about the little things…", style: "note", motif: "heart", paper: "#fff3c4", accent: "#e8a33d", ink: "#5b3a12" },
  { id: 5, title: "For when you miss me", hint: "Keep this one for the quiet part of the day.", preview: "If you're missing me right now, I'm missing you too…", style: "airmail", motif: "moon", paper: "#f7f4ee", accent: "#3a5ea8", ink: "#24305e" },
  { id: 6, title: "Everything we've overcome", hint: "For all the chapters that asked us to be patient.", preview: "We have been through a lot, you and I…", style: "parchment", motif: "mountain", paper: "#f1e3c6", accent: "#8a6248", ink: "#4a3324" },
  { id: 7, title: "The future I dream of", hint: "A little look ahead.", preview: "Let me tell you about a future I think about a lot…", style: "dream", motif: "home", paper: "#ece4fb", accent: "#8f7bd6", ink: "#3d2f6e" },
  { id: 8, title: "Goodnight, birthday girl", hint: "The last one. For the end of your day.", preview: "Your birthday is almost over in Melbourne…", style: "night", motif: "stars", paper: "#141a3d", accent: "#e8c98f", ink: "#fbf3e4" },
];
