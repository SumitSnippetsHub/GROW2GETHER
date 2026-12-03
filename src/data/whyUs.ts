import type { WhyUsItem } from "@/lib/types";

export const whyIntro = {
  eyebrow: "Why we",
  title: "A matter of course for us.",
  description:
    "What is considered an extra elsewhere is standard here. Sumit and Mohit work under Grow2Gether as an independent studio and stay close to the work.",
  titleTop: "What is considered an extra elsewhere,",
  titleBottom: "is a matter of course for us",
  founder: {
    name: "Sumit & Mohit",
    role: "The team behind Grow2Gether",
    photo: { src: "/images/team/sumit-mohit.jpg", alt: "Sumit and Mohit, the team behind Grow2Gether" },
  },
};

export const whyUs: WhyUsItem[] = [
  {
    title: "Individual instead of a template",
    signal: "start.from(scratch)",
    description: "We're starting from scratch. That's why your page won't look like a hundred others.",
  },
  {
    title: "Direct contact with the team",
    signal: "contact.theTeam()",
    description: "You write to Sumit and Mohit directly. No project manager in between.",
  },
  {
    title: "Satisfaction guarantee",
    signal: 'done.when("you are satisfied")',
    description: "A project is only finished when you are completely satisfied.",
  },
  {
    title: "Transparent fixed price",
    signal: "price.before(start)",
    description: "We talk openly about money before we start, not only when the bill arrives.",
  },
  {
    title: "SEO and performance included",
    signal: "ship.fast().findable()",
    description: "Fast loading times and a clean technical SEO setup come standard, not as an add-on.",
  },
  {
    title: "Support after launch",
    signal: "support.after(launch)",
    description: "After go-live, we stay your contact for updates, questions and new ideas.",
  },
];
