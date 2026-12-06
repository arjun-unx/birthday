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

export const PET_NAMES = "my Baby, my Papa, my Shuttu, my Kutti, my Kanmani";

export const hero = {
  kicker: "December 7, 2026 · Your 24th birthday",
  heading: "Happy 24th Birthday, Bhavishya!",
  petNames: `To ${PET_NAMES}.`,
  sub: "Today isn't just another date on the calendar. It's the day the world became a little more beautiful because you arrived in it.",
  lead: "Before anything else, I want you to know this: today is all about you.",
  small: [
    "Your smile, your dreams, your happiness, your little moments, your big achievements, and everything that makes you who you are.",
    "Today, I celebrate all of it.",
  ],
};

/** Shown one line at a time in the birthday hero ("tap to continue"). */
export const birthdayMessage = [
  "Twenty-four years ago, the world welcomed a little girl who would grow into someone with her own dreams, her own ambitions, her own beautiful personality — and her own way of making the people around her feel special.",
  "Today, I don't just want to celebrate the fact that it's your birthday.",
  "I want to celebrate you.",
  "Your achievements. Your effort. Your dreams. Your courage. Your growth. Your little expressions. Your smile. Your personality. All the little things that make you Bhavishya.",
  "May this year take you closer to everything you've been working towards.",
  "May it bring you new adventures, beautiful opportunities, meaningful friendships, happiness, success, and countless reasons to smile.",
  "And may you never, ever forget how loved you are.",
];

/** The wish garden: each flower holds one wish; "another wish" draws the next. */
export const birthdayWishes = [
  "I wish you a year that feels lighter than the last one.",
  "I wish you work that excites you and people who value it.",
  "I wish you mornings that start slowly and evenings that end with a smile.",
  "I wish you the confidence to see yourself the way I see you.",
  "I wish you new places, new friends, and new favourite things.",
  "I wish you rest whenever you need it — without feeling guilty about it.",
  "I wish you good news, the kind you want to tell everyone.",
  "I wish you a Melbourne that keeps feeling more like home.",
  "I wish you courage on the days that ask for it.",
  "I wish you every reason to be proud of yourself — because I already am.",
  "I wish you fewer time zones and more time together.",
  "I wish you a 24 that you'll look back on and call one of the best.",
];

/** A tiny envelope hidden in the birthday scene. */
export const secretNote = {
  label: "A tiny envelope is tucked behind the cake",
  heading: "You found it!",
  text: "This one's small, so I'll keep it simple: I'm so glad you were born, and I'm so lucky that you're mine. Now go back and blow out those candles, birthday girl.",
  sign: "— A",
};

/** "Twenty-four, and becoming" — her growth, in facts only. */
export const growth = {
  heading: "Twenty-Four, and Becoming",
  sub: "A little celebration of how far you've come — on your own.",
  items: [
    { title: "The quiet girl on the first bench", text: "Focused, reserved, and serious about her studies long before anyone asked her to be." },
    { title: "The 12th-standard promise", text: "You chose to concentrate on your studies when it mattered — and you followed through." },
    { title: "A new city", text: "When your family moved to Coimbatore, you started college in a new place and made it yours." },
    { title: "The leap across the ocean", text: "You prepared for Australia, packed up your life, and moved to another country for your Master's." },
    { title: "Data Science", text: "You took on a demanding field and kept going — learning, building, and figuring things out." },
    { title: "Independence", text: "New country, new systems, new routines — and you handled them yourself, with courage and grace." },
  ],
  closing: "Twenty-four looks good on you. I can't wait to see what you do with it.",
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
  sender: "Arjun",
  recipient: "My Bhavishya",
  address: ["Somewhere in Melbourne,", "under the same sky as me"],
  date: "7 December 2026",
  salutation: "My dearest Bhavishya,",
  paragraphs: [
    "Happy 24th birthday, my love.",
    "I wish I could be right there beside you today — watching you smile, making you laugh, and celebrating this day with you in person. There are oceans and time zones between us, so I built you this little world instead, hoping that somewhere in it you'd feel how special you are to me.",
    "But before anything about us, I want this letter to be about you.",
    "You are one of the most hardworking people I know. I've watched you take your studies seriously since school, choose to focus in 12th standard, start college in a new city, and then prepare for and move to another country for your Master's in Data Science. You figured out a new country on your own. You kept going on the days that were hard, and you never made a big deal of how much you were carrying. I am so proud of you.",
    "I love who you are when nobody is watching: kind in practical, quiet ways, honest even when it's harder, a little shy, a little playful, and so much stronger than you give yourself credit for. You make people feel cared for without announcing it. That's rare, and it's one of my favourite things about you.",
    "And then there's us. Section A and Section C. The same tuition class, where you knew who I was before I knew you. 11th standard, you on the first bench and me on the floor, pretending I wasn't looking. Republic Day, when I searched the crowd for you and you hid your smile. And that evening, the words I still remember exactly: \"I think we are in love.\"",
    "Since then, we've lived through so many versions of life together — Chennai and Coimbatore, the COVID months when we talked for hours, the visits that meant so much, your move to Australia, my first job, and last December, when our families found out and we had to be patient until they accepted us. Not every chapter was easy. But we kept choosing each other, and I'd choose you again in every one of them.",
    "I won't pretend the distance is nothing. I miss you in small, ordinary ways — on good days I want to tell you about, on tired days when I want to sit next to you, and on days like today, when I'd give anything to hand you your cake myself. But I've also seen what distance has shown us: that we can grow on our own and still grow towards each other.",
    "So here is what I hope for you. I hope 24 is gentle with you and generous to you. I hope your hard work takes you somewhere wonderful. I hope you find new favourite places, and people who see how brilliant you are. And I hope that one day soon, we celebrate your birthday without checking time zones, counting hours, or missing each other from different places.",
    "Until then, I'll keep finding ways to make you feel loved, even from far away.",
    "Happy birthday, my Baby, my Papa, my Shuttu, my Kutti, my Kanmani. You deserve a beautiful life, and I want to spend mine cheering you on.",
  ],
  signoff: "With all my love,",
  name: "Arjun",
};

