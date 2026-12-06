/**
 * Our story, in the order it actually happened.
 * Nothing here is invented: only the events, dates and words supplied by Arjun.
 */
import type { SceneKey } from "@/components/illustrations/scenes";

export interface StoryFrame {
  scene: SceneKey;
  caption: string;
}

export interface Chapter {
  id: string;
  number: number;
  when: string;
  title: string;
  paragraphs: string[];
  frames: StoryFrame[];
  /** Plays as a step-through cinematic sequence instead of a single picture. */
  cinematic?: boolean;
  /** Exact words that must be shown verbatim. */
  quote?: string;
  gallery: { title: string; caption: string; scene: SceneKey };
}

export const storyIntro = {
  heading: "And Somewhere Along the Way, Our Story Began…",
  sub: "From two students in different sections to two people building a future across continents.",
};

export const chapters: Chapter[] = [
  {
    id: "ch1",
    number: 1,
    when: "School · 9th & 10th standard",
    title: "Before We Knew What Was Coming",
    paragraphs: [
      "We first crossed paths in school. You were in Section A. I was in Section C.",
      "We went to the same tuition through 9th and 10th standard. You knew who I was — I didn't really know you yet.",
      "Back then, we were just two students sharing the same school and the same tuition classes. Neither of us knew what was waiting ahead.",
    ],
    frames: [{ scene: "school-campus", caption: "Section A and Section C — the same school, two different worlds." }],
    gallery: { title: "The school days", caption: "Section A, Section C, and the same tuition class.", scene: "school-campus" },
  },
  {
    id: "ch2",
    number: 2,
    when: "11th standard",
    title: "The First Glances",
    paragraphs: [
      "In 11th standard, we finally became classmates.",
      "You were quiet and reserved, usually on the first bench. I usually sat on the classroom floor — and from there, I kept looking your way. I thought it was one-sided. I had no idea you felt something too.",
      "During PT, I played hard, celebrated every time I scored, and secretly hoped you were watching. Sometimes you gave me a small smile, and that was enough to make my whole day.",
      "I also got into a few silly classroom arguments because of you, and told some friends about my crush. Very serious teenage business.",
    ],
    frames: [
      { scene: "classroom", caption: "You on the first bench. Me on the floor, looking your way." },
      { scene: "pt-ground", caption: "Scoring during PT — and checking whether you noticed." },
    ],
    gallery: { title: "The first glances", caption: "The first bench, the classroom floor, and a lot of hoping.", scene: "classroom" },
  },
  {
    id: "ch3",
    number: 3,
    when: "26 January 2019 · Republic Day",
    title: "The Words That Changed Everything",
    paragraphs: [
      "On Republic Day, I went up on stage to receive the House Captain award. The whole school was clapping and cheering.",
      "But among all those people, I was looking for just one. I found you in the crowd — and you shyly hid and smiled.",
      "Later that evening, while we were chatting from home, you told me:",
    ],
    quote: "I think we are in love.",
    cinematic: true,
    frames: [
      { scene: "republic-stage", caption: "Republic Day. A decorated stage. The House Captain award." },
      { scene: "crowd-search", caption: "The crowd applauding — and me searching it for you." },
      { scene: "crowd-smile", caption: "There you were. You hid your face, and smiled." },
      { scene: "evening-phone", caption: "That evening. A quiet room. A phone lights up." },
      { scene: "phone-message", caption: "" },
      { scene: "two-rooms", caption: "Two rooms. Two people. The same smile." },
    ],
    gallery: {
      title: "The Republic Day confession",
      caption: "A stage, a shy smile in the crowd, and five words that evening.",
      scene: "crowd-smile",
    },
  },
  {
    id: "ch4",
    number: 4,
    when: "After the confession · 12th standard",
    title: "Little Moments and School Memories",
    paragraphs: [
      "After that, we started collecting our own little secret moments. One day, you cutely pinched my cheeks.",
      "In 12th standard, we decided to concentrate on our studies. We wanted good marks, so we focused in class and kept chatting after school.",
      "At our farewell, our friends mischievously arranged an arm-wrestling match through a bottle-spin game and pushed the two of us into it. We both pretended to be casual. We were both secretly very happy.",
      "It was the first time I touched your hand. I lost the first round — but that moment was special to both of us.",
    ],
    frames: [
      { scene: "corridor-cheeks", caption: "A school corridor, and one very cute cheek pinch." },
      { scene: "study-apart", caption: "12th standard: studying hard, chatting after school." },
      { scene: "farewell", caption: "Farewell. A spinning bottle. The first time our hands met." },
    ],
    gallery: { title: "The farewell", caption: "A bottle-spin, an arm-wrestling match, and the first time our hands met.", scene: "farewell" },
  },
  {
    id: "ch5",
    number: 5,
    when: "After 12th results",
    title: "Different Cities, Same Feelings",
    paragraphs: [
      "After our 12th-standard results came the college decisions. At first, we were both in Chennai.",
      "Then your father was transferred, and you moved to Coimbatore. We joined colleges in different cities — and our long-distance journey officially began.",
      "We didn't know exactly how difficult distance would become. But we knew we wanted to keep choosing each other.",
    ],
    frames: [{ scene: "two-cities", caption: "Two cities, one road between them." }],
    gallery: { title: "The long-distance beginning", caption: "Chennai, Coimbatore, and the road in between.", scene: "two-cities" },
  },
  {
    id: "ch6",
    number: 6,
    when: "The COVID years",
    title: "The COVID Years",
    paragraphs: [
      "During COVID, we talked for hours — sometimes up to twelve hours in a single day. It was one of the most beautiful periods we've had, and we barely fought.",
      "We helped each other with studies and assignments, with education and personal problems, with growing as people, with common-friend situations, and with everyday life.",
      "We chatted on almost every app there was, and eventually, we started video calls.",
    ],
    frames: [{ scene: "covid-call", caption: "Two rooms, two glowing screens, and a clock that kept moving." }],
    gallery: { title: "The COVID calls", caption: "Up to twelve hours a day, and somehow never enough.", scene: "covid-call" },
  },
  {
    id: "ch7",
    number: 7,
    when: "College years",
    title: "Visits That Meant So Much",
    paragraphs: [
      "There were times you came to Chennai without your parents knowing. There were times I went to Coimbatore without mine knowing.",
      "Those visits were ours — a travel bag, a window seat, a city arriving in the distance, and finally, the two of us in the same place.",
    ],
    frames: [{ scene: "secret-visit", caption: "A window seat, and a city getting closer." }],
    gallery: { title: "The secret visits", caption: "A bag, a window seat, and finally the same place.", scene: "secret-visit" },
  },
  {
    id: "ch8",
    number: 8,
    when: "Your Master's · my first job",
    title: "Two Different Dreams, One Relationship",
    paragraphs: [
      "You started preparing to move to Australia for your Master's in Data Science, while I worked towards placements.",
      "You moved to Australia. I finished my degree and started working. Our long-distance relationship stretched across an ocean — with you about four and a half to five and a half hours ahead of me, depending on daylight saving.",
      "It was never only about missing each other. It was about watching you become independent and brave, building your own life, and cheering each other on through love, care, sacrifice, patience, and understanding.",
    ],
    frames: [
      { scene: "australia", caption: "A plane across the sky, and a new chapter that was entirely yours." },
      { scene: "same-moon", caption: "Different countries. Different clocks. The same moon." },
    ],
    gallery: { title: "The Australia chapter", caption: "Your Master's in Data Science, my first job, and one moon.", scene: "australia" },
  },
  {
    id: "ch9",
    number: 9,
    when: "27 December 2025",
    title: "When Our Families Found Out",
    paragraphs: [
      "On December 27, 2025, our parents found out about us.",
      "Some chapters require patience. This was one of them. We kept believing in the future we wanted, and after about six months, our families accepted our relationship.",
    ],
    frames: [{ scene: "families", caption: "A long night, and a sunrise that took its time." }],
    gallery: { title: "The family acceptance", caption: "Six months of patience, and a sunrise at the end of it.", scene: "families" },
  },
  {
    id: "ch10",
    number: 10,
    when: "Today · December 2026",
    title: "Today, and Everything Still Ahead",
    paragraphs: [
      "It's December 2026. We are approaching eight years since January 26, 2019 — years of growing on our own and growing together.",
      "We're still working towards so much: living in the same place, travelling together, building a home, getting married, sharing ordinary days, making new memories, and celebrating birthdays without any distance at all.",
      "We have spent so many years learning how to love across the distance. I cannot wait for the years when we no longer have to.",
    ],
    frames: [{ scene: "future-dream", caption: "Not a memory yet. A dream we are walking towards." }],
    gallery: { title: "The future we dream of", caption: "Not a memory yet — a place we're walking towards.", scene: "future-dream" },
  },
];

export const confessionQuote = "I think we are in love.";
