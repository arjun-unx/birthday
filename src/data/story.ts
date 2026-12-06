/**
 * The Story of Us — told in the order it actually happened.
 * Nothing here is invented: only the events, dates and words supplied by Arjun.
 *
 * Each frame is a "shot" in the film: a scene, a camera move, and a subtitle line.
 * To add narration audio later, put an MP3 in /public/narration/ and set `narration`
 * on the chapter (e.g. "/narration/ch3.mp3"). Subtitles always remain available.
 */
import type { SceneKey } from "@/components/illustrations/scenes";

export type Shot = "push" | "pull" | "pan-left" | "pan-right" | "rise" | "still";

export interface StoryFrame {
  scene: SceneKey;
  caption: string;
  /** Subtitle line shown during this shot in film mode. */
  subtitle?: string;
  shot?: Shot;
}

export interface Chapter {
  id: string;
  number: number;
  when: string;
  title: string;
  intro: string;
  paragraphs: string[];
  ending: string;
  frames: StoryFrame[];
  cinematic?: boolean;
  quote?: string;
  /** Optional narration recording (real recordings only — never synthesised). */
  narration?: string;
  gallery: { title: string; caption: string; scene: SceneKey };
}

export const storyIntro = {
  heading: "The Story of Us",
  sub: "From two students in different sections to two people building a future across continents.",
  filmButton: "Watch it like a film",
};