export const finale = {
  heading: "The Final Chapter",
  begin: "Begin the final chapter",
  lookingBack: [
    { scene: "school-campus", label: "School" },
    { scene: "republic-stage", label: "Republic Day" },
    { scene: "phone-message", label: "The confession" },
    { scene: "farewell", label: "Farewell" },
    { scene: "covid-call", label: "Video calls" },
    { scene: "two-cities", label: "Different cities" },
    { scene: "australia", label: "Australia" },
    { scene: "families", label: "Family acceptance" },
  ] as const,
  celebrating: [
    "Twenty-four years of becoming the person you are today.",
    "I hope you are proud of yourself.",
    "I hope you know how much your dreams matter.",
    "I hope you never stop discovering new things about yourself.",
    "Today, I celebrate you.",
  ],
  present: "Two people. Two countries. One sky — and still cheering each other on, every single day.",
  future: ["Travelling together", "A home of our own", "Coffee, side by side", "A birthday in the same place", "Everyday conversations", "New memories", "A shared future"],
  futureNote: "Not memories yet. Dreams.",
  letter: {
    salutation: "Bhavishya,",
    paragraphs: [
      "If there's one thing I want you to take away from this whole little world, it's this: you deserve to be celebrated.",
      "Not just today. Not just because it's your birthday. But because of the person you are, every single day.",
      "I've watched our story grow through so many different versions of life. We began as two school students who barely knew what was waiting ahead. We grew up, studied, moved to different cities, faced the distance, built our own lives — and kept finding our way back to each other.",
      "There are so many things we haven't experienced yet. So many places we haven't been. So many birthdays we haven't celebrated in the same room. So many ordinary days we haven't shared.",
      "And honestly, those ordinary days are what I look forward to most.",
      "I don't only dream about the big moments. I dream about the small ones too — being there when you've had a long day, hearing about your day without checking the clock, celebrating your achievements standing right beside you, going somewhere without planning around a time difference, and having a completely normal day together, then realising it's everything we once missed.",
      "Until those days arrive, I hope you always feel appreciated, supported, and loved.",
      "I hope 24 is a beautiful year for you. Keep growing. Keep dreaming. Keep becoming everything you want to be.",
      "Happy birthday, my Baby, my Papa, my Shuttu, my Kutti, my Kanmani. I'm so proud of you, and so happy that our paths crossed.",
      "Almost eight years behind us. So many beautiful chapters still ahead.",
      "I would still choose you. Every time.",
    ],
    signoff: "With all my love,",
    name: "Arjun",
  },
  closing: ["Happy 24th Birthday, Bhavishya.", "Our story is still being written.", "And I cannot wait for the chapters ahead."],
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
