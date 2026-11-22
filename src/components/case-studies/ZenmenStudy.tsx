"use client";

import { CaseStudyView } from "@/components/case-studies/CaseStudyView";
import { zenmenStudy } from "@/data/caseStudies/zenmen";

export function ZenmenStudy({
  services,
  related,
}: {
  services: { title: string; href: string }[];
  related: { title: string; href: string }[];
}) {
  return <CaseStudyView study={zenmenStudy} services={services} related={related} />;
}
