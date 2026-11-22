import type { ImageAsset } from "@/lib/types";

export type CaseStudyShot = {
  imageKey: string;
  figureClassName?: string;
  className?: string;
  phone?: boolean;
};

export type CaseStudyData = {
  slug: string;
  title: string;
  headline: string;
  lede: string;
  category: string;
  liveUrl: string;
  liveLabel: string;
  credit: string;
  locationLine: string;
  tags: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  snapshot: { label: string; value: string }[];
  overviewTitle: string;
  overviewItalic: string;
  overview: string[];
  background: { heading: string; body: string[] };
  problemTitle: string;
  problemItalic: string;
  problemNote?: string;
  problems: { title: string; description: string }[];
  objectivesTitle: string;
  objectivesItalic: string;
  objectives: string[];
  images: { cover: ImageAsset; hero: ImageAsset } & Record<string, ImageAsset>;
  features: { title: string; why: string; imageKey: string; phone?: boolean }[];
  journeys: { title: string; steps: string[] }[];
  architectureTitle: string;
  architectureItalic: string;
  architectureIntro: string;
  architecture: { name: string; detail: string }[];
  stack: { name: string; role: string }[];
  challenges: { title: string; solution: string }[];
  deliverables: string[];
  notClaimed: string;
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
  relatedProjectIds: string[];
  gallery: CaseStudyShot[];
  ctaLine: string;
};
