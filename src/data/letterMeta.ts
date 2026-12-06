/**
 * Public, client-safe information about the eight timed letters.
 * The letter bodies live in `letters.server.ts` and are only ever sent by the
 * server once a letter's Melbourne release time has passed.
 */
export interface LetterMeta {
  id: number; // 1-8
  title: string;
  hint: string;
}

export const lettersIntro = {
  heading: "Eight Letters for Your Birthday",
  sub: "One opens every three hours across December 7, Melbourne time. Come back through the day — there's always another one on its way.",
};

export const letterMeta: LetterMeta[] = [
  { id: 1, title: "For when your birthday begins", hint: "Open this the moment it's December 7 — or when you wake up." },
  { id: 2, title: "How special you are", hint: "A reminder, in case you need one." },
  { id: 3, title: "Our school days", hint: "First bench. Classroom floor." },
  { id: 4, title: "The little things", hint: "The things I adore that you might not notice." },
  { id: 5, title: "For when you miss me", hint: "Keep this one for the quiet part of the day." },
  { id: 6, title: "Everything we've overcome", hint: "For all the chapters that asked us to be patient." },
  { id: 7, title: "The future I dream of", hint: "A little look ahead." },
  { id: 8, title: "Goodnight, birthday girl", hint: "The last one. For the end of your day." },
];
