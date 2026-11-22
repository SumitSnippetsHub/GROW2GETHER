import { projectStills } from "@/data/images";
import type { CaseStudyData } from "@/data/caseStudies/types";
import type { ImageAsset } from "@/lib/types";

const shot = (src: string, alt: string, width: number, height: number): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const silverStitchStudy: CaseStudyData = {
  slug: "the-silver-stitch",
  title: "The Silver Stitch",
  headline: "A luxury blouse atelier, built as a full commerce platform.",
  lede: "Handcrafted designer blouses sold as a live store — collections, custom tailoring, Indian checkout, GST invoices, and an operations dashboard the brand can run.",
  category: "E-commerce / Fashion / Made to order",
  liveUrl: "https://www.thesilverstich.com/",
  liveLabel: "View the live boutique",
  credit: "Independently developed during employment. grow2gether does not own the brand.",
  locationLine: "Based in India, Delhi-NCR. Serving the US, UK and worldwide.",
  tags: ["D2C fashion", "Custom design", "Razorpay", "Admin CMS", "India GST", "Made to order"],
  seo: {
    title: "The Silver Stitch — Luxury Designer Blouse Commerce Platform",
    description:
      "Case study: The Silver Stitch live fashion store — collections with front and back photography, custom design and measurements, Razorpay and COD checkout, GST invoices, and an admin dashboard. Independently developed during employment.",
    keywords: [
      "The Silver Stitch case study",
      "fashion ecommerce India",
      "designer blouse website",
      "custom blouse ecommerce",
      "Razorpay fashion store",
      "made to order ecommerce",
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
    { label: "Industry", value: "Luxury Indian designer blouses" },
    { label: "Audience", value: "Shoppers and brand operators" },
    { label: "Status", value: "Live at thesilverstich.com" },
    { label: "Platforms", value: "React storefront · Express API" },
    { label: "Hosting", value: "Vercel + Railway" },
  ],
  overview: [
    "The Silver Stitch is a live luxury fashion website for handcrafted designer blouses. Shoppers explore collections, see craftsmanship, request custom designs with measurements, and pay with Razorpay or cash on delivery.",
    "Unlike a brochure, this is a working commerce system for a made-to-order studio. Cart lines can carry size and measurements. Prices shown in the shopper’s currency are display-only; the server recomputes INR totals, GST, shipping and COD charges from database prices before a payment is created.",
    "The brand runs catalogue, orders, homepage content, Instagram and YouTube, enquiries and analytics from a dedicated admin dashboard.",
  ],
  background: {
    heading: "A boutique, not a marketplace listing.",
    body: [
      "The Silver Stitch positions itself as a luxury label for handcrafted designer blouses — hand embroidery, custom fits, premium fabrics, and occasion wear. Product records store fabric, neckline, embellishment, wash care, manufacturing details, and front and back photography.",
      "A studio of this kind typically loses the sale when a customer cannot see the back of a blouse, cannot send measurements, or cannot trust payment and cancellation. The store was built around those atelier gaps rather than a generic catalogue theme.",
    ],
  },
  problemNote: "The following gaps are inferred from what the product implements. They were not written as a client brief in the source we reviewed.",
  problems: [
    {
      title: "Unique pieces need both sides",
      description: "A blouse is not a flat SKU. Front and back photography, fabric story and occasion filters have to sit in the catalogue, not in a WhatsApp follow-up.",
    },
    {
      title: "Custom work is not add-to-cart",
      description: "Neck, sleeve, fabric, embroidery, colour and nine measurements have to travel with the request — and sometimes with the cart line itself.",
    },
    {
      title: "The browser cannot set the price",
      description: "Displayed currency is for the visitor. Payable totals are recomputed in INR on the server, with GST and shipping, before Razorpay or COD is created.",
    },
    {
      title: "Payment can finish twice",
      description: "Verify and webhook can both arrive. Stock, confirmation email and invoice have to run once.",
    },
    {
      title: "The team needs one desk",
      description: "Products, images, orders, homepage slides, social, custom-design inbox and enquiries cannot live in a database console.",
    },
    {
      title: "Lookbook photos are heavy",
      description: "Originals sit in GridFS. They are served as WebP at the requested width, cached at the edge, and prefetched for visible cards.",
    },
  ],
  objectives: [
    "Present the atelier — homepage, about, collections, embroidery films.",
    "Turn browsing into orders — cart, authenticated checkout, Razorpay and COD.",
    "Support made-to-order work — custom submissions and per-item measurements.",
    "Keep money and inventory honest — server-side pricing, stock decrement, payment verification.",
    "Let the brand operate without a developer on every update.",
    "Close the loop after purchase — email, GST invoice PDF, tracking, cancellation window.",
  ],
  images: {
    cover: projectStills.silverStitch,
    hero: shot(
      "/projects/silver-stitch/hero.webp",
      "The Silver Stitch homepage collection hero — Handcrafted Luxury, The Collection, Shop Now",
      1024,
      455,
    ),
    collections: shot(
      "/projects/silver-stitch/collections.webp",
      "Designer blouse collections with search, category and occasion filters, masonry or grid, and priced product cards",
      1024,
      477,
    ),
    custom: shot(
      "/projects/silver-stitch/custom-design.webp",
      "Custom blouse design studio — step 1 of 10, front neck pattern options, and a live design summary",
      1024,
      471,
    ),
    cart: shot(
      "/projects/silver-stitch/cart.webp",
      "Product gallery with cart drawer — Gulzar Pearl Cascade Set and Golden Hour, subtotal and proceed to checkout",
      1024,
      463,
    ),
    mobile: shot(
      "/projects/silver-stitch/mobile.webp",
      "The Silver Stitch mobile shop — product cards, add to cart, and category, price and occasion filters",
      682,
      1024,
    ),
  },
  features: [
    {
      title: "Collections that behave like a boutique rail",
      why: "Shoppers filter by category, occasion and price, search the catalogue, and switch masonry or grid. Cards carry front photography with prices and add-to-cart. The hover treatment on product stills shows the other side of the blouse.",
      imageKey: "collections",
    },
    {
      title: "A ten-step custom design studio",
      why: "Neck, sleeve, fabric, embroidery, colour, measurements and a reference photo. Logged-in customers submit a pending request the admin inbox can see. A second path stores size and nine measurements on the cart line itself.",
      imageKey: "custom",
    },
    {
      title: "Checkout the atelier can trust",
      why: "Cart as a drawer. Checkout as contact then delivery, then Razorpay or COD. The amount Razorpay sees is rebuilt from database prices. A pending order is created first; capture is verified by signature and reconciled by webhook.",
      imageKey: "cart",
    },
    {
      title: "The same shop on a phone",
      why: "Product cards, add to cart, wishlist and filters sit in a layout made for a thumb — not a squeezed desktop page. Navigation, cart count and currency stay in reach.",
      imageKey: "mobile",
      phone: true,
    },
  ],
  journeys: [
    {
      title: "Ready piece",
      steps: ["Browse home or collections", "Open a product", "Add to cart or buy now", "Sign in if needed", "Pay online or COD", "Land on order success with invoice actions"],
    },
    {
      title: "Custom request",
      steps: ["Open the configurator", "Choose design options", "Add measurements and a photo", "Submit while logged in", "See it in Profile", "Admin reviews the inbox"],
    },
    {
      title: "After the order",
      steps: ["Status moves forward only", "Customer tracks in Profile", "Cancel inside the window, or request later", "GST invoice downloads as PDF"],
    },
  ],
  architectureTitle: "Two hosts.",
  architectureItalic: "One shop.",
  architectureIntro:
    "Shoppers and admins use the same React app. Vercel serves the boutique and caches product photos. Railway runs the API, MongoDB, image transforms, cron jobs and payment webhooks. The browser always talks to /api.",
  architecture: [
    { name: "Storefront + admin", detail: "One React SPA. Public boutique and /admin share the same app, with an admin role gate." },
    { name: "Vercel", detail: "Hosts the SPA, caches media, and runs a few serverless hops for email and sitemap." },
    { name: "Railway", detail: "Express API, MongoDB, GridFS, cron jobs, and Razorpay webhooks." },
    { name: "Browser /api", detail: "Same-origin /api. Production rewrites most paths to Railway except the Vercel hops." },
  ],
  stack: [
    { name: "React", role: "Storefront and admin UI" },
    { name: "TypeScript", role: "Typed UI and API" },
    { name: "Vite", role: "Frontend toolchain" },
    { name: "Tailwind", role: "Visual system" },
    { name: "Redux Toolkit", role: "Auth, cart, wishlist, currency" },
    { name: "Node.js", role: "Server runtime" },
    { name: "Express", role: "Commerce API" },
    { name: "MongoDB", role: "Catalogue and orders" },
    { name: "Razorpay", role: "UPI, card, netbanking, webhooks" },
    { name: "GridFS", role: "Original product photos" },
    { name: "Sharp", role: "Product photos as WebP" },
    { name: "Cloudinary", role: "Custom-design reference photos" },
    { name: "pdfkit", role: "GST invoice PDFs" },
    { name: "Vercel", role: "Frontend CDN" },
    { name: "Railway", role: "Always-on API" },
    { name: "Git", role: "Source control" },
  ],
  challenges: [
    {
      title: "Client-side price tampering",
      solution: "Every payable amount is recomputed from database product prices. The number shown in the browser is only a mismatch guard. Legacy payment routes that trusted the client amount are not mounted.",
    },
    {
      title: "Paid orders arriving twice",
      solution: "Verify and webhook share one idempotent finalize. Stock decrement, email and the customer’s order list run once.",
    },
    {
      title: "Made-to-order inside a cart of SKUs",
      solution: "Line-level customization on the order, plus a dedicated CustomDesign collection for studio requests.",
    },
    {
      title: "SPA SEO for a fashion brand",
      solution: "Per-page metadata, JSON-LD, a sitemap function, and prerender of key routes so crawlers see product and brand copy.",
    },
  ],
  deliverables: [
    "Responsive marketing and commerce website",
    "Collections, product pages, custom design, cart and checkout",
    "Profile, wishlist, notifications, invoices and cancellation policy",
    "Dark admin dashboard for products, images, orders, users, CMS, analytics and inboxes",
    "REST API, MongoDB model, GridFS and Cloudinary media",
    "Razorpay with webhooks, GST invoicing, Meta Pixel and Conversions API",
    "Vercel and Railway deployment, SEO and prerender tooling",
  ],
  notClaimed:
    "Revenue, conversion, traffic, Lighthouse scores and Search Console rankings were not in the source we reviewed. They are not shown here.",
  faqs: [
    {
      question: "Is this a Shopify theme?",
      answer: "No. It is a custom React storefront with an Express API, MongoDB, Razorpay and a dedicated admin. Shopify is a different service when a catalogue fits that platform.",
    },
    {
      question: "How do custom blouses work?",
      answer: "There are two paths. A ten-step custom-design form submits a request with measurements and a photo. Product pages can also attach size and measurements to a cart line so the atelier receives fit data with the order.",
    },
    {
      question: "How are payments handled?",
      answer: "Online payments go through Razorpay in INR. A pending order is created first, then signature verification and a webhook share one finalize step. Cash on delivery uses a separate authenticated create path with the same server pricing.",
    },
    {
      question: "Can the brand update the site without a developer?",
      answer: "Admins manage products, images, homepage sections, Instagram reels, embroidery videos, orders, custom-design requests and contact enquiries from /admin.",
    },
    {
      question: "Who owns The Silver Stitch?",
      answer: "The brand is not owned by grow2gether. The website was independently developed during employment.",
    },
  ],
  relatedServiceSlugs: ["ecommerce-development", "web-application-development", "custom-software-development", "ui-ux-design"],
  relatedProjectIds: ["07", "06"],
  gallery: [
    { imageKey: "hero", figureClassName: "md:col-span-6", className: "aspect-[21/9] rounded-[18px] object-[center_32%]" },
    { imageKey: "collections", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "custom", figureClassName: "md:col-span-3", className: "aspect-[16/10] rounded-[18px] object-top" },
    { imageKey: "cart", figureClassName: "md:col-span-4", className: "aspect-[16/9] rounded-[18px] object-top" },
    { imageKey: "mobile", figureClassName: "md:col-span-2", phone: true },
  ],
  ctaLine: "Have a boutique, shop or custom product in mind?",
};
