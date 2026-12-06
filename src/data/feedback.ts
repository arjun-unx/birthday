/** "Before You Leave, One Little Thing…" — wording for her private note to Arjun. */
export const feedbackCopy = {
  heading: "Before You Leave, One Little Thing…",
  sub: "I made this little world for you. But I would love to know what it felt like to experience it.",
  questions: [
    { id: "favourite", label: "What was your favourite part of this little birthday world?" },
    { id: "smile", label: "Was there a moment that made you smile?" },
    { id: "emotional", label: "Was there anything that made you emotional?" },
    { id: "wish", label: "Is there something you wish I had included?" },
    { id: "after", label: "What would you like to tell me after exploring everything?" },
  ],
  reactions: ["Made me smile", "Made me emotional", "Felt like a little movie", "Loved the memories", "Loved the birthday surprise", "Something else"],
  placeholder: "Anything you want to tell me… I'll love reading it.",
  button: "Send My Little Note to Arjun",
  sent: ["Your little note has been safely delivered.", "Thank you for letting me know what this meant to you."],
  optional: "Everything here is optional. Answer as much or as little as you like.",
};

export const FEEDBACK_LIMITS = { answer: 1500, message: 5000 };
