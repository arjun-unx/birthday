/**
 * 100 little reasons — 10 categories × 10.
 * Written as sincere observations rather than invented incidents.
 * Edit freely: each string is one reason.
 */

export interface ReasonCategory {
  id: string;
  title: string;
  icon: "smile" | "brain" | "mountain" | "heart" | "compass" | "sparkles" | "message" | "hand" | "moon" | "star";
  reasons: string[];
}

export const reasonsIntro = {
  heading: "100 Little Reasons Why I Love You",
  sub: "Not just because you're my girlfriend. Because you're you.",
};

export const reasonCategories: ReasonCategory[] = [
  {
    id: "smile",
    title: "Your smile & expressions",
    icon: "smile",
    reasons: [
      "Your smile changes the mood of any room it walks into — including a video call from another country.",
      "The small smile you used to give me in school still lives somewhere in my chest.",
      "You smile with your eyes before you smile with your mouth.",
      "When you try not to laugh and fail completely, it's my favourite thing to watch.",
      "Your shy expression when you're being complimented — you never quite know what to do with your face.",
      "The way your face lights up when you talk about something you genuinely care about.",
      "Your 'I'm not impressed' look, which somehow still manages to be cute.",
      "You can say a whole paragraph with a single expression.",
      "Your laugh is honest. It never sounds like you're performing it.",
      "Even on tired days, your smile shows up eventually. It always finds its way back.",
    ],
  },
  {
    id: "mind",
    title: "Your mind",
    icon: "brain",
    reasons: [
      "You are genuinely, seriously intelligent — and you never use it to make anyone feel small.",
      "You chose Data Science, a field that asks a lot of a person, and you met it head-on.",
      "You think before you speak, so when you say something, it means something.",
      "You ask the kind of questions that make me see things differently.",
      "You are curious. You want to understand how things work, not just that they work.",
      "You've always taken your studies seriously, even when it would have been easier not to.",
      "You can focus in a way I deeply admire.",
      "You learn quickly, and you keep learning long after you have to.",
      "You give good advice — the practical kind, not just the comforting kind.",
      "Talking to you makes me want to be sharper, better read, and more thoughtful.",
    ],
  },
  {
    id: "ambition",
    title: "Your ambition & determination",
    icon: "mountain",
    reasons: [
      "You had a dream big enough to cross an ocean for, and you actually went.",
      "You don't wait for life to happen to you. You go and build it.",
      "When something is hard, you get quieter and more determined, not louder and more defeated.",
      "You set goals for yourself and hold yourself to them.",
      "You've worked for everything you have, and it shows in how you carry yourself.",
      "You don't let other people's doubts become your own.",
      "You're proud of your progress, but never satisfied enough to stop.",
      "You believe your future is worth working for — and that makes me believe it too.",
      "You keep going on the days nobody is watching or clapping.",
      "Your ambition is your own. It isn't about impressing anyone; it's about becoming who you want to be.",
    ],
  },
  {
    id: "kindness",
    title: "Your kindness & care",
    icon: "heart",
    reasons: [
      "You care about people in quiet, practical ways that they don't always notice.",
      "You remember what matters to the people you love.",
      "You're kind even to people who haven't earned it yet.",
      "You notice when someone is having a hard time, even when they're hiding it.",
      "You've never made me feel silly for something I was worried about.",
      "You take care of the people around you without making a big deal of it.",
      "Your kindness isn't weak. It has backbone.",
      "You forgive more generously than most people I know.",
      "You make people feel welcome, even when you're the reserved one in the room.",
      "You have a soft heart that the world hasn't managed to harden.",
    ],
  },
  {
    id: "independence",
    title: "Your independence & courage",
    icon: "compass",
    reasons: [
      "You moved to a new country and built a life there with your own two hands.",
      "You're independent without ever being distant.",
      "You can sit with uncertainty and still make good decisions.",
      "You figure things out — new cities, new systems, new routines — without needing anyone to hold your hand.",
      "You have the courage to start over when starting over is the right thing to do.",
      "You stand by your choices, even when they're unpopular.",
      "You know your own mind, and you're learning to trust it more every year.",
      "You've grown so much since the girl on the first bench — and you're still unmistakably her.",
      "You chose a harder path because it was the right path for you. That takes real nerve.",
      "You make being brave look calm.",
    ],
  },
  {
    id: "playful",
    title: "Your playful side",
    icon: "sparkles",
    reasons: [
      "Behind the quiet, reserved exterior, there's a playful person — and I'm lucky enough to know her.",
      "You once pinched my cheeks, and honestly, I've never recovered.",
      "Your teasing is affectionate, never cruel.",
      "You can turn a boring conversation into something we're both laughing at.",
      "You let yourself be silly with me, and I don't take that for granted.",
      "Your humour sneaks up on people. They don't expect it, and then you get them.",
      "You laugh at my jokes, even the ones that don't deserve it. (Especially those.)",
      "You can be serious about life without being serious all the time.",
      "You still have a little mischief in you, and I hope you never lose it.",
      "Being with you, even through a screen, feels lighter.",
    ],
  },
  {
    id: "communication",
    title: "The way you talk to me",
    icon: "message",
    reasons: [
      "You told me 'I think we are in love' before I was brave enough to say anything at all.",
      "When you say something kind, I know you mean it.",
      "You're honest with me, even when honesty is the harder option.",
      "You explain your feelings in a way that helps us understand each other, not fight each other.",
      "You can talk for hours, and you can also be comfortably quiet with me.",
      "You listen properly — not just waiting for your turn to talk.",
      "Your messages can change the direction of my entire day.",
      "You have a way of saying exactly the thing I needed to hear.",
      "You are willing to have difficult conversations because you care about where we're going.",
      "Twelve-hour calls with you never once felt long enough.",
    ],
  },
  {
    id: "support",
    title: "How you love & support",
    icon: "hand",
    reasons: [
      "You helped me with studies, assignments, and life — and you never made me feel like a burden.",
      "You believe in me on days I don't believe in myself.",
      "You celebrate my small wins like they're big ones.",
      "You support my dreams without ever asking me to shrink them.",
      "You make me want to grow, not because you demand it, but because you inspire it.",
      "You've helped me become a better version of myself — more patient, more thoughtful, more grown-up.",
      "You love me in actions, not just in words.",
      "You stay on my side, and when I'm wrong, you tell me kindly.",
      "You make me feel chosen, again and again.",
      "With you, I never feel alone, no matter how many kilometres are between us.",
    ],
  },
  {
    id: "strength",
    title: "Your quiet strength",
    icon: "moon",
    reasons: [
      "You have stayed through cities, time zones, and an entire ocean.",
      "You were patient when our families needed time, and you never stopped believing.",
      "You don't give up on people you love.",
      "You handle hard seasons with more grace than you give yourself credit for.",
      "You can feel deeply and still keep going.",
      "You've carried a lot without letting it make you bitter.",
      "You make long distance feel like something we're doing together, not something happening to us.",
      "When things get heavy, you look for a solution instead of someone to blame.",
      "Your commitment is steady. Not loud, not dramatic — just always there.",
      "You've shown me that love can be strong without being loud.",
    ],
  },
  {
    id: "you",
    title: "Simply, you",
    icon: "star",
    reasons: [
      "You are your own person, with your own dreams, and that's exactly who I fell for.",
      "You make ordinary moments feel like they matter.",
      "You're the first person I want to tell good news to.",
      "You are the person I miss most when something beautiful happens and you're not there.",
      "You are home, even though we haven't built one yet.",
      "You're the reason a date like January 26 means more to me than it does to anyone else.",
      "You make the future feel like something to look forward to, not something to worry about.",
      "You've been part of almost every version of me since school.",
      "There are things you do without noticing that I notice every single time.",
      "Because out of everyone in this big universe, it's you — and it has always been you.",
    ],
  },
];

export const TOTAL_REASONS = reasonCategories.reduce((n, c) => n + c.reasons.length, 0);
