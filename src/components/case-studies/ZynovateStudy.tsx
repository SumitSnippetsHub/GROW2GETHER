"use client";

import { CaseStudyView } from "@/components/case-studies/CaseStudyView";
import { zynovateStudy } from "@/data/caseStudies/zynovate";

export function ZynovateStudy({
  services,
  related,
}: {
  services: { title: string; href: string }[];
  related: { title: string; href: string }[];
}) {
  return <CaseStudyView study={zynovateStudy} services={services} related={related} />;
}
