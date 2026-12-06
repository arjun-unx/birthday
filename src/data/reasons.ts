/**
 * 100 little reasons — exactly 10 themes × 10 reasons.
 * Written as honest observations and real shared memories, never invented incidents.
 * Edit freely: each string is one reason. Keep each theme at 10 to keep the total at 100.
 */

export type ReasonIcon = "sparkles" | "smile" | "brain" | "heart" | "coffee" | "mountain" | "hand" | "book" | "camera" | "home";

export interface ReasonCategory {
  id: string;
  title: string;
  icon: ReasonIcon;
  /** lantern colour (paper) and glow */
  hue: string;
  glow: string;
  reasons: string[];
}

export const reasonsIntro = {
  heading: "100 Little Reasons Why I Love You",
  sub: "A hundred lanterns, one for every reason. Light them one at a time — not because you're my girlfriend, but because you're you.",
  completion: {
    heading: "All one hundred lanterns are lit.",
    lines: [
      "That's a hundred reasons, Bhavishya — and honestly, I could have kept going.",
      "Some of them are about the way you smile, some about the way you think, some about the way you've grown. A few are about us. Most of them are simply about you.",
      "If you ever forget how much you're loved, come back to this lake and look up.",
    ],
    sign: "— Arjun",
  },
};

export const reasonCategories: ReasonCategory[] = [
  {
    id: "way-you-are",
    title: "The way you are",
    icon: "sparkles",
    hue: "#d9cff5",
    glow: "#b9a7e8",
    reasons: [
      "You are your own person, with your own dreams — and that's exactly who I fell for.",
      "You're quiet until you're comfortable, and then you're the best company in the world.",
      "You're shy about affection but never shy about what you believe is right.",
      "You're serious about life without being serious all the time.",
      "You have a softness the world hasn't managed to harden.",
      "You're the same girl from the first bench, just braver.",
      "You don't perform for anyone. What people see is really you.",
      "You make ordinary moments feel like they matter.",
      "You have a calm about you that makes hard days easier to stand next to.",
      "Out of everyone in this big universe, it's you — and it has always been you.",
    ],
  },
  {
    id: "smile",
    title: "Your smile & expressions",
    icon: "smile",
    hue: "#f6d3dc",
    glow: "#e9a8b8",
    reasons: [
      "Your smile changes the mood of any room — including a video call from another country.",
      "The small smiles you gave me in school still live somewhere in my chest.",
      "You smile with your eyes before you smile with your mouth.",
      "When you try not to laugh and fail completely, it's my favourite thing to watch.",
      "Your shy face when you're complimented — you never know what to do with it.",
      "Your face lights up when you talk about something you genuinely care about.",
      "Your 'I'm not impressed' look somehow still manages to be cute.",
      "You can say a whole paragraph with a single expression.",
      "Your laugh is honest. It never sounds like you're performing it.",
      "On Republic Day, you hid your face and smiled — and I've been chasing that smile ever since.",
    ],
  },
  {
    id: "mind",
    title: "Your mind & ambitions",
    icon: "brain",
    hue: "#cfe1f5",
    glow: "#9cc4e6",
    reasons: [
      "You're genuinely, seriously intelligent — and you never use it to make anyone feel small.",
      "You chose Data Science, a field that asks a lot, and you met it head-on.",
      "You had a dream big enough to cross an ocean for, and you actually went.",
      "You think before you speak, so when you say something, it means something.",
      "You're curious. You want to understand how things work, not just that they work.",
      "You've taken your studies seriously since school, even when it would have been easier not to.",
      "You set goals and hold yourself to them.",
      "Your ambition is yours — it's about becoming who you want to be, not impressing anyone.",
      "You give advice that's practical, not just comforting.",
      "Talking to you makes me want to be sharper and more thoughtful.",
    ],
  },
  {
    id: "kindness",
    title: "Your kindness",
    icon: "heart",
    hue: "#f3c4cf",
    glow: "#c98a9b",
    reasons: [
      "You care about people in quiet, practical ways they don't always notice.",
      "You remember what matters to the people you love.",
      "You're kind even to people who haven't earned it yet.",
      "You notice when someone's having a hard time, even when they hide it.",
      "You've never made me feel silly for something I was worried about.",
      "Your kindness isn't weak. It has a backbone.",
      "You forgive more generously than most people I know.",
      "You make people feel welcome, even when you're the reserved one in the room.",
      "You think about how your words will land before you say them.",
      "You're gentle with others even on days you aren't gentle with yourself.",
    ],
  },
  {
    id: "habits",
    title: "Your little ways",
    icon: "coffee",
    hue: "#f3e4c8",
    glow: "#e8c98f",
    reasons: [
      "The way you go quiet when you're concentrating.",
      "The way you try to hide that you're happy, and never quite manage it.",
      "The way you tease me — affectionate, never cruel.",
      "The way you're secretly playful underneath all that reserve.",
      "The way your messages can change the direction of my whole day.",
      "The way you work around a time difference without making it my problem.",
      "The way you let yourself be silly with me. I never take that for granted.",
      "The way you can talk for hours and also be comfortably quiet with me.",
      "The way you still have a little mischief in you — the kind that pinches cheeks.",
      "The little things you do without noticing, which I notice every single time.",
    ],
  },
  {
    id: "strength",
    title: "Your strength",
    icon: "mountain",
    hue: "#cde6dd",
    glow: "#8fc2ae",
    reasons: [
      "You moved to a new country and built a life there with your own two hands.",
      "When something is hard, you get quieter and more determined, not more defeated.",
      "You were patient when our families needed time, and you never stopped believing.",
      "You've stayed through cities, time zones, and an entire ocean.",
      "You keep going on the days nobody is watching or clapping.",
      "You can feel deeply and still keep moving forward.",
      "You chose a harder path because it was the right one for you.",
      "You figure things out — new systems, new routines — without needing anyone to hold your hand.",
      "Your commitment is steady. Not loud, not dramatic — just always there.",
      "You make being brave look calm.",
    ],
  },
  {
    id: "care",
    title: "The way you care",
    icon: "hand",
    hue: "#f8d9c4",
    glow: "#e6ad8a",
    reasons: [
      "You helped me with studies, assignments, and life — and never made me feel like a burden.",
      "You believe in me on the days I don't believe in myself.",
      "You celebrate my small wins like they're big ones.",
      "You support my dreams without ever asking me to shrink them.",
      "You listen properly, not just waiting for your turn to talk.",
      "You're honest with me, even when honesty is the harder option.",
      "You love in actions, not just in words.",
      "When I'm wrong, you tell me — kindly.",
      "You make me feel chosen, again and again.",
      "With you, I never feel alone, however many kilometres are between us.",
    ],
  },
  {
    id: "teach",
    title: "The things you teach me",
    icon: "book",
    hue: "#dfeccb",
    glow: "#a9c98a",
    reasons: [
      "You taught me that patience is a kind of love.",
      "You taught me how to talk about feelings instead of fighting about them.",
      "You've shown me what real discipline looks like.",
      "You taught me that independence and closeness can live together.",
      "You've taught me to listen more carefully.",
      "You taught me that distance is something two people can manage, not just survive.",
      "You've shown me how to be brave without being loud.",
      "You taught me that consistency means more than grand gestures.",
      "You've helped me become a more patient, more thoughtful, more grown-up version of myself.",
      "You taught me that love can be strong without being dramatic.",
    ],
  },
  {
    id: "memories",
    title: "The memories we share",
    icon: "camera",
    hue: "#f6e2b3",
    glow: "#e8c98f",
    reasons: [
      "You knew who I was in Section C, back in our tuition days, before I really knew you.",
      "You sat on the first bench, and I spent 11th standard looking your way from the floor.",
      "You noticed me during PT, and those small smiles made every match worth playing.",
      "You told me \"I think we are in love\" before I was brave enough to say anything at all.",
      "You once pinched my cheeks, and honestly, I've never recovered.",
      "You decided with me to focus on 12th standard — and we both kept that promise.",
      "At farewell, a bottle-spin and an arm-wrestle gave me the first time I touched your hand.",
      "You kept choosing me from Coimbatore while I was in Chennai.",
      "Twelve-hour days of talking during COVID never once felt long enough.",
      "We waited patiently, together, until our families accepted us.",
    ],
  },
  {
    id: "future",
    title: "The future I imagine",
    icon: "home",
    hue: "#e3d6f3",
    glow: "#a99ad8",
    reasons: [
      "You make the future feel like something to look forward to, not something to worry about.",
      "I can already picture two coffee cups next to each other on our counter.",
      "I want to hear about your day without checking the clock first.",
      "I want to celebrate your career wins standing right beside you.",
      "I want to travel with you without planning around a time difference.",
      "I want a birthday of yours where I hand you the cake myself.",
      "I want ordinary Tuesdays with you — the kind we used to miss.",
      "I want to build a home that's warm, a little messy, and completely ours.",
      "You're home, even though we haven't built one yet.",
      "Because whatever the next chapters hold, I want to read them with you.",
    ],
  },
];

export const TOTAL_REASONS = reasonCategories.reduce((n, c) => n + c.reasons.length, 0);
