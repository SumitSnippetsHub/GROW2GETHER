import { projectStills } from "@/data/images";
import type { CaseStudyData } from "@/data/caseStudies/types";
import type { ImageAsset } from "@/lib/types";

const shot = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const zenmenStudy: CaseStudyData = {
  slug: "zenmen",
  title: "ZENmen",
  headline: "A digital atelier for the modern gentleman.",
  lede: "Bespoke menswear from a Lajpat Nagar house — live catalog, colourways, Razorpay and cash on delivery, GST invoices, and an operations desk for stock and orders.",
  category: "E-commerce / Fashion / Bespoke tailoring",
  liveUrl: "https://zenmen.in/",
  liveLabel: "View the live atelier",
  credit: "Independently developed during employment. grow2gether does not own the brand.",
  locationLine: "Atelier in Lajpat Nagar II, New Delhi.",
  tags: ["Bespoke menswear", "Next.js", "Razorpay", "Admin dashboard", "WhatsApp", "New Delhi"],
  seo: {
    title: "ZENmen — Bespoke Menswear Commerce Platform",
    description:
      "Case study: ZENmen live menswear store — editorial home, collection filters, colour-family product pages, Razorpay and COD checkout, GST invoices, and an admin dashboard. Independently developed during employment.",
    keywords: [
      "ZENmen case study",
      "bespoke menswear website",
      "fashion ecommerce India",
      "Razorpay menswear store",
      "tailoring atelier website",
      "Next.js ecommerce",
    ],
  },
  overviewTitle: "The atelier,",
  overviewItalic: "online as a store.",
  problemTitle: "A site can sell",
  problemItalic: "without fitting the craft.",
  objectivesTitle: "What the store",
  objectivesItalic: "had to do.",
  snapshot: [
    { label: "Type", value: "Production e-commerce web application" },
    { label: "Industry", value: "Bespoke menswear and tailoring" },
    { label: "Audience", value: "Shoppers, fitting clients, atelier staff" },
    { label: "Status", value: "Live at zenmen.in" },
    { label: "Platforms", value: "Next.js storefront · Next.js API" },
    { label: "Payments", value: "Razorpay + cash on delivery" },
  ],
  overview: [
    "ZENmen is a New Delhi bespoke tailoring house. This project is its digital atelier: a luxury storefront for suits, sherwanis, kurtas and shirts; checkout with Razorpay and cash on delivery; and an operations dashboard for catalog, inventory and orders.",
    "Shoppers buy in-stock colourways or continue the conversation on WhatsApp. Cart lives in the browser until checkout, where the server re-reads prices and stock from MongoDB. Online pay goes through Razorpay, including webhooks. Cash on delivery is a first-class path with a handling fee.",
    "Staff manage the same catalog the public sees — photos in GridFS, colour families, stock movement, order fulfilment and analytics drawn from real orders, not a demo spreadsheet.",
  ],
  background: {
    heading: "A house, not a generic cart.",
    body: [
      "ZENmen presents itself as a Lajpat Nagar atelier: suits, Indo-Western, kurtas, shirts, tuxedos and finishing accessories. The public site copy walks a four-step experience — consultation, measurement, craft and delivery.",
      "The software had to look like a fashion house, price and stock from a database, accept how Indian customers pay, and keep a door open to WhatsApp, because much of the work is still a conversation.",
    ],
  },
  problemNote:
    "The following gaps are inferred from what the product implements. They were not written as a client brief in the source we reviewed.",
  problems: [
    {
      title: "Lookbook sites cannot sell twice-safe stock",
      description: "A brochure cannot decrement inventory, issue a GST invoice, or refuse a colour that is already gone.",
    },
    {
      title: "The same design exists in several colours",
      description: "Ivory, Black and Blush are separate garments with their own photos and prices — not a filter overlay on one SKU.",
    },
    {
      title: "The browser cannot set the price",
      description: "Displayed currency is for the visitor. Payable totals are rebuilt in INR from MongoDB before Razorpay or COD is created.",
    },
    {
      title: "Bespoke work is not only add-to-cart",
      description: "Customization notes, fittings and “best price” enquiries have to land on WhatsApp with the garment already named.",
    },
    {
      title: "Staff are not engineers",
      description: "Products, photos, nested categories, stock logs and order status cannot live in a database console.",
    },
    {
      title: "Pay online and pay later both exist",
      description: "Razorpay verify and webhook can both arrive. COD stays pending after confirm. Stock has to move once.",
    },
  ],
  objectives: [
    "Present the house — editorial home, collections, stories, process.",
    "Sell what is in stock — server-side prices, availability, a single stock decrement.",
    "Offer Indian payment reality — Razorpay online and cash on delivery with a clear fee.",
    "Keep bespoke human — appointment form and product messages open WhatsApp with the details written.",
    "Give the house an operations desk — products, categories, inventory log, orders and analytics.",
    "Protect the brand in search — titles, sitemap, product structured data, noindex on checkout.",
  ],
  images: {
    cover: projectStills.zenmen,
    hero: shot(
      "/projects/zenmen/hero.webp",
      "ZENmen homepage — Royal Heritage, Modern Soul, with kurta, sherwani, shirt and jacket category portraits",
      1024,
      474,
    ),
    collections: shot(
      "/projects/zenmen/collections.webp",
      "ZENmen collection grid with availability, price, brand, colour and size filters, sale badges and ready-in timing",
      1024,
      457,
    ),
    product: shot(
      "/projects/zenmen/product.webp",
      "Navy Velvet Crystal Shawl Tuxedo product page — gallery, colour, size, customization note and add to bag",
      1024,
      470,
    ),
    mobile: shot(
      "/projects/zenmen/mobile.webp",
      "ZENmen mobile homepage — Command Every Room hero, circular collection shortcuts and bottom navigation",
      682,
      1024,
    ),
    mobileShop: shot(
      "/projects/zenmen/mobile-shop.webp",
      "ZENmen mobile collection — product cards with sale badges, stock left, prices and bottom tab bar",
      682,
      1024,
    ),
  },
  features: [
    {
      title: "A home that still feels like the atelier",
      why: "Category portraits, a cinematic hero and collection rails sit on a live catalog — not a slideshow of stock photos. Shoppers move from Kurta Sets and Sherwanis into garments the house actually uploaded.",
      imageKey: "hero",
    },
    {
      title: "Collections that filter like a boutique rail",
      why: "Availability, price, colour, size and collection sit beside a lookbook grid. Cards carry sale state, ready-in timing and the real price. Staff can pin a piece to the top of a collection.",
      imageKey: "collections",
    },
    {
      title: "Colourways that are real garments",
      why: "On a product, colour dots are other listings of the same design — tap Midnight Navy, see that colour’s photos and price. Size, a customization checkbox and add-to-bag sit beside WhatsApp for notes the cart cannot hold.",
      imageKey: "product",
    },
    {
      title: "The same shop on a phone",
      why: "Home, explore, WhatsApp, book and chat sit in reach. Collection cards, sale badges and prices are laid out for a thumb — not a squeezed desktop page.",
      imageKey: "mobile",
      phone: true,
    },
  ],
  journeys: [
    {
      title: "Ready piece",
      steps: ["Browse home or collection", "Open a product", "Pick size and colourway", "Add to bag or buy now", "Sign in", "Pay online or COD"],
    },
    {
      title: "Customization",
      steps: ["Open a product", "Tick I need customization", "Add lining, fit or fabric notes", "Continue on WhatsApp with the stylists", "Atelier confirms the piece"],
    },
    {
      title: "Fitting",
      steps: ["Open appointment or the WhatsApp button", "Choose in-store or virtual", "Send occasion, slot and budget", "No booking record in the database — the thread is WhatsApp"],
    },
  ],
  architectureTitle: "One Next.js app.",
  architectureItalic: "Shop and back office.",
  architectureIntro:
    "Shoppers and admins use the same Next.js application. Pages and /api routes live in one process. MongoDB holds the catalog, orders, users and product photos in GridFS. Razorpay handles online money. Resend sends order mail. WhatsApp is a link, not a server integration.",
  architecture: [
    { name: "Storefront + admin", detail: "Next.js App Router. Public boutique and /admin share the same app, with an admin role gate." },
    { name: "MongoDB", detail: "Users, products, categories, orders, inventory logs, notifications, and GridFS product photos." },
    { name: "Razorpay", detail: "Create, Checkout.js, signature verify, webhook, and refunds on cancel when applicable." },
    { name: "WhatsApp", detail: "Appointment form and product intents open wa.me with the details encoded. No WhatsApp Business API." },
  ],
  stack: [
    { name: "Next.js", role: "Storefront, admin and API" },
    { name: "React", role: "Client islands — cart, PDP, admin" },
    { name: "TypeScript", role: "Shared product, category and session types" },
    { name: "Tailwind", role: "Storefront and admin visual system" },
    { name: "Redux Toolkit", role: "Catalog, cart, display currency" },
    { name: "MongoDB", role: "Documents and GridFS photos" },
    { name: "NextAuth", role: "Google, email or Indian mobile" },
    { name: "Razorpay", role: "Online pay, webhook, refunds" },
    { name: "Resend", role: "Order confirmation and status mail" },
    { name: "pdfkit", role: "GST-style invoice PDFs" },
    { name: "GridFS", role: "Product image binary storage" },
    { name: "Zod", role: "Auth, checkout and profile checks" },
    { name: "Framer Motion", role: "Editorial storefront motion" },
    { name: "WhatsApp", role: "Fittings and product intents" },
    { name: "Recharts", role: "Admin dashboard and analytics" },
    { name: "Node.js", role: "Next.js server runtime" },
  ],
  challenges: [
    {
      title: "Browser prices cannot be trusted",
      solution: "Checkout resolves every line from MongoDB. The number shown in the browser is only a mismatch guard. Payable totals stay in INR even when the visitor is browsing another display currency.",
    },
    {
      title: "Pay online and pay later both exist",
      solution: "Separate COD and Razorpay finalize paths. Stock is flagged once with stockDecremented so a refresh and a webhook cannot sell the same piece twice.",
    },
    {
      title: "Same design, several colours",
      solution: "styleGroup plus a Design — Colour title rule. Product-page chips open the sibling SKU instead of restyling one record.",
    },
    {
      title: "Mobile-first India login",
      solution: "NextAuth accepts Google, email, or a 10-digit Indian mobile. Mobile-only accounts keep a synthetic email in the database and hide it in the UI.",
    },
  ],
  deliverables: [
    "Responsive luxury website and live product catalog",
    "Product pages with colour families, size, cart and WhatsApp intents",
    "Cart, Razorpay and cash-on-delivery checkout, order success",
    "Customer accounts, invoices, cancellations and in-app notifications",
    "Admin dashboard for products, categories, inventory, orders and analytics",
    "MongoDB model, GridFS media, Razorpay webhook and GST invoice PDFs",
    "SEO scaffolding — metadata, sitemap, robots, JSON-LD",
  ],
  notClaimed:
    "Revenue, conversion, traffic and Lighthouse scores were not in the source we reviewed. About-page community figures, default product star ratings and testimonials styled as Google reviews are brand copy or placeholders — not results of this build.",
  faqs: [
    {
      question: "Is this a Shopify theme?",
      answer: "No. It is a custom Next.js storefront with MongoDB, Razorpay, NextAuth and a dedicated admin. Shopify is a different service when a catalogue fits that platform.",
    },
    {
      question: "How do customizations and fittings work?",
      answer: "Product pages can attach a customization note and continue on WhatsApp. The appointment form opens WhatsApp with in-store or virtual details. There is no booking calendar in the database.",
    },
    {
      question: "How are payments handled?",
      answer: "Online payments go through Razorpay in INR. A pending order is created first, then signature verification and a webhook share one finalize step. Cash on delivery uses a separate authenticated path with a handling fee and the same server pricing.",
    },
    {
      question: "Can the brand update the site without a developer?",
      answer: "Admins manage products, GridFS photos, nested categories, inventory, orders, analytics and Instagram reels from /admin. Homepage editorial blocks are still in code, not a CMS.",
    },
    {
      question: "Who owns ZENmen?",
      answer: "The brand is not owned by grow2gether. The website was independently developed during employment.",
    },
  ],
  relatedServiceSlugs: ["ecommerce-development", "web-application-development", "custom-software-development", "ui-ux-design"],
  relatedProjectIds: ["03", "07"],
  gallery: [
    { imageKey: "hero", figureClassName: "md:col-span-6", className: "aspect-[21/9] rounded-[18px] object-[center_28%]" },
    { imageKey: "collections", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "product", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "mobile", figureClassName: "md:col-span-3", phone: true },
    { imageKey: "mobileShop", figureClassName: "md:col-span-3", phone: true },
  ],
  ctaLine: "Have a menswear house, atelier or catalog to put online?",
};
