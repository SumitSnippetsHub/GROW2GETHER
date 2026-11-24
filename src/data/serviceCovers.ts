import type { ImageAsset } from "@/lib/types";

export type ServiceCover = {
  category: string;
  image: ImageAsset;
  /** Full illustration in the card. Default crops to fill the frame. */
  fit?: "contain";
};

function cover(category: string, file: string, alt: string, fit?: "contain"): ServiceCover {
  return {
    category,
    image: {
      src: `/services/${encodeURIComponent(file)}`,
      alt,
      width: 1600,
      height: 1000,
    },
    ...(fit ? { fit } : {}),
  };
}

export const serviceCovers: Record<string, ServiceCover> = {
  "website-development": cover("Websites", "Website Development.jpeg", "Website development — custom business sites, design and shops"),
  "web-design": cover("Websites", "Web Design.jpeg", "Web design — layout, type and a clear next step"),
  "website-redesign": cover("Websites", "Website Redesign.jpeg", "Website redesign — a site that matches the business now"),
  "website-development-delhi": cover("Websites", "Website Development.jpeg", "Website development from India, Delhi-NCR"),
  "ecommerce-development": cover("Shops", "E-Commerce Development.jpeg", "E-commerce development — catalogue, product pages and checkout"),
  "shopify-development": cover("Shops", "Shopify Development.jpeg", "Shopify development — theme, collections and payments", "contain"),
  "web-application-development": cover("Apps", "Web Applications 2.jpeg", "Web application development — accounts, workflows and screens", "contain"),
  "mobile-app-development": cover("Apps", "mobile-apps.jpeg", "Mobile app development — iOS and Android apps"),
  "custom-software-development": cover("Apps", "Custom Software.jpeg", "Custom software — a tool for a named workflow", "contain"),
  "nextjs-development": cover("Apps", "nextjs.jpeg", "Next.js development — sites and apps on Next.js"),
  "ui-ux-design": cover("Apps", "UI UX Design.jpeg", "UI/UX design — flows and screens for the task", "contain"),
  "business-automation": cover("Ongoing", "AI & Business Automation.jpeg", "AI and business automation — workflows on the tools you already use"),
  "website-maintenance": cover("Ongoing", "Website Maintenance.jpeg", "Website maintenance — updates and fixes after launch", "contain"),
};
