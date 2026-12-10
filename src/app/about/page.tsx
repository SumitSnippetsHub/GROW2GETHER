import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { AboutView } from "@/components/sections/AboutView";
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
      <AboutView />
    </SiteShell>
  );
}
