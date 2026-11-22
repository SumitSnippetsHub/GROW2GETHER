import type { Engagement, Project } from "@/lib/types";

export type { Engagement };

export const engagementLabels: Record<Engagement, string> = {
  independent: "Independent Project",
  personal: "Personal Project",
  professional: "Professional Work",
};

export const professionalDisclosure = {
  title: "Project Attribution",
  body: "This project was undertaken as part of my professional experience with an organization. This case study is intended to highlight my individual professional contributions, experience and technical skills. Project ownership, organizational responsibilities and intellectual property rights remain subject to the applicable agreements and rights of the respective parties.",
};

export function engagementLabel(project: Pick<Project, "engagement">) {
  return engagementLabels[project.engagement];
}

export function isProfessionalWork(project: Pick<Project, "engagement">) {
  return project.engagement === "professional";
}

export const portfolioGroups = [
  {
    engagement: "professional" as const,
    title: "Professional Work",
    description:
      "Projects I've independently designed and developed as part of my professional experience, contributing to real-world products, platforms and digital solutions.",
  },
  {
    engagement: "independent" as const,
    title: "Freelance Projects",
    description:
      "Websites and digital solutions built through independent client engagements, transforming business ideas into functional, thoughtfully designed digital experiences.",
  },
];
