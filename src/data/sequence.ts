export type SequenceTone = "lavender" | "peach" | "mint" | "pink";

export const sequenceIntro = {
  titleTop: "From the first thought",
  titleBottom: "to the next step",
  lines: ["You work with me directly.", "Personal, direct and on equal terms."],
};

export interface SequenceStep {
  number: string;
  title: string;
  description: string;
  tone: SequenceTone;
}

export const sequence: SequenceStep[] = [
  {
    number: "01",
    title: "Understanding your project",
    description:
      "We discuss your goals, requirements and ideas directly — and decide together whether the project is the right fit.",
    tone: "lavender",
  },
  {
    number: "02",
    title: "Direction & Fixed Price",
    description:
      "I define the approach, write the scope and give you a clear price before work begins.",
    tone: "peach",
  },
  {
    number: "03",
    title: "Design & Development",
    description:
      "I design and build your solution with a focus on usability, performance and quality. You can follow progress and give feedback directly.",
    tone: "mint",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "I help get your project live, hand it over personally, and stay on for support when you need it.",
    tone: "pink",
  },
];
