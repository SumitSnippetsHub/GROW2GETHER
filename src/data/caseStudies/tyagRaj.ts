import { projectStills } from "@/data/images";
import type { CaseStudyData } from "@/data/caseStudies/types";
import type { ImageAsset } from "@/lib/types";

const shot = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const tyagRajStudy: CaseStudyData = {
  slug: "tyag-raj-law-firm",
  title: "Tyag Raj Law Firm",
  headline: "A chamber website that speaks Hindi and English — and starts the case on WhatsApp.",
  lede: "A bilingual public site for a Ghaziabad litigation chamber: fourteen practice pages, two offices, named advocates, and a consultation form that opens WhatsApp with the matter already written.",
  category: "Legal website / professional services",
  liveUrl: "https://tyagrajlawfirm.com/",
  liveLabel: "View the live chamber website",
  credit: "Independently developed as freelance work. grow2gether does not represent the firm.",
  locationLine: "Chamber in Ghaziabad — serving Ghaziabad, Noida, Delhi NCR, Hapur, Meerut, Prayagraj High Court and Dehradun.",
  tags: ["Bilingual UI", "WhatsApp", "TanStack Start", "SEO", "Law firm", "Ghaziabad"],
  seo: {
    title: "Tyag Raj Law Firm — Bilingual Litigation Website",
    description:
      "Case study: Tyag Raj Law Firm bilingual chamber website — English and Hindi pages, fourteen practice areas, two Ghaziabad offices, and WhatsApp consultation with no login. Independently developed as freelance work.",
    keywords: [
      "Tyag Raj Law Firm case study",
      "law firm website Ghaziabad",
      "bilingual legal website Hindi English",
      "WhatsApp consultation website",
      "litigation chamber website India",
      "TanStack Start law firm site",
    ],
  },
  overviewTitle: "The chamber,",
  overviewItalic: "online as a site.",
  problemTitle: "A site can explain",
  problemItalic: "without matching the practice.",
  objectivesTitle: "What the chamber",
  objectivesItalic: "had to do.",
  snapshot: [
    { label: "Type", value: "Bilingual SSR marketing website" },
    { label: "Industry", value: "Litigation and legal consultancy" },
    { label: "Audience", value: "People seeking counsel in Hindi or English" },
    { label: "Status", value: "Live at tyagrajlawfirm.com" },
    { label: "Platforms", value: "React · TanStack Start" },
    { label: "Intake", value: "WhatsApp link — not a client portal" },
  ],
  overview: [
    "Tyag Raj Law Firm is a working advocacy chamber in Ghaziabad, led by Advocate Sumit Tyagi and Advocate Vishaw Pratap. This project is its public front door: who the lawyers are, which courts they appear in, which matters they handle, and how to start a conversation the same day.",
    "It is a professional services website, not a case-management product. There is no login, no CMS, no database of clients. Pages are rendered on the server so titles, language alternatives and LegalService schema ship in the first HTML. Intake is a validated form that opens WhatsApp with the visitor’s name, number and matter already composed.",
    "Visitors can read the chamber in English or Hindi, open a practice page for the kind of case they actually have, and reach the advocates by WhatsApp, phone or a map pin — without pretending the site is a legal-tech platform.",
  ],
  background: {
    heading: "A working chamber, not a template.",
    body: [
      "The firm operates from a main chamber on Aditya Height Street, Lal Kuan, and a second room in the District & Session Court complex. The site copy is built around honest first advice, personal court appearance, and WhatsApp for matters that cannot wait for email.",
      "Most people who need a trial lawyer are not browsing for a brand story. They have an FIR, a cheque notice, a builder delay, or a family dispute, and they need to know whether this chamber actually appears in their court — in the language they use.",
    ],
  },
  problemNote:
    "Pain points below are taken from implemented copy, or inferred from the product. They were not written as a client brief in the source we reviewed. The firm’s own “13+ years” claim is their standing, not a result of this website.",
  problems: [
    {
      title: "Hindi and English both have to be first-class",
      description:
        "A large share of local clients will not read an English-only chamber site. Every public route exists as /en and /hi, with html lang and hreflang, not a plugin overlay.",
    },
    {
      title: "Urgent matters will not wait for a contact form",
      description:
        "Bail and cheque-bounce deadlines need a same-day conversation. The site composes a WhatsApp message and leaves the thread on WhatsApp. Nothing is stored on this server.",
    },
    {
      title: "A visiting card cannot rank for a specific matter",
      description:
        "Inferred from the information architecture: fourteen practice URLs, a generated sitemap, and per-service schema exist so a person with a RERA or custody question can land on that page.",
    },
    {
      title: "Two rooms, several courts, easy to confuse",
      description:
        "Visitors need the main chamber, the court office, hours, and a Google Maps pin that matches the public listing — not a generic city centre pin.",
    },
    {
      title: "People want to see who will appear",
      description:
        "Named founders, photographs, and a team page have to sit in public. Sample testimonials in the product are placeholders and are not used as proof here.",
    },
    {
      title: "Fees should not come before the facts",
      description:
        "Site copy walks a four-step process — share facts, assessment, written fee, court — and offers a free first discussion. The website’s job is to set that expectation, not to take payment.",
    },
  ],
  objectives: [
    "Be findable for specific matters — bail, RERA, cheque bounce, custody — with unique titles, sitemap and schema.",
    "Be understandable in Hindi and English on every public page.",
    "Be reachable in one tap — call, WhatsApp, or email — including a sticky mobile bar.",
    "Be locatable: two chambers, maps, hours, and a service geography the firm actually lists.",
    "Be personal: named advocates, chamber photography, credentials.",
    "Be honest in process: four steps, written fees, no fake dashboard.",
  ],
  images: {
    cover: projectStills.tyagRaj,
    hero: shot(
      "/projects/tyag-raj/hero.webp",
      "Tyag Raj Law Firm desktop homepage hero — Sumit Tyagi and Vishaw Pratap in the chamber, with Book Free Consultation and Call Now",
      1024,
      468,
    ),
    about: shot(
      "/projects/tyag-raj/about.webp",
      "About the advocates — portraits of Sumit Tyagi and Vishaw Pratap beside chamber copy",
      1024,
      474,
    ),
    practices: shot(
      "/projects/tyag-raj/practices.webp",
      "Practice-area cards for criminal, civil, family, child custody, court marriage and property law",
      1024,
      650,
    ),
    hindi: shot(
      "/projects/tyag-raj/hindi.webp",
      "Hindi homepage — why-work-with-us cards after switching the public language to हिं",
      1024,
      483,
    ),
    mobile: shot(
      "/projects/tyag-raj/mobile.webp",
      "Tyag Raj Law Firm mobile homepage in a phone frame — chamber portrait, bilingual toggle, Call WhatsApp and Email",
      682,
      1024,
    ),
    consult: shot(
      "/projects/tyag-raj/consult.webp",
      "Mobile consultation form — name, Indian mobile, practice area, date and case brief, opening WhatsApp on submit",
      682,
      1024,
    ),
    mission: shot(
      "/projects/tyag-raj/mission.webp",
      "Mobile mission page — accessible ethical representation copy and a chamber photograph of the advocates with clients",
      682,
      1024,
    ),
  },
  features: [
    {
      title: "A homepage that names who will appear",
      why: "The hero is the chamber itself: founders in the room, court geography in plain language, and Book Free Consultation plus Call Now in reach. On a phone the portrait stacks above the copy so faces are not covered by type.",
      imageKey: "hero",
    },
    {
      title: "Fourteen practice pages, not one services dump",
      why: "Criminal, civil, family, custody, court marriage, property, RERA and the rest each have a landing — intro, situations, related matters, and a booking form that can arrive with that area already selected. The on-page stats widget has drifted in copy; the source lists fourteen slugs.",
      imageKey: "practices",
    },
    {
      title: "English and Hindi as equal public sites",
      why: "The language toggle keeps the current page and swaps /en for /hi. Copy lives in compile-time dictionaries and bilingual records — not a translation API or a CMS. html lang follows the locale.",
      imageKey: "hindi",
    },
    {
      title: "Consultation that lands in WhatsApp",
      why: "Name, Indian 10-digit mobile, practice area, optional date and a short brief. Zod checks the fields in the browser, then wa.me opens with the message composed. No account, no payment, no ticket stored in this app. This is a link handoff, not WhatsApp Business API.",
      imageKey: "consult",
      phone: true,
    },
  ],
  journeys: [
    {
      title: "First conversation",
      steps: [
        "Land on /en or /hi",
        "Read the founders and geography",
        "Open Book Free Consultation",
        "Fill name, mobile and matter",
        "Browser opens WhatsApp with the summary written",
        "The thread continues outside this site",
      ],
    },
    {
      title: "A specific matter",
      steps: [
        "Arrive on a practice URL — cheque bounce, RERA, custody",
        "Read the explanation, not a slogan",
        "Booking form can default to that area",
        "Submit; WhatsApp includes the practice title",
      ],
    },
    {
      title: "Visit the chamber",
      steps: [
        "Home chambers or the contact page",
        "Choose Main Chamber or the court office",
        "Open Google Maps — the main pin is the public Tyag Raj Law Firm listing",
      ],
    },
  ],
  architectureTitle: "No client database.",
  architectureItalic: "A WhatsApp handoff.",
  architectureIntro:
    "Content is TypeScript modules and photographs. TanStack Start renders HTML for humans and crawlers. The only “application logic” is routing, localization, SEO, and a client-side bridge to WhatsApp and Google Maps. That matches a chamber that already answers on the phone.",
  architecture: [
    { name: "TanStack Start", detail: "SSR pages. Titles, canonicals, hreflang and JSON-LD ship in the first HTML. There are no product server functions storing consultations." },
    { name: "TanStack Router", detail: "File routes under /en and /hi. Unknown locales and unknown practice slugs are notFound. Unprefixed URLs 301 to /en." },
    { name: "WhatsApp", detail: "Zod-validated form opens wa.me with name, number and matter encoded. Not WhatsApp Business API. No lead dashboard." },
    { name: "Google Maps", detail: "Place embed and directions for the main chamber listing; a directions query for the court office." },
  ],
  stack: [
    { name: "React", role: "Component-driven bilingual pages" },
    { name: "TypeScript", role: "Content models and locales" },
    { name: "Vite", role: "Bundler and asset hashing" },
    { name: "Tailwind", role: "Black-and-gold visual system" },
    { name: "TanStack Start", role: "SSR framework" },
    { name: "TanStack Router", role: "Locale-prefixed file routes" },
    { name: "Zod", role: "Consultation form checks" },
    { name: "Motion", role: "Scroll-aware motion, reduced-motion safe" },
    { name: "WhatsApp", role: "wa.me consultation handoff" },
    { name: "Vercel", role: "Hosting, redirects, cache headers" },
    { name: "Google Maps", role: "Chamber pin and directions" },
    { name: "Lucide", role: "Interface icons" },
  ],
  challenges: [
    {
      title: "Two languages without two apps",
      solution:
        "Inferred from the implementation: a /$locale layout, shared components, and bilingual data objects. Sitemap alternates and hreflang keep both surfaces indexable. Changing a Hindi string is a code change, not an admin-panel edit.",
    },
    {
      title: "Faces covered by the headline on a phone",
      solution:
        "The home hero stacks a dedicated mobile chamber photograph above a dark copy panel under 640px, and keeps the overlay treatment on desktop. Founders stay visible; the CTAs stay readable.",
    },
    {
      title: "Qualified intake without a CRM",
      solution:
        "Client-side Zod rules, then window.open to WhatsApp. Case facts never sit on this server. The limitation is honest: there is no lead inbox inside the website.",
    },
    {
      title: "Fourteen services times two locales",
      solution:
        "Unique titles and canonicals per page. The sitemap generator parses practice slugs from source at build time and throws if it finds none, so a new matter in TypeScript cannot silently vanish from the map.",
    },
  ],
  deliverables: [
    "Responsive bilingual marketing website — English and Hindi",
    "Eight page types plus fourteen practice-area landings, each in both locales",
    "WhatsApp consultation flow with client-side validation",
    "Two chamber addresses, hours, maps and a sticky call / WhatsApp / email bar",
    "Founder and team presentation, process steps, FAQ, mission and vision",
    "SEO pipeline: canonicals, Open Graph, hreflang, robots, sitemap, LegalService JSON-LD",
    "Vercel redirects from unprefixed URLs into /en",
  ],
  notClaimed:
    "Traffic, rankings, conversion and Lighthouse scores were not in the source we reviewed. Sample testimonials in the product are placeholders — not client results. Experience figures on the live site (13+) are the firm’s own standing, not a grow2gether KPI. Associate role titles were still TODO in the source we read.",
  faqs: [
    {
      question: "Is this a client portal or a legal-tech product?",
      answer:
        "No. It is a public marketing and intake website. There is no login, no case tracking, no payments, and no admin CMS. Consultations are not stored in this codebase.",
    },
    {
      question: "How does booking a consultation work?",
      answer:
        "The visitor fills name, an Indian mobile number, a practice area, and optional date and details. On a valid submit the browser opens WhatsApp with that summary already written. It is a wa.me link, not WhatsApp Business API.",
    },
    {
      question: "Is the Hindi version a translation plugin?",
      answer:
        "No. Every public page has an /en and a /hi URL. Copy lives in TypeScript dictionaries and bilingual records compiled into the site. There is no i18n CMS and no translation API.",
    },
    {
      question: "Does grow2gether represent Tyag Raj Law Firm?",
      answer:
        "No. The website was independently developed as freelance work. grow2gether does not represent the firm, and this page is not a solicitor–client advertisement.",
    },
    {
      question: "What was deliberately not built?",
      answer:
        "No client login, payments, analytics pixels in the repo, or verified-review collection. Testimonials in the product file are marked as sample data and are not shown here as social proof.",
    },
  ],
  relatedServiceSlugs: ["website-development", "website-development-delhi"],
  relatedProjectIds: ["05", "10"],
  gallery: [
    { imageKey: "hero", figureClassName: "md:col-span-6", className: "aspect-[21/9] rounded-[18px] object-[center_28%]" },
    { imageKey: "about", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "practices", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "hindi", figureClassName: "md:col-span-4", className: "aspect-[16/9] rounded-[18px] object-top" },
    { imageKey: "mobile", figureClassName: "md:col-span-2", phone: true },
    { imageKey: "consult", figureClassName: "md:col-span-3", phone: true },
    { imageKey: "mission", figureClassName: "md:col-span-3", phone: true },
  ],
  ctaLine: "Have a bilingual practice or chamber website in mind?",
};
