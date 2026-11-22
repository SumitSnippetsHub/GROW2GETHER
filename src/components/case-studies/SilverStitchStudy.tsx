"use client";

import { CaseStudyView } from "@/components/case-studies/CaseStudyView";
import { silverStitchStudy } from "@/data/caseStudies/silverStitch";

export function SilverStitchStudy({
  services,
  related,
}: {
  services: { title: string; href: string }[];
  related: { title: string; href: string }[];
}) {
  return <CaseStudyView study={silverStitchStudy} services={services} related={related} />;
}
