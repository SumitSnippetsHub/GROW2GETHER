import { contact } from "@/data/contact";
import { projects } from "@/data/projects";
import { listedServicePages } from "@/data/servicePages";
import { site } from "@/data/site";
import { projectSlug, publicProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

type Faq = { question: string; answer: string };

export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

const MIN_PRICE_INR = 5900;

export function organizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl(site.logo.src), width: site.logo.width, height: site.logo.height },
    image: absoluteUrl("/og.png"),
    description: site.metaDescription,
    slogan: site.tagline,
    email: contact.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Delhi-NCR" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    founders: [
      {
        "@type": "Person",
        name: "Sumit Mishra",
        jobTitle: "Founder",
        description: "Founder and web developer at grow2gether.",
      },
      {
        "@type": "Person",
        name: "Mohit",
        jobTitle: "Founder",
        description: "Founder at grow2gether.",
      },
    ],
    knowsAbout: [
      "Web design",
      "Website development",
      "E-commerce development",
      "Web application development",
      "Mobile app development",
      "Business process automation",
      "Technical SEO",
      "Next.js",
      "React",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contact.email,
      areaServed: ["IN", "US", "GB"],
      availableLanguage: ["English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital services",
      itemListElement: listedServicePages.map((service) => ({
        "@type": "Offer",
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: service.plans?.length ? Number(service.plans[0]!.priceInr.replace(/[^\d]/g, "")) : MIN_PRICE_INR,
          priceCurrency: "INR",
        },
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: absoluteUrl(service.path),
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    alternateName: ["Grow2Gether", "grow2gether.in"],
    url: absoluteUrl("/"),
    description: site.metaDescription,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

const areas = [
  { "@type": "AdministrativeArea", name: "Delhi-NCR" },
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
];

export function serviceSchema(service: {
  slug: string;
  path?: string;
  title: string;
  summary: string;
  overview: string[];
  plans?: { name: string; priceInr: string }[];
}) {
  const path = service.path ?? `/services/${service.slug}`;
  const offers = service.plans?.length
    ? service.plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.priceInr.replace(/[^\d]/g, ""),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        description: "Tentative package price. Extra functionality is priced separately.",
      }))
    : {
        "@type": "Offer",
        priceCurrency: "INR",
        priceSpecification: { "@type": "PriceSpecification", minPrice: MIN_PRICE_INR, priceCurrency: "INR" },
      };
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: `${service.title} by ${site.name}`,
    serviceType: service.title,
    description: service.overview.join(" ") || service.summary,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: areas,
    offers,
  };
}

export function worksSchema() {
  return {
    "@type": "ItemList",
    name: `Selected work by ${site.name}`,
    numberOfItems: publicProjects.length,
    itemListElement: publicProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        genre: project.category,
        description: project.description ?? project.tagline,
        url: absoluteUrl(`/works/${projectSlug(project.title)}`),
        ...(project.url ? { sameAs: project.url } : {}),
        ...(project.preview ? { image: absoluteUrl(project.preview.src) } : {}),
        contributor: { "@id": ORG_ID },
      },
    })),
  };
}

export function creativeWorkSchema(project: (typeof projects)[number]) {
  const path = `/works/${projectSlug(project.title)}`;
  return {
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(path)}#work`,
    name: project.title,
    headline: project.tagline ?? project.title,
    genre: project.category,
    description: project.summary ?? project.description ?? project.tagline,
    url: absoluteUrl(path),
    ...(project.url ? { sameAs: project.url } : {}),
    ...(project.preview ? { image: absoluteUrl(project.preview.src) } : {}),
    creator: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function articleSchema(article: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string | undefined;
  image?: { src: string };
}) {
  const path = `/blog/${article.slug}`;
  return {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(path)}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    inLanguage: "en-IN",
    mainEntityOfPage: absoluteUrl(path),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: absoluteUrl(article.image?.src ?? "/og.png"),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
