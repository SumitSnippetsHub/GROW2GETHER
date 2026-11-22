import { projectStills } from "@/data/images";
import type { CaseStudyData } from "@/data/caseStudies/types";
import type { ImageAsset } from "@/lib/types";

const shot = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const zynovateStudy: CaseStudyData = {
  slug: "zynovate",
  title: "Zynovate",
  headline: "The public face of a product studio — designed as a product.",
  lede: "A Next.js marketing website for Zynovate: cinematic on desktop, clear on mobile, with a real Amrut.ai case study and enquiries that open a prepared Gmail draft. Independently developed as freelance work.",
  category: "Website / Software studio",
  liveUrl: "https://www.zynovate.in/",
  liveLabel: "View the live studio site",
  credit: "Independently developed as freelance work. grow2gether does not own the company.",
  locationLine: "Zynovate is in Noida Sector 2, Uttar Pradesh.",
  tags: ["Next.js", "TypeScript", "Tailwind", "GSAP", "Studio website", "Noida"],
  seo: {
    title: "Zynovate — Studio Website Case Study",
    description:
      "Case study: Zynovate’s Next.js company website — services, product types, an Amrut.ai product story, desktop motion with a mobile fallback, and Gmail enquiry without a backend. Independently developed as freelance work.",
    keywords: [
      "Zynovate case study",
      "software studio website",
      "Next.js marketing site",
      "Noida technology company website",
      "Amrut.ai case study page",
      "studio website without backend",
    ],
  },
  overviewTitle: "The studio,",
  overviewItalic: "told as a website.",
  problemTitle: "A brochure cannot",
  problemItalic: "win serious work.",
  objectivesTitle: "What the site",
  objectivesItalic: "had to carry.",
  architectureTitle: "A frontend site.",
  architectureItalic: "No backend.",
  snapshot: [
    { label: "Type", value: "Multi-page marketing website" },
    { label: "Industry", value: "Software and digital product studio" },
    { label: "Audience", value: "Founders and teams hiring a product studio" },
    { label: "Status", value: "Live at zynovate.in" },
    { label: "Stack", value: "Next.js · React · TypeScript · Tailwind" },
    { label: "Enquiry", value: "Gmail draft — nothing stored on a server" },
  ],
  overview: [
    "Zynovate is a technology studio in Noida. This project is its public website: a multi-page Next.js experience that presents the company, its services and product types, a dedicated Amrut.ai case study, and a way to start a project. There is no backend and no database.",
    "Copy, links and image paths live in TypeScript data files. Pages compose sections around that content. Visitors can move from a long homepage narrative into eight service pages, six product-type pages, a works gallery, and an Amrut.ai story that is not a reused service template.",
    "Desktop visits get scroll-driven motion with GSAP and Lenis. Phones, touch devices and reduced-motion requests get the same content in stacked layouts. Enquiry forms validate in the browser and open a prepared Gmail draft to the studio.",
  ],
  background: {
    heading: "A studio site, not a template.",
    body: [
      "Zynovate presents itself as a technology and software company that designs and engineers websites, web and mobile apps, SaaS platforms and custom software — from a first sketch through launch and later support. The website had to carry that story with the same standard of craft the studio claims for client work.",
      "The intended experience is closer to an agency site than a corporate brochure: large display type, a warm brown palette, grain, device frames, and scroll-driven scenes on desktop. A visitor who never opens the menu still meets services, work, process, questions and contact on the homepage.",
    ],
  },
  problemNote:
    "The following gaps are inferred from what the product implements. They were not written as a client brief in the source we reviewed.",
  problems: [
    {
      title: "A generic brochure cannot explain the offer",
      description:
        "A product studio needs dedicated pages for web, mobile, SaaS, custom software, design, APIs, automation and maintenance — not a single services paragraph.",
    },
    {
      title: "Motion-heavy sites often fail on phones",
      description:
        "Pinned scenes and smooth scroll feel considered on a large desktop and hostile on a thumb. The site needed a real fallback, not a squeezed timeline.",
    },
    {
      title: "Enquiry tools usually imply a server",
      description:
        "This engagement did not run a CMS, database or form endpoint. Leads still had to leave the browser as a structured message.",
    },
    {
      title: "One real product story cannot look like a service page",
      description:
        "Amrut.ai is the live case study in the source. A shared detail template would flatten the only proof the studio put on the site.",
    },
    {
      title: "Copy should not be locked in components",
      description:
        "A long marketing site usually buries words in JSX. The studio needed to change copy and image paths without rewriting layout.",
    },
  ],
  objectives: [
    "Make the studio legible — Build / Launch / Evolve without a sales call.",
    "Catalogue the offer — eight services and six product types, each with a real URL.",
    "Prove craft with one deep story — Amrut.ai as a unique case-study page.",
    "Start conversations simply — forms that validate locally and open Gmail.",
    "Respect the device — pinning and smooth scroll only where they work.",
    "Keep the site editable — copy and images owned by data files and public assets.",
    "Cover the basics of trust — contact details, privacy, terms and a cookie preference.",
  ],
  images: {
    cover: projectStills.zynovate,
    hero: shot(
      "/projects/zynovate/hero.webp",
      "Zynovate homepage — Build. Launch. Evolve. with the studio navbar, hero copy and device cluster",
      1024,
      466,
    ),
    services: shot(
      "/projects/zynovate/services.webp",
      "Zynovate What we do carousel — Web Development, Mobile App Development, Custom Software and SaaS Development cards",
      1024,
      456,
    ),
    mobile: shot(
      "/projects/zynovate/mobile.webp",
      "Zynovate mobile What we build chapter in an iPhone frame, showing a SaaS platform mockup. Charts and figures in the mockup are product illustration, not live business KPIs.",
      682,
      1024,
    ),
  },
  features: [
    {
      title: "A homepage that tells the whole studio story",
      why: "Fifteen sections run from the Build. Launch. Evolve. hero through services, work, process, questions and contact. A busy visitor does not have to guess the next click. On capable desktops, several scenes pin and scrub with GSAP; on phones they stack.",
      imageKey: "hero",
    },
    {
      title: "Service and product catalogues with real URLs",
      why: "Each offer has its own page: what it is, how it runs, who it is for, what stack it might use, and how to enquire. Eight service slugs and six product-type slugs are generated from data — not a single looping card with no destination.",
      imageKey: "services",
    },
    {
      title: "Product-style work, staged as people would use it",
      why: "The What we build chapter shows SaaS-style product UI in laptop and phone frames. Charts and figures in those mockups (including numbers such as monthly revenue or churn) are illustrations on Zynovate’s site — not live business KPIs, and not grow2gether results.",
      imageKey: "mobile",
      phone: true,
    },
  ],
  journeys: [
    {
      title: "Browse the studio",
      steps: [
        "Land on the homepage narrative or open About, Services, Products or Works",
        "Read the offer, process and selected work",
        "Open a service or product detail, or stay on the first page",
      ],
    },
    {
      title: "Start a project",
      steps: [
        "Choose Start a Project from the header, hero, work or a detail page",
        "Pick an optional call slot in IST, then name, email, phone, project type and message",
        "The browser validates the form and opens a Gmail draft to the studio — nothing is stored on a server",
      ],
    },
    {
      title: "Read the flagship story",
      steps: [
        "Open Works, the featured-work cluster, or /works/amrut-ai",
        "Read the Amrut.ai product story with device frames and screenshots",
        "Visit amrut.ai from the case study, or enquire about a new project",
      ],
    },
  ],
  architectureIntro:
    "The site is a statically generated Next.js frontend. Routes render components; components read TypeScript data modules. There is no API route and no database. Enquiries leave the browser as a Gmail compose URL. Cookie preference writes only to localStorage. Vercel is the intended host.",
  architecture: [
    { name: "Next.js", detail: "App Router pages, metadata, and generateStaticParams for service, product and work slugs." },
    { name: "TypeScript", detail: "Content modules under src/data hold copy, links and image paths. Layout stays in components." },
    { name: "Vercel", detail: "vercel.json sets the Next.js framework. Production deploy was not independently verified from the repo." },
    {
      name: "Gmail",
      detail: "Contact page and a two-step inquiry modal validate in the browser, then open a prepared draft. No form endpoint.",
    },
  ],
  stack: [
    { name: "Next.js", role: "App Router, metadata, static generation" },
    { name: "React", role: "Client UI — nav, forms, motion, filters" },
    { name: "TypeScript", role: "Strict types for content and UI" },
    { name: "Tailwind", role: "Warm-brown visual system and tokens" },
    { name: "GSAP", role: "Scroll-linked animation and pinning" },
    { name: "Lenis", role: "Smooth wheel scrolling on capable desktops" },
    { name: "Lucide", role: "Interface icons" },
    { name: "Radix", role: "FAQ accordion and form selects" },
    { name: "Vitest", role: "Homepage section-id smoke test" },
    { name: "Vercel", role: "Intended Next.js host" },
    { name: "Node.js", role: "Next.js server runtime" },
    { name: "Testing Library", role: "Component-level smoke checks" },
  ],
  challenges: [
    {
      title: "Desktop cinema, mobile clarity",
      solution:
        "Pinning and Lenis run only when the pointer is fine, the viewport is at least 1024px, and reduced motion is not requested. Featured work then uses stage buttons instead of a scrub timeline. Phones never inherit a desktop pin.",
    },
    {
      title: "Leads without a backend",
      solution:
        "Forms validate in the browser and open a Gmail draft. Optional IST slots hide past times with a live clock helper. Trade-off: the compose flow assumes Gmail in a browser. Nothing from a form is stored in this app.",
    },
    {
      title: "One real case study, not a cloned layout",
      solution:
        "Service and product details share a template. Amrut.ai uses a separate long-form page with screenshots, device frames and a marquee — so the only live product story does not look like another service landing.",
    },
    {
      title: "Motion as a first-class path, not decoration",
      solution:
        "Reduced-motion CSS and JavaScript early returns are built in. Shine, pins and letter-wave stop when the OS asks. The site stays readable when motion is off.",
    },
  ],
  deliverables: [
    "Multi-page marketing website for a Noida software studio",
    "Homepage narrative with desktop pin/scrub and stacked mobile fallback",
    "Eight service pages and six product-type pages from shared detail data",
    "Unique Amrut.ai case-study page with device mockups — not a cloned service template",
    "Works gallery, process, FAQ, team and legal pages",
    "Two enquiry surfaces (page form and two-step modal) that open a Gmail draft",
    "Cookie preference UI, privacy and terms",
    "Content layer in TypeScript data files plus static assets",
  ],
  notClaimed:
    "Business results for this website (traffic, enquiries, conversion) were not available for verification. Dashboard figures in product mockups — including values such as ₹4.8L, subscriber counts, churn and percentage lift — are illustrations on Zynovate’s site, not live Zynovate KPIs and not grow2gether results. Amrut.ai figures shown on their case-study page are Amrut product copy, not outcomes of this website. Testimonials and several photographs in the source were still marked as placeholders. grow2gether does not own the company.",
  faqs: [
    {
      question: "Is this a SaaS platform grow2gether built as the product?",
      answer:
        "No. This engagement is Zynovate’s public marketing website. The studio describes SaaS and custom software as services it offers. Charts and product UI in the screenshots are staging on that website, not an admin dashboard we shipped as a live Zynovate product.",
    },
    {
      question: "Do the dashboard numbers in the mockups belong to Zynovate’s live business?",
      answer:
        "They should not be read that way. Figures such as monthly revenue, subscriber counts, churn and percentage lift appear inside illustrated product UI on Zynovate’s site. They are not verified live KPIs, and they are not results of this website or of grow2gether.",
    },
    {
      question: "How do enquiries work without a backend?",
      answer:
        "The contact page and a two-step Start a Project window validate in the browser, then open a Gmail compose URL with the message already written. There is no API route, no database, and no stored form submission in this app.",
    },
    {
      question: "Did this project also ship Amrut.ai?",
      answer:
        "The Zynovate website includes a dedicated Amrut.ai case-study page with screenshots, device frames and a link to amrut.ai. That page is what shipped here. Amrut product claims (for example websites analysed or reports generated) are Amrut marketing copy on that page, not outcomes measured for this website.",
    },
    {
      question: "Who owns Zynovate?",
      answer:
        "The company is not owned by grow2gether. The website was independently developed as freelance work. Public contact on their site is theirs; grow2gether’s public email is grow2gether@gmail.com.",
    },
  ],
  relatedServiceSlugs: ["nextjs-development", "website-development"],
  relatedProjectIds: ["09"],
  gallery: [
    { imageKey: "hero", figureClassName: "md:col-span-6", className: "aspect-[21/9] rounded-[18px] object-[center_28%]" },
    { imageKey: "services", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "mobile", figureClassName: "md:col-span-3", phone: true },
  ],
  ctaLine: "Have a studio, product company or marketing site to put online?",
};
