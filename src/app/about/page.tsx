import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/sections/Intro";
import { MatterOfCourse } from "@/components/sections/MatterOfCourse";
import { RouteHero } from "@/components/sections/RouteHero";
import { Sequence } from "@/components/sections/Sequence";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Sumit and Mohit, the Team Behind grow2gether",
  description:
    "grow2gether is the independent web studio of Sumit and Mohit in Delhi-NCR. Custom websites, shops, apps and automations, built by the people you talk to.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            url: absoluteUrl("/about"),
            name: "About grow2gether",
            isPartOf: { "@id": WEBSITE_ID },
            mainEntity: { "@id": ORG_ID },
            inLanguage: "en-IN",
          },
          breadcrumbSchema([{ name: "About", path: "/about" }]),
        )}
      />
      <RouteHero route="about" />
      <Intro />
      <MatterOfCourse />
      <Sequence />
      <Contact />
    </SiteShell>
  );
}
