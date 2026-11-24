import { projectStills } from "@/data/images";
import type { CaseStudyData } from "@/data/caseStudies/types";
import type { ImageAsset } from "@/lib/types";

const shot = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const tyagiAssociatesStudy: CaseStudyData = {
  slug: "tyagi-and-associates",
  title: "Tyagi & Associates",
  headline: "A bilingual chamber website that turns legal clarity into a WhatsApp conversation.",
  lede: "A server-rendered public site for Tyagi & Associates: practice-area landings, English and Hindi interface, Google Maps for the Ghaziabad chamber, and a consultation form that opens WhatsApp with the matter already written.",
  category: "Legal website / professional services",
  liveUrl: "https://tyagiandassociates.in/",
  liveLabel: "View the live chamber website",
  credit: "Independently developed as freelance work. grow2gether does not represent the firm.",
  locationLine: "Chamber in Raj Nagar, Ghaziabad — RDC, Sector 15. Serving Ghaziabad, Hapur, Meerut, Surajpur and Delhi NCR.",
  tags: ["Bilingual UI", "WhatsApp", "TanStack Start", "SEO", "Law firm", "Ghaziabad"],
  seo: {
    title: "Tyagi & Associates — Bilingual Law Firm Website",
    description:
      "Case study of a server-rendered website for Tyagi & Associates: Hindi and English interface, practice-area landings, WhatsApp consultation, and SEO for a Ghaziabad–Delhi NCR law chamber. Independently developed as freelance work.",
    keywords: [
      "Tyagi & Associates case study",
      "law firm website Ghaziabad",
      "bilingual legal website Hindi English",
      "WhatsApp consultation website",
      "Delhi NCR advocates website",
      "TanStack Start law firm site",
    ],
  },
  overviewTitle: "The chamber,",
  overviewItalic: "online as a front door.",
  problemTitle: "A site can list practices",
  problemItalic: "without starting the conversation.",
  objectivesTitle: "What the website",
  objectivesItalic: "had to do.",
  snapshot: [
    { label: "Type", value: "Public marketing website with SSR" },
    { label: "Industry", value: "Advocates and legal consultants" },
    { label: "Audience", value: "People seeking counsel in Hindi or English" },
    { label: "Status", value: "Live at tyagiandassociates.in" },
    { label: "Platforms", value: "React · TanStack Start" },
    { label: "Intake", value: "WhatsApp link — not a client portal" },
  ],
  overview: [
    "Tyagi & Associates needed a public website that matches a working chamber: clear practice areas, named advocates, Hindi as well as English, and a way for people in distress to reach counsel immediately. This project is a server-rendered marketing site — not a client portal — that explains the firm’s work across Ghaziabad and Delhi NCR and routes every serious enquiry to WhatsApp, phone, or email.",
    "Most law-firm sites stop at a glossy homepage and a contact form that nobody monitors. The product here is built around a different behaviour: a visitor should understand the matter type, see how the chamber works, and start a confidential chat without creating an account. Consultation is not stored in a database; the form opens WhatsApp with the visitor’s details already filled.",
    "There is no login, CMS, or payment flow. Search engines receive canonical URLs, an XML sitemap, Open Graph tags, and Schema.org markup that describes a legal service in Ghaziabad. The site is the firm’s front door — designed to be read on a phone, understood in Hindi, and acted on the same day.",
  ],
  background: {
    heading: "A working chamber, not a brochure.",
    body: [
      "Tyagi & Associates is presented in the product as a compact bench of advocates serving individuals, families and businesses across Delhi NCR, with a primary chamber in Raj Nagar, Ghaziabad. The website’s job is reputation and reach: show the work, name the people, make the office findable, and remove friction from the first conversation.",
      "The intended experience is calm and institutional — serif type, cream and gold, chamber photography — while remaining practical on mobile. Hindi is a first-class interface language, not a footnote. Urgent matters (bail, arrest) are acknowledged in FAQ and practice copy, which is why conversion paths avoid “submit and wait for email.”",
    ],
  },
  problemNote:
    "Pain points below are inferred from what the product implements. They were not written as a client brief in the source we reviewed. Hero figures such as years of practice, matters handled and cities served are on-page marketing copy — the firm’s standing, not a grow2gether result.",
  problems: [
    {
      title: "People cannot judge a chamber from a visiting card",
      description:
        "Inferred from the information architecture: a typed catalog of twenty-one public practice URLs — what the firm handles, how it works, which papers to bring — so a visitor can see whether this chamber takes their kind of case.",
    },
    {
      title: "English-only legal sites exclude a large local audience",
      description:
        "The interface ships English and Hindi dictionaries, Devanagari fonts, and a language switcher that persists. SEO titles in head() stay English — that is disclosed, not billed as full bilingual SEO.",
    },
    {
      title: "Inbox forms are a poor fit for urgent work",
      description:
        "Bail and family matters need a same-day conversation. The consultation form composes a WhatsApp message and leaves the thread on WhatsApp. Nothing is stored on this server. This is a wa.me handoff, not WhatsApp Business API.",
    },
    {
      title: "Local search needs crawlable service URLs",
      description:
        "Confirmed intent in the source: unique practice routes, canonicals, a generated sitemap, robots, and LegalService JSON-LD — not a single homepage hoping to rank for every matter.",
    },
    {
      title: "Mobile visitors should not hunt a desktop menu",
      description:
        "A bottom bar for Call, WhatsApp and email, a floating WhatsApp control, and a language chip on the opposite corner so the two never collide. Footer space is reserved on small screens.",
    },
    {
      title: "The chamber has to be findable on a map",
      description:
        "Home and contact embed Google Maps with a place pin and directions for the Raj Nagar chamber — RDC, Sector 15 — not a generic city-centre marker.",
    },
  ],
  objectives: [
    "Make the chamber look like the chamber — cream-and-gold identity, photography, named advocates.",
    "Explain the work, not just list it — each core practice gets scope, process, documents and FAQs.",
    "Let people start in their language — English and Hindi in the interface, preference saved on the next visit.",
    "Put contact where the thumb is — floating WhatsApp, mobile call bar, form that opens chat.",
    "Be findable — unique URLs, metadata, sitemap, legal-service structured data.",
    "Stay maintainable without a CMS — practice and copy live in structured TypeScript the team can edit.",
  ],
  images: {
    cover: projectStills.tyagiAssociates,
    hero: shot(
      "/projects/tyagi-and-associates/hero.webp",
      "Tyagi & Associates desktop homepage — cream-and-gold hero, advocate portrait, Schedule Consultation and Talk on WhatsApp",
      1024,
      502,
    ),
    about: shot(
      "/projects/tyagi-and-associates/about.webp",
      "Welcome to Tyagi & Associates — chamber photography of advocates at a desk beside firm copy and consultation details",
      1024,
      478,
    ),
    consult: shot(
      "/projects/tyagi-and-associates/consult.webp",
      "Schedule a legal consultation — split panel with chamber photography and a form for name, email, phone, preferred mode and case details",
      1024,
      423,
    ),
    mobile: shot(
      "/projects/tyagi-and-associates/mobile.webp",
      "Tyagi & Associates English mobile homepage in a phone frame — firm name, dual CTAs, and a bottom Call, WhatsApp and Email bar",
      682,
      1024,
    ),
    hindi: shot(
      "/projects/tyagi-and-associates/hindi.webp",
      "Hindi mobile about page — Devanagari welcome copy, language chips, and the same Call, WhatsApp and Email bar",
      682,
      1024,
    ),
  },
  features: [
    {
      title: "A homepage that reads as the chamber",
      why: "Serif brand, cream and gold, an advocate portrait, and two actions in reach — Schedule Consultation and Talk on WhatsApp. Service geography sits in plain language. The product is a professional front door, not a template landing page.",
      imageKey: "hero",
    },
    {
      title: "Who we are, in the firm’s own rooms",
      why: "The welcome block sits beside chamber photography — advocates at a desk, files in view — with a short firm story and a consultation strip. Trust is shown as people and a place, not as a dashboard.",
      imageKey: "about",
    },
    {
      title: "Consultation that opens WhatsApp",
      why: "Name, email, phone, preferred mode (in person, phone, or WhatsApp) and a short case note. Submit runs native FormData and opens wa.me with the message already written. No CRM, no email gateway, no ticket stored in this app.",
      imageKey: "consult",
    },
    {
      title: "Call, chat and language on a phone",
      why: "The firm name stays in full. Schedule Consultation and WhatsApp sit above a persistent Call / WhatsApp / Email bar. On mobile the language chip lives on the opposite corner from the floating WhatsApp control so conversion chrome does not cover itself.",
      imageKey: "mobile",
      phone: true,
    },
    {
      title: "Hindi as a first-class interface",
      why: "Switch once; the choice is stored for the next visit. Practice copy has Hindi overlays on the same URL tree — not a second website. Server first paint is English; after hydration the saved locale can switch the UI. That is a genuine architecture choice, not a translation plugin.",
      imageKey: "hindi",
      phone: true,
    },
  ],
  journeys: [
    {
      title: "Discover",
      steps: [
        "Land on the homepage",
        "See the firm, geography and dual CTAs",
        "Open the practice directory or a featured matter",
        "Optionally switch the interface to Hindi",
      ],
    },
    {
      title: "Understand",
      steps: [
        "Read a practice landing — scope, process, documents, FAQs",
        "Open related practices in the same category",
        "Check the team and the chamber on the map",
      ],
    },
    {
      title: "Talk",
      steps: [
        "Fill the consultation form, or tap Call / WhatsApp / Email",
        "Browser opens WhatsApp with name, phone, mode and a one-line matter",
        "The thread continues outside this site — nothing is saved here",
      ],
    },
  ],
  architectureTitle: "Content in Git.",
  architectureItalic: "HTML for crawlers.",
  architectureIntro:
    "Pages are TypeScript modules and photographs. TanStack Start renders HTML. The browser hydrates and applies the saved language. User actions either navigate inside the site or leave to WhatsApp, phone, email, or Maps. The only extra product endpoint is /sitemap.xml. There is no database of clients.",
  architecture: [
    { name: "TanStack Start", detail: "SSR HTML for humans and crawlers. Titles, canonicals, Open Graph and JSON-LD ship in the first response. Nitro is the SSR runtime via Start." },
    { name: "TanStack Router", detail: "File routes for home, about, team, blog listing, contact, practice directory and /practice-areas/$slug. Unknown practice slugs call notFound()." },
    { name: "WhatsApp", detail: "Native form + FormData + encodeURIComponent into wa.me?text=. Not WhatsApp Business API. No lead inbox in this codebase." },
    { name: "Google Maps", detail: "Iframe embed plus place and directions URLs for the Raj Nagar chamber." },
  ],
  stack: [
    { name: "React", role: "Pages, chrome and marketing sections" },
    { name: "TypeScript", role: "Practice catalog and i18n dictionaries" },
    { name: "Vite", role: "Dev server and production build" },
    { name: "Tailwind", role: "Cream, ink and gold visual system" },
    { name: "TanStack Start", role: "SSR framework" },
    { name: "TanStack Router", role: "File routes and practice loaders" },
    { name: "Node.js", role: "SSR runtime underneath Start" },
    { name: "WhatsApp", role: "wa.me consultation handoff" },
    { name: "Google Maps", role: "Chamber pin and directions" },
    { name: "Vercel", role: "Sitemap and robots content-type headers" },
    { name: "Lucide", role: "Interface icons" },
    { name: "Git", role: "Content and source in one tree" },
  ],
  challenges: [
    {
      title: "SEO without a CMS",
      solution:
        "TanStack Start renders HTML from the same TypeScript catalog the UI uses. Dual sitemaps (build-time XML and a /sitemap.xml handler), robots, canonicals and LegalService / FAQPage / Service schema keep practice URLs crawlable without an admin panel.",
    },
    {
      title: "Hindi without a second site",
      solution:
        "One route tree, two dictionaries, and practice overlays merged at render. Missing Hindi keys fall back to English. Locale is stored in localStorage; the first SSR paint is English. head() titles remain English — bilingual SEO of titles is not claimed.",
    },
    {
      title: "Urgent legal contact",
      solution:
        "Skip inbox forms. The consultation form opens WhatsApp with context. Direct tel:, mailto: and wa.me sit in the utility bar, hero, practice CTAs, floating button and mobile bar.",
    },
    {
      title: "Phone UI versus floating buttons",
      solution:
        "Language on the left, WhatsApp on the right, call bar along the bottom, with safe-area offsets and extra footer padding on mobile so conversion chrome does not cover the last paragraph.",
    },
    {
      title: "SSR failures that return JSON",
      solution:
        "h3 can swallow renderer throws as JSON 500s. A server wrapper detects that payload and replaces it with a human HTML error page — retry or home — instead of raw JSON.",
    },
  ],
  deliverables: [
    "Responsive public website — home, about, team, blog listing, contact",
    "Practice-area directory and twenty-one public service landings (six further slugs exist in data but stay unpublished)",
    "English / Hindi interface with a saved language choice",
    "WhatsApp-centred consultation flow and mobile call / chat / email chrome",
    "Google Maps chamber block for Raj Nagar, Ghaziabad",
    "SEO package: meta, canonical, OG image, robots, sitemap, JSON-LD",
    "Favicon set and a branded HTML fallback for catastrophic SSR errors",
  ],
  notClaimed:
    "Traffic, rankings, conversion and Lighthouse scores were not in the source we reviewed. Hero and testimonial figures (years of practice, matters handled, cities served, star ratings, satisfaction) are on-page marketing copy — not grow2gether results. Testimonials are hardcoded in dictionaries, not a Google Reviews API. Blog slugs exist in copy but article routes were not shipped. The shadcn/Radix kit is installed and unused by product screens. Social footer icons were href=\"#\" placeholders.",
  faqs: [
    {
      question: "Is this a client portal or a legal-tech product?",
      answer:
        "No. It is a public marketing and intake website. There is no login, no case tracking, no payments, and no admin CMS. Consultations are not stored in this codebase.",
    },
    {
      question: "How does booking a consultation work?",
      answer:
        "The visitor fills name, email, phone, preferred mode and a short case note. Submit opens WhatsApp with that summary already written. It is a wa.me link, not WhatsApp Business API, and not an email form that waits in an inbox.",
    },
    {
      question: "Is the Hindi version a translation plugin?",
      answer:
        "No. Interface copy lives in English and Hindi dictionaries; practice pages merge Hindi overlays on the same URLs. The language choice is stored in the browser. SEO titles in the document head remain English.",
    },
    {
      question: "Does grow2gether represent Tyagi & Associates?",
      answer:
        "No. The website was independently developed as freelance work. grow2gether does not represent the firm, and this page is not a solicitor–client advertisement.",
    },
    {
      question: "What was deliberately not built?",
      answer:
        "No client login, payments, CRM, or live blog articles. Six practices exist in data but stay hidden from the listing and sitemap. Unused scaffold UI (Radix/shadcn) is not the live interface and is not listed as the product stack.",
    },
  ],
  relatedServiceSlugs: ["website-development", "ui-ux-design"],
  relatedProjectIds: ["04"],
  gallery: [
    { imageKey: "hero", figureClassName: "md:col-span-6", className: "aspect-[21/9] rounded-[18px] object-[center_28%]" },
    { imageKey: "about", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "consult", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "mobile", figureClassName: "md:col-span-3", phone: true },
    { imageKey: "hindi", figureClassName: "md:col-span-3", phone: true },
  ],
  ctaLine: "Have a bilingual practice or chamber website in mind?",
};
