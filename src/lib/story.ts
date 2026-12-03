
export const STORY_SCENES = [
  {
    id: "opening",
    title: "60 SECONDS.",
    subtitle: "The Year That Almost Slipped Away.",
    duration: 8,
    background: "#0D2B17",
    foreground: "#FFD438",
    narration: "",
  },
  {
    id: "student",
    title: "Five years. One dream.",
    subtitle: "A final-year student. A freelance developer.",
    duration: 12,
    background: "#FFF3D3",
    foreground: "#0D2B17",
    narration:
      "Five years of lectures, sleepless nights and endless lines of code. Graduation was finally within reach.",
  },
  {
    id: "deadline",
    title: "20 minutes.",
    subtitle: "₦23,000 outstanding. One final deadline.",
    duration: 10,
    background: "#F36B12",
    foreground: "#0D2B17",
    narration:
      "But there was one last obstacle. I had twenty minutes to clear my outstanding school fees.",
  },
  {
    id: "payday",
    title: "16.34 USDC",
    subtitle: "The money arrived. But there was a problem.",
    duration: 10,
    background: "#FFD438",
    foreground: "#0D2B17",
    narration:
      "My client finally paid. I had enough money, but it was sitting in my crypto wallet.",
  },
  {
    id: "pressure",
    title: "Time was running out.",
    subtitle: "Cancelled orders. Unanswered messages.",
    duration: 12,
    background: "#F36B12",
    foreground: "#0D2B17",
    narration:
      "One merchant cancelled. Another wasn't responding. Every minute brought me closer to another year in school.",
  },
  {
    id: "discovery",
    title: "Bro, have you tried Monica?",
    subtitle: "Sometimes, one message changes everything.",
    duration: 15,
    background: "#BCE5CD",
    foreground: "#0D2B17",
    narration:
      "Guy, why are you still waiting for a buyer? Try Monica. Send your USDC and receive naira automatically after confirmation.",
  },
  {
    id: "conversion",
    title: "₦23,529.60",
    subtitle: "From USDC to real-life possibilities.",
    duration: 12,
    background: "#009421",
    foreground: "#FFF3D3",
    narration:
      "No waiting for a buyer. No negotiations. My crypto became naira.",
  },
  {
    id: "payment",
    title: "03:42",
    subtitle: "School fees paid. Deadline met.",
    duration: 10,
    background: "#0D2B17",
    foreground: "#FFD438",
    narration:
      "With three minutes and forty-two seconds left, I finally cleared my outstanding fees.",
  },
  {
    id: "graduation",
    title: "I made it.",
    subtitle: "One minute. An entire year saved.",
    duration: 15,
    background: "#FFD438",
    foreground: "#0D2B17",
    narration:
      "To someone else, it was just a crypto transaction. To me, it was the difference between graduating and spending another year in school.",
  },
  {
    id: "sharing",
    title: "Life moves.",
    subtitle: "Money should too.",
    duration: 0,
    background: "#FFF3D3",
foreground: "#0D2B17",
    narration: "",
  },
] as const;

export type StoryScene = (typeof STORY_SCENES)[number];
