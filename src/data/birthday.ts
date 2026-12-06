/**
 * All birthday wording lives here so it can be edited without touching UI code.
 */
import type { SceneKey } from "@/components/illustrations/scenes";

export const opening = {
  lines: [
    "Somewhere in this big universe…",
    "someone deserves a very special day.",
    "Today, that someone is you.",
  ],
  name: "BHAVISHYA",
  date: "DECEMBER 7, 2026",
  greeting: "HAPPY BIRTHDAY!",
  tagline: "A little universe, made entirely for you.",
  enter: "Enter Your Birthday World",
};

export const hero = {
  kicker: "December 7 · Your day",
  heading: "Happy Birthday, Bhavishya!",
  sub: "Today isn't just another date on the calendar. It's the day the world became a little more beautiful because you arrived in it.",
  lead: "Before anything else, I want you to know this: today is all about you.",
  small: [
    "Your smile, your dreams, your happiness, your little moments, your big achievements, and everything that makes you who you are.",
    "Today, I celebrate all of it.",
  ],
};

export const cake = {
  prompt: "Make a wish, birthday girl.",
  instruction: "Tap each candle to blow it out — or blow them all at once.",
  wish: "Whatever you wished for, I hope the whole universe is already working on it. Happy Birthday, Bhavishya.",
};

export interface DayMoment {
  scene: SceneKey;
  time: string;
  title: string;
  text: string;
}

export const dayIntro = {
  heading: "A Day That Belongs to You.",
  sub: "If I could plan every hour of today for you, this is how it would go — one little chapter at a time.",
};

export const dayMoments: DayMoment[] = [
  {
    scene: "day-morning",
    time: "Morning",
    title: "Sunlight that wakes you gently",
    text: "I hope this year brings you beautiful opportunities — the kind that show up quietly, like morning light through a window, and change everything.",
  },
  {
    scene: "day-breakfast",
    time: "Breakfast",
    title: "A slow, cosy start",
    text: "I hope you find happiness in the little things: a warm cup, a good song, a few unhurried minutes that are only yours.",
  },
  {
    scene: "day-flowers",
    time: "Late morning",
    title: "Flowers and a handwritten card",
    text: "I hope you become everything you dream of becoming. You have worked so hard for your dreams, and I want this year to repay every bit of it.",
  },
  {
    scene: "day-cake",
    time: "Afternoon",
    title: "Something sweet",
    text: "I hope your hard work takes you somewhere wonderful — somewhere you look around and think, I did this.",
  },
  {
    scene: "day-evening",
    time: "Evening",
    title: "A sky turning lavender",
    text: "I hope you always find reasons to smile, even on ordinary evenings, even on the busy ones.",
  },
  {
    scene: "day-night",
    time: "Night",
    title: "Stars, just for you",
    text: "And whenever life becomes difficult, I hope you remember how much you are loved — today, and every day after it.",
  },
];

export const countdownCopy = {
  heading: "Counting down to your day",
  before: "Until December 7 begins in Melbourne",
  during: "It's December 7 in Melbourne. It's officially your birthday.",
  after: "December 7, 2026 has come and gone in Melbourne — but here, your birthday never ends.",
  note: "Calculated in Melbourne time, wherever you open this from.",
};

export const birthdayLetter = {
  heading: "A Letter for You",
  button: "Open Your Letter",
  salutation: "My dearest Bhavishya,",
  paragraphs: [
    "Happy Birthday, my love.",
    "I wish I could be right there beside you today — watching you smile, making you laugh, celebrating this day with you in person. There are miles between us, so I made you this instead: something that might help you feel, even from far away, how special you are to me.",
    "But today, I don't want this whole message to be about us.",
    "I want to celebrate you.",
    "The person you are. The dreams you carry. The things you work so hard for. Your kindness, your smile, your little habits, and all the things that make you so completely, uniquely you.",
    "I am proud of how far you have come. I hope you keep growing, exploring, achieving, and becoming exactly the person you want to be.",
    "We have shared so many chapters already. Some were full of laughter, some were full of waiting, some were difficult, and some I will carry with me forever.",
    "Through all of them, one thing has stayed special to me: having you in my life.",
    "I hope this birthday brings you a happiness that stays long after the celebrations end. I hope this year gives you countless reasons to smile.",
    "And I hope that one day, we get to celebrate your birthday without checking time zones, counting hours, or missing each other from different places.",
    "Until then, I will keep finding ways to make you feel loved, even from far away.",
    "Happy Birthday, Bhavishya. You deserve a beautiful life.",
  ],
  signoff: "With all my love,",
  name: "Arjun",
};

export const finale = {
  heading: "Happy Birthday, Bhavishya.",
  lines: [
    "Today, I celebrate the person you are, the dreams you have, and the beautiful life ahead of you.",
    "Thank you for being part of my life.",
    "We have already lived through so many chapters. Some were close, some were far away, some were easy, and some asked us to be patient.",
    "But our story is still being written.",
    "I hope this year brings you everything you have been working towards.",
    "And one day, I hope we get to look back at all these birthday surprises from the same home, in the same time zone, with no distance between us.",
    "Until then, I will keep choosing you.",
  ],
  // "Almost" keeps it accurate: Dec 7, 2026 is ~7 years 10 months after Jan 26, 2019.
  closing: ["Almost eight years behind us. A lifetime of dreams ahead.", "Happy Birthday, my favourite person."],
  signature: "Love, Arjun.",
};

export const starMap = {
  heading: "Two Hearts, One Sky",
  message: "Different places. Different time zones. Still looking at the same sky.",
  date: "January 26, 2019",
  disclaimer: "An artistic sky, drawn for us — not an astronomical chart.",
  starNotes: [
    "This star is for every late-night call that ended with neither of us wanting to hang up.",
    "This one is for the first bench, and the boy on the floor who kept looking at it.",
    "This one is for Republic Day, and a smile hidden in a crowd.",
    "This one is for Coimbatore and Chennai, and every kilometre in between.",
    "This one is for Melbourne, where you are building something of your own.",
    "This one is for patience — the quiet kind that kept us going.",
    "This one is for every birthday still ahead of us, in the same place.",
  ],
};
