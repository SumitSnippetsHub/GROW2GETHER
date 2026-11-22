"use client";

import { CaseStudyView } from "@/components/case-studies/CaseStudyView";
import { tyagiAssociatesStudy } from "@/data/caseStudies/tyagiAssociates";

export function TyagiAssociatesStudy({
  services,
  related,
}: {
  services: { title: string; href: string }[];
  related: { title: string; href: string }[];
}) {
  return <CaseStudyView study={tyagiAssociatesStudy} services={services} related={related} />;
}
