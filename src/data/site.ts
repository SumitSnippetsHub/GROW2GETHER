import type { NavLink } from "@/lib/types";

const envUrl = typeof process !== "undefined" ? process.env?.NEXT_PUBLIC_SITE_URL : undefined;

const CANONICAL_ORIGIN = "https://www.grow2gether.in";

/** The bare domain and http both redirect, so canonicals must always use https + www. */
function canonicalOrigin(value: string | undefined) {
  if (!value) return CANONICAL_ORIGIN;
  try {
    const url = new URL(value);
    if (url.hostname === "grow2gether.in" || url.hostname === "www.grow2gether.in") return CANONICAL_ORIGIN;
    return url.origin;
  } catch {
    return CANONICAL_ORIGIN;
  }
}

export const site = {
  name: "grow2gether",
  url: canonicalOrigin(envUrl),
  title: "grow2gether | Web Design & Development in India, Delhi-NCR",
  metaDescription:
    "Custom websites, online shops, web apps and automations by grow2gether, New Delhi. Serving India, the US and UK. Fixed price, free 30-minute call.",
  tagline: "Websites, shops and apps.",
  description:
    "Grow2Gether is our independent studio for custom websites, online shops and web apps that help businesses grow. Designed and developed by Sumit and Mohit.",
  locale: "en_IN",
  /** Last editorial pass over public pages. Sitemap lastmod when a URL has no stronger date. */
  contentUpdated: "2026-12-06",
  location: {
    city: "New Delhi",
    region: "Delhi-NCR",
    country: "IN",
    countryName: "India",
    line: "Based in India, Delhi-NCR. Serving the US, UK and worldwide.",
  },
  keywords: [
    "web design agency Delhi-NCR",
    "website development company India",
    "web design for US businesses",
    "web design for UK businesses",
    "custom website design India",
    "ecommerce website development",
    "web application development",
    "Next.js developer India",
    "business automation",
    "grow2gether",
  ],
  logo: { src: "/brand/grow2gether-logo.png", alt: "grow2gether", width: 857, height: 212 },
  primaryCta: { label: "Let's Build 2gether", href: "/#contact" as const },
  secondaryCta: { label: "From ₹5,900", href: "/#products" as const },
  trustLine: ["Websites", "Shops", "Apps", "Automations"],

  hero: {
    eyebrow: "grow2gether",
    status: "5 out of 5 stars",
    lines: ["Websites,", "Shops & Apps,", "worth it."],
    lead: "We build custom websites, online shops, web apps and automations that help businesses generate more inquiries, increase sales and simplify their work.",
    support: "More inquiries, more sales, and simpler everyday work.",
    pillars: [
      {
        index: "01",
        title: "Websites",
        text: "Professional presence, trust, and qualified inquiries.",
      },
      {
        index: "02",
        title: "Shops",
        text: "Easy purchasing and processes that save time.",
      },
      {
        index: "03",
        title: "Apps",
        text: "Products that simply work and people enjoy using.",
      },
    ],
    tracks: [
      { label: "From ₹5,900", text: "Individual solutions, transparent fixed price" },
      { label: "30 minutes", text: "Free conversation. The fixed price comes after." },
    ],
    featured: {
      label: "Selected work",
      title: "Live projects",
      text: "From companies we built for.",
      href: "/works",
    },
  },

  nav: [
    { label: "Work", href: "/works" },
    { label: "Services", href: "/services" },
    { label: "Why us", href: "/#why" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#products" },
    { label: "Reviews", href: "/#testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/#faq" },
  ] satisfies NavLink[],
};
