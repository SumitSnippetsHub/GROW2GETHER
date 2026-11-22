import type { Industry } from "@/lib/types";
import { publicProjects } from "@/lib/projects";

export const industriesIntro = {
  eyebrow: "Clients",
  title: "Built for real businesses.",
  description:
    "Law firms, fashion labels, groomswear houses and personal brands. Every one of them live today.",
};

export const industries: Industry[] = publicProjects.map((project) => ({
  title: project.title,
  focus: project.category,
  ...(project.preview ? { image: project.preview } : {}),
}));
