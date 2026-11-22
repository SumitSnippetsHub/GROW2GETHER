"use client";

import { CaseStudyView } from "@/components/case-studies/CaseStudyView";
import { tyagRajStudy } from "@/data/caseStudies/tyagRaj";

export function TyagRajStudy({
  services,
  related,
}: {
  services: { title: string; href: string }[];
  related: { title: string; href: string }[];
}) {
  return <CaseStudyView study={tyagRajStudy} services={services} related={related} />;
}
