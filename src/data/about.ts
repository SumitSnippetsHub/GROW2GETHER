export type AboutTone = "lavender" | "peach" | "mint" | "pink";

export const aboutHero = {
  eyebrow: "About grow2gether",
  titleTop: "Two people,",
  titleAccent: "one studio.",
  leadBefore: "We're",
  leadAfter: "We design and build websites, online shops, apps and automations, and you talk to us directly.",
  chips: ["India, Delhi-NCR", "Serving the US, UK & worldwide"],
};

/** `*word*` renders in the logo italic. */
export const aboutStory = {
  label: "Our story",
  text: "*Grow2Gether* is our independent studio. We build modern websites, online shops and apps with a focus on quality, clean code and user experience. Every project starts from scratch, the price is agreed before we begin, and we stay your contact after launch.",
};

export const aboutFacts: { value: string; label: string; text: string; tone: AboutTone }[] = [
  {
    value: "2",
    label: "People",
    text: "You talk to Sumit and Mohit, the two people who design and build your project.",
    tone: "lavender",
  },
  {
    value: "₹5,900",
    label: "Starting price",
    text: "Individual solutions start here. The fixed price is agreed before work begins.",
    tone: "peach",
  },
  {
    value: "30 min",
    label: "First call, free",
    text: "Over Google Meet, phone or WhatsApp. You receive the fixed price afterwards.",
    tone: "mint",
  },
  {
    value: "IN · US · UK",
    label: "Where we work",
    text: "Based in Delhi-NCR, working with businesses in India and clients worldwide.",
    tone: "pink",
  },
];

export const aboutValues = {
  titleTop: "What we",
  titleAccent: "stand for.",
  description: "What is considered an extra elsewhere is standard here.",
};

export const aboutProcess = {
  titleTop: "How a project",
  titleAccent: "runs.",
  description: "Four clear steps, from the first conversation to support after launch.",
};

export const aboutWork = {
  titleTop: "Recent",
  titleAccent: "work.",
  description: "Websites and shops we designed and built.",
};

export const aboutBuild = {
  titleTop: "What we",
  titleAccent: "build.",
  description:
    "Mostly Next.js, React and Astro, hosted on Vercel. The stack follows the project: a fast marketing site, an online shop or a web app each get what suits them.",
  stack: ["Next.js", "React", "Astro", "Vercel"],
};

export const aboutCta = {
  titleTop: "Let's build",
  titleAccent: "2gether.",
  text: "The first 30-minute conversation is free. You receive the fixed price afterwards.",
};