export const chapters: Chapter[] = [
  {
    id: "ch1", number: 1, when: "School · 9th & 10th standard", title: "Before We Knew What Was Coming",
    intro: "Every story has a quiet beginning. Ours began in the same school, in two different classrooms.",
    paragraphs: [
      "You were in Section A. I was in Section C.",
      "We went to the same tuition through 9th and 10th standard. You knew who I was — I didn't really know you yet.",
      "We were just two students sharing a school and a tuition class, living ordinary school days on either side of a corridor.",
    ],
    ending: "Neither of us knew what was waiting ahead.",
    frames: [
      { scene: "school-campus", shot: "pull", caption: "Section A and Section C — the same school, two different worlds.", subtitle: "Section A. Section C. The same school, the same tuition class." },
      { scene: "school-campus", shot: "pan-right", caption: "", subtitle: "You knew who I was. I didn't really know you yet." },
    ],
    gallery: { title: "The school days", caption: "Section A, Section C, and the same tuition class.", scene: "school-campus" },
  },
  {
    id: "ch2", number: 2, when: "11th standard", title: "The First Glances",
    intro: "Then 11th standard put us in the same classroom — and everything quietly changed.",
    paragraphs: [
      "You were quiet and reserved, usually on the first bench. I usually sat on the classroom floor, and from there I kept looking your way. I thought it was one-sided. I had no idea you felt something too.",
      "During PT, I played hard, celebrated every time I scored, and secretly hoped you were watching. Sometimes you gave me a small smile, and that was enough to make my whole day.",
      "I got into a few silly classroom arguments because of you, and told some friends about my crush. Very serious teenage business.",
    ],
    ending: "A first bench, a classroom floor, and a lot of hoping.",
    frames: [
      { scene: "classroom", shot: "push", caption: "You on the first bench. Me on the floor, looking your way.", subtitle: "You sat on the first bench. I sat on the floor — and kept looking your way." },
      { scene: "pt-ground", shot: "pan-left", caption: "Scoring during PT — and checking whether you noticed.", subtitle: "Every goal during PT was secretly for one person." },
      { scene: "pt-ground", shot: "push", caption: "", subtitle: "And sometimes, you smiled." },
    ],
    gallery: { title: "The first glances", caption: "The first bench, the classroom floor, and a lot of hoping.", scene: "classroom" },
  },
  {
    id: "ch3", number: 3, when: "26 January 2019 · Republic Day", title: "The Words That Changed Everything",
    intro: "Some dates are holidays for the whole country. For us, this one became something more.",
    paragraphs: [
      "On Republic Day, I went up on stage to receive the House Captain award. The whole school was clapping and cheering.",
      "But among all those people, I was looking for just one. I found you in the crowd — and you shyly hid and smiled.",
      "Later that evening, while we were chatting from home, you told me:",
    ],
    ending: "That was the moment our feelings became mutual — and our story began.",
    quote: "I think we are in love.",
    cinematic: true,
    frames: [
      { scene: "republic-stage", shot: "pull", caption: "Republic Day. A decorated stage. The House Captain award.", subtitle: "26 January 2019. Republic Day." },
      { scene: "republic-stage", shot: "push", caption: "", subtitle: "My name was called for the House Captain award." },
      { scene: "crowd-search", shot: "pan-right", caption: "The crowd applauding — and me searching it for you.", subtitle: "The whole school was cheering. I was looking for just one person." },
      { scene: "crowd-smile", shot: "push", caption: "There you were. You hid your face, and smiled.", subtitle: "There you were. You hid your face — and smiled." },
      { scene: "evening-phone", shot: "rise", caption: "That evening. A quiet room. A phone lights up.", subtitle: "Later that evening, we were chatting from home…" },
      { scene: "phone-message", shot: "push", caption: "", subtitle: "“I think we are in love.”" },
      { scene: "two-rooms", shot: "pull", caption: "Two rooms. Two people. The same smile.", subtitle: "Two rooms. Two people. The same smile." },
    ],
    gallery: { title: "The Republic Day confession", caption: "A stage, a shy smile in the crowd, and five words that evening.", scene: "crowd-smile" },
  },
  {
    id: "ch4", number: 4, when: "After the confession · 12th standard", title: "Little Moments and School Memories",
    intro: "After that, the school days had a secret running through them.",
    paragraphs: [
      "We started collecting our own little moments. One day, you cutely pinched my cheeks.",
      "In 12th standard, we decided to concentrate on our studies. We wanted good marks, so we focused in class and kept chatting after school.",
      "At our farewell, our friends mischievously arranged an arm-wrestling match through a bottle-spin game and pushed the two of us into it. We both acted casual. We were both secretly very happy.",
      "It was the first time I touched your hand. I lost the first round — but that moment was special to both of us.",
    ],
    ending: "The last days of school, and the first time our hands met.",
    frames: [
      { scene: "corridor-cheeks", shot: "push", caption: "A school corridor, and one very cute cheek pinch.", subtitle: "One day, you pinched my cheeks." },
      { scene: "study-apart", shot: "pan-left", caption: "12th standard: studying hard, chatting after school.", subtitle: "In 12th, we chose to focus — and kept chatting after school." },
      { scene: "farewell", shot: "pull", caption: "Farewell. A spinning bottle. The first time our hands met.", subtitle: "At farewell, our friends spun a bottle…" },
      { scene: "farewell", shot: "push", caption: "", subtitle: "…and for the first time, I touched your hand." },
    ],
    gallery: { title: "The farewell", caption: "A bottle-spin, an arm-wrestling match, and the first time our hands met.", scene: "farewell" },
  },
  {
    id: "ch5", number: 5, when: "After 12th results", title: "Different Cities, Same Feelings",
    intro: "School ended, and life started pulling us in different directions.",
    paragraphs: [
      "After our 12th-standard results came the college decisions. At first, we were both in Chennai.",
      "Then your father was transferred, and you moved to Coimbatore. We joined colleges in different cities — and our long-distance journey officially began.",
    ],
    ending: "We didn't know exactly how difficult distance would become. But we knew we wanted to keep choosing each other.",
    frames: [
      { scene: "two-cities", shot: "pan-right", caption: "Two cities, one road between them.", subtitle: "Chennai and Coimbatore. Two colleges, one road between them." },
      { scene: "two-cities", shot: "push", caption: "", subtitle: "We knew we wanted to keep choosing each other." },
    ],
    gallery: { title: "The long-distance beginning", caption: "Chennai, Coimbatore, and the road in between.", scene: "two-cities" },
  },
  {
    id: "ch6", number: 6, when: "The COVID years", title: "The COVID Years",
    intro: "When the world went quiet, we found each other on the other end of a screen.",
    paragraphs: [
      "During COVID, we talked for hours — sometimes up to twelve hours in a single day. It was one of the most beautiful periods we've had, and we barely fought.",
      "We helped each other with studies and assignments, with education and personal problems, with growing as people, with common-friend situations, and with everyday life.",
      "We chatted on almost every app there was, and eventually, we started video calls.",
    ],
    ending: "Two rooms, two glowing screens, and a clock that kept moving.",
    frames: [
      { scene: "covid-call", shot: "push", caption: "Two rooms, two glowing screens, and a clock that kept moving.", subtitle: "Some days, we talked for twelve hours." },
      { scene: "covid-call", shot: "pan-left", caption: "", subtitle: "Studies, assignments, life — we figured it out together." },
    ],
    gallery: { title: "The COVID calls", caption: "Up to twelve hours a day, and somehow never enough.", scene: "covid-call" },
  },
  {
    id: "ch7", number: 7, when: "College years", title: "Visits That Meant So Much",
    intro: "Distance made every meeting feel like an event.",
    paragraphs: [
      "There were times you came to Chennai without your parents knowing. There were times I went to Coimbatore without mine knowing.",
      "Those visits were ours — a travel bag, a window seat, a city arriving in the distance, and finally, the two of us in the same place.",
    ],
    ending: "A window seat, and a city getting closer.",
    frames: [
      { scene: "secret-visit", shot: "pan-right", caption: "A window seat, and a city getting closer.", subtitle: "A travel bag. A window seat. A city getting closer." },
      { scene: "secret-visit", shot: "push", caption: "", subtitle: "And finally, the same place." },
    ],
    gallery: { title: "The secret visits", caption: "A bag, a window seat, and finally the same place.", scene: "secret-visit" },
  },
  {
    id: "ch8", number: 8, when: "Your Master's · my first job", title: "Two Different Dreams, One Relationship",
    intro: "Then came the biggest distance of all — and the chapter where you became wonderfully, bravely independent.",
    paragraphs: [
      "You started preparing to move to Australia for your Master's in Data Science, while I worked towards placements.",
      "You moved to Australia. I finished my degree and started working. Our long-distance relationship stretched across an ocean — with you about four and a half to five and a half hours ahead of me, depending on daylight saving.",
      "It was never only about missing each other. It was about watching you build your own life, and cheering each other on through love, care, sacrifice, patience, and understanding.",
    ],
    ending: "Different countries. Different clocks. The same moon.",
    frames: [
      { scene: "australia", shot: "pan-left", caption: "A plane across the sky, and a new chapter that was entirely yours.", subtitle: "You moved to Australia for your Master's in Data Science." },
      { scene: "australia", shot: "push", caption: "", subtitle: "A new country — and you made it your own." },
      { scene: "same-moon", shot: "rise", caption: "Different countries. Different clocks. The same moon.", subtitle: "Different countries. Different clocks. The same moon." },
    ],
    gallery: { title: "The Australia chapter", caption: "Your Master's in Data Science, my first job, and one moon.", scene: "australia" },
  },
  {
    id: "ch9", number: 9, when: "27 December 2025", title: "When Our Families Found Out",
    intro: "Some chapters ask you to be patient.",
    paragraphs: [
      "On December 27, 2025, our parents found out about us.",
      "We kept believing in the future we wanted, and after about six months, our families accepted our relationship.",
    ],
    ending: "A long night, and a sunrise that took its time.",
    frames: [
      { scene: "families", shot: "pull", caption: "A long night, and a sunrise that took its time.", subtitle: "27 December 2025. Our families found out." },
      { scene: "families", shot: "rise", caption: "", subtitle: "Six months of patience — and then, acceptance." },
    ],
    gallery: { title: "The family acceptance", caption: "Six months of patience, and a sunrise at the end of it.", scene: "families" },
  },
  {
    id: "ch10", number: 10, when: "Today · December 2026", title: "Today, and Everything Still Ahead",
    intro: "And that brings us here.",
    paragraphs: [
      "It's December 2026. We're approaching eight years since January 26, 2019 — years of growing on our own and growing together.",
      "We're still working towards so much: living in the same place, travelling together, building a home, getting married, sharing ordinary days, making new memories, and celebrating birthdays without any distance at all.",
    ],
    ending: "We have spent so many years learning how to love across the distance. I cannot wait for the years when we no longer have to.",
    frames: [
      { scene: "future-dream", shot: "push", caption: "Not a memory yet. A dream we are walking towards.", subtitle: "Almost eight years since January 26, 2019." },
      { scene: "future-dream", shot: "rise", caption: "", subtitle: "Not a memory yet — a future we're walking towards." },
    ],
    gallery: { title: "The future we dream of", caption: "Not a memory yet — a place we're walking towards.", scene: "future-dream" },
  },
];

export const confessionQuote = "I think we are in love.";
