import type { Project } from "@/lib/types";

import { projectStills } from "@/data/images";

export const workIntro = {
  eyebrow: "Work",
  title: "Selected work.",
  description:
    "Websites we have built independently, and products contributed to as professional work.",
  pageLeadBefore: "Independent websites and professional product work, built with",
  pageLeadAfter: "close to every brief.",
  stages: ["The product", "What it does", "The role", "Capabilities"],
  featureHeading: "Inside the project",
  roleHeading: "How it was built",
  capabilitiesHeading: "What went into it",
  productNote: "Selected project",
  projectButton: "Discuss a project like this",
  contactTitle: "Have a project like this in mind?",
  contactButton: "Let's Build 2gether",
  upcomingTitle: "More recent work.",
  lead: "Independent websites and professional product work.",
  headingTop: "Selected",
  headingBottom: "work",
};

/**
 * Engagement (visitor label comes from src/lib/attribution.ts):
 * - independent: freelance / Grow2Gether delivery
 * - professional: developed or contributed during employment
 * Classified by the project owner: professional = employment work;
 * independent = freelance / Grow2Gether. No personal projects listed.
 */
export const projects: Project[] = [
  {
    id: "01",
    title: "SeatsBrokers",
    hidden: true,
    engagement: "professional",
    category: "B2B ticketing platform",
    tagline: "Public website for a B2B ticketing operations platform.",
    summary:
      "Marketing site for SeatsBrokers, a B2B platform that connects ticket inventory, distribution, pricing, orders, delivery and payments. Developed as professional work — not as sole owner of the product.",
    description:
      "Public website for a B2B ticketing platform: one inventory layer across channels, with distribution, pricing, orders, fulfilment and payments described as a connected workflow. Built as part of a professional team.",
    preview: projectStills.seatsBrokers,
    does: [
      "Explains the broker desk workflow from connect through settle",
      "Presents product modules without exposing internal systems",
      "Separates broker and B2B partner paths on the public site",
      "Points professional enquiries to the correct sales contacts",
    ],
    role: [
      "Contributed to development during employment at SeatsGroup",
      "Did not independently create the entire platform",
    ],
    capabilities: ["Marketing site", "Product storytelling", "B2B positioning"],
    url: "https://seatsbrokers.com/",
  },
  {
    id: "02",
    title: "SeatsConnect",
    hidden: true,
    engagement: "professional",
    category: "B2B distribution platform",
    tagline: "Public website for B2B ticket and hospitality distribution.",
    summary:
      "Marketing site for SeatsConnect, which connects event supply with approved B2B demand for tickets, hospitality and lifestyle. Developed as professional work — not as sole owner of the product.",
    description:
      "Public website for a B2B distribution platform: supply connects once, partners search, quote, book and fulfil through approved channels. Built as part of a professional team.",
    preview: projectStills.seatsConnect,
    does: [
      "Describes search, quote, book and fulfil for approved partners",
      "Positions supply (venues, promoters, hospitality) separately from demand",
      "Outlines platform, API and managed connection options at a public level",
      "Keeps sourcing requests inside the described partner workflow",
    ],
    role: [
      "Contributed to development during employment at SeatsGroup",
      "Did not independently create the entire platform",
    ],
    capabilities: ["Marketing site", "B2B distribution story", "Partner journeys"],
    url: "https://seatsconnect.com/",
  },
  {
    id: "03",
    title: "The Silver Stitch",
    engagement: "professional",
    category: "Fashion e-commerce",
    tagline: "A luxury blouse atelier, built as a full commerce platform.",
    summary:
      "Live store for The Silver Stitch: collections with front and back photography, a custom-design and measurement flow, Razorpay and COD checkout, GST invoices, and an admin dashboard. Independently developed during employment. Grow2Gether does not own the brand.",
    description:
      "Production fashion commerce for handcrafted designer blouses — catalogue, custom tailoring, Indian checkout and operations. Independently developed during employment.",
    preview: projectStills.silverStitch,
    does: [
      "Catalogue with search, occasion filters and front/back product photography",
      "Custom blouse design with measurements, plus line-item customization on the cart",
      "Razorpay and cash-on-delivery checkout with server-side INR pricing and GST invoices",
      "Admin dashboard for products, orders, homepage content, social and enquiries",
    ],
    role: [
      "Independently developed the website during employment",
      "Do not own the brand or the product",
    ],
    capabilities: ["E-commerce", "Custom design workflow", "Admin CMS", "Razorpay", "GST invoicing"],
    url: "https://www.thesilverstich.com/",
  },
  {
    id: "04",
    title: "Tyag Raj Law Firm",
    engagement: "independent",
    category: "Law firm website",
    tagline: "A bilingual chamber website for a Ghaziabad litigation practice.",
    summary:
      "Independent freelance website for Tyag Raj Law Firm: English and Hindi pages, fourteen practice areas, two Ghaziabad chambers, named advocates, and a consultation form that opens WhatsApp with the matter already written. Built by us; we do not represent the firm.",
    description:
      "Bilingual law firm website covering advocates, fourteen practice-area landings, court geography, two Ghaziabad offices and a consultation request that opens WhatsApp. Independently developed as freelance work.",
    preview: projectStills.tyagRaj,
    does: [
      "English and Hindi as first-class public pages",
      "Fourteen practice-area landings with a WhatsApp booking path",
      "Founder and team profiles, two chamber addresses and maps",
      "Consultation request that composes a WhatsApp message — no login, no payment",
    ],
    role: ["Independently developed as freelance work"],
    capabilities: ["Practice website", "Bilingual UI", "WhatsApp intake", "SEO"],
    url: "https://tyagrajlawfirm.com/",
  },
  {
    id: "05",
    title: "Tyagi & Associates",
    engagement: "independent",
    category: "Law firm website",
    tagline: "A bilingual chamber website for Delhi NCR — English, Hindi, and a path to WhatsApp.",
    summary:
      "Independent freelance website for Tyagi & Associates: English and Hindi interface, practice-area landings, WhatsApp consultation, chamber map and a mobile call bar. Built by us; we do not represent the firm.",
    description:
      "Law firm website with bilingual UI, crawlable practice pages, WhatsApp-first consultation and a Ghaziabad chamber map. Independently developed as freelance work.",
    preview: projectStills.tyagiAssociates,
    does: [
      "Practice-area directory and service pages for civil, criminal, family and related work",
      "English and Hindi interface with a saved language choice",
      "Consultation form that opens a prefilled WhatsApp chat — not a database inbox",
      "Mobile call, WhatsApp and email bar, plus Google Maps for the Raj Nagar chamber",
    ],
    role: ["Independently developed as freelance work"],
    capabilities: ["Practice website", "English / Hindi UI", "WhatsApp consultation", "SEO / structured data"],
    url: "https://tyagiandassociates.in/",
  },
  {
    id: "06",
    title: "Zenmen",
    engagement: "professional",
    category: "Bespoke menswear commerce",
    tagline: "A digital atelier for the modern gentleman.",
    summary:
      "Live store for ZENmen: editorial home, collection filters, colour-family product pages, Razorpay and COD checkout, GST invoices, and an admin dashboard. Independently developed during employment. Grow2Gether does not own the brand.",
    description:
      "Production menswear commerce for a Lajpat Nagar tailoring house — catalog, colourways, Indian checkout and operations. Independently developed during employment.",
    preview: projectStills.zenmen,
    does: [
      "Editorial home and collection grid with live catalog filters",
      "Product pages with real colourways, size, cart and WhatsApp customization",
      "Razorpay and cash-on-delivery checkout with server-side INR pricing and GST invoices",
      "Admin dashboard for products, inventory, orders and analytics",
    ],
    role: [
      "Independently developed the website during employment",
      "Do not own the brand or the product",
    ],
    capabilities: ["E-commerce", "Colour-family catalog", "Admin dashboard", "Razorpay", "GST invoicing"],
    url: "https://zenmen.in/",
  },
  {
    id: "07",
    title: "Blessing Mens",
    engagement: "professional",
    category: "Groomswear e-commerce",
    tagline: "Boutique site for bespoke sherwanis, bandhgalas and wedding suits.",
    summary:
      "Website for Blessing Mens, a Delhi groomswear boutique with category and occasion shopping, priced garments and consultation or delivery messaging. Independently developed during employment. Grow2Gether does not own the brand.",
    description:
      "Groomswear boutique site with sherwani, bandhgala and Indo-Western categories, priced pieces and consultation or worldwide-delivery messaging. Independently developed during employment.",
    preview: projectStills.blessingMens,
    does: [
      "Category and occasion browsing for groomswear",
      "Priced product listings on the public catalogue",
      "Consultation and delivery messaging for distant clients",
      "Brand story around atelier craft",
    ],
    role: [
      "Independently developed the website during employment",
      "Do not own the brand or the product",
    ],
    capabilities: ["Boutique website", "Product catalogue", "Enquiry journeys"],
    url: "https://www.blessingmens.com/",
  },
  {
    id: "08",
    title: "Anuraag Kaushik",
    engagement: "independent",
    category: "Personal brand website",
    tagline: "Site for a bridal and occasion makeup artist.",
    summary:
      "Personal website for makeup artist Anuraag Kaushik: signature style, service packages, lookbook and booking contact. Independently developed as freelance work. We do not represent the artist.",
    description:
      "Personal brand site for a bridal makeup artist — services and packages, lookbook, process and booking contact. Independently developed as freelance work.",
    preview: projectStills.anuraagKaushik,
    does: [
      "Service packages for bridal, engagement and reception work",
      "Lookbook and reel presentation",
      "Client-journey copy for studio and destination bookings",
      "Contact details for enquiries",
    ],
    role: [
      "Independently developed as freelance work",
      "Do not represent the artist or the studio",
    ],
    capabilities: ["Personal brand site", "Service presentation", "Booking contact"],
    url: "https://anuraagkaushik.in/",
  },
  {
    id: "09",
    title: "SeatsGroup",
    hidden: true,
    engagement: "professional",
    category: "Corporate group website",
    tagline: "Group site for a ticketing and live-experiences technology company.",
    summary:
      "Corporate website for SeatsGroup, the parent technology and distribution group behind connected ticketing, hospitality and live-events products. Developed as professional work — not as sole owner of the group site or the products it lists.",
    description:
      "Group website positioning SeatsGroup as connected infrastructure for ticketing and live experiences, with public overviews of sister products. Built as part of a professional team.",
    preview: projectStills.seatsGroup,
    does: [
      "Introduces the group and its public product family",
      "Distinguishes group branding from individual platform sites",
      "Provides partnership and supplier enquiry contacts",
      "States that a fuller digital experience is still in development",
    ],
    role: [
      "Contributed to development during employment at SeatsGroup",
      "Did not independently create the entire group website or product suite",
    ],
    capabilities: ["Corporate website", "Group positioning", "Enquiry contacts"],
    url: "https://seatsgroup.com/",
  },
  {
    id: "10",
    title: "Zynovate",
    engagement: "independent",
    category: "Software studio website",
    tagline: "A Next.js company site for a Noida technology studio.",
    summary:
      "Website for Zynovate, a technology and software company: services, product types, process, contact and a featured Amrut.ai case. Independently developed as freelance work. Grow2Gether does not own the company.",
    description:
      "Studio website for a software company — cinematic on desktop, stacked on phones, eight service pages, six product types, Gmail enquiry without a backend, and a featured Amrut.ai product story. Independently developed as freelance work.",
    preview: projectStills.zynovate,
    does: [
      "Presents web, mobile, SaaS, custom software and automation services",
      "Walks through a public idea-to-launch process",
      "Features Amrut.ai as a product story on the works pages",
      "Opens a Gmail draft from enquiry forms instead of storing messages",
    ],
    role: ["Independently developed as freelance work", "Do not own the company"],
    capabilities: ["Studio website", "Next.js", "Motion with mobile fallback", "Enquiry journeys"],
    url: "https://www.zynovate.in/",
  },
];
