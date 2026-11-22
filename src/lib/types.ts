export type ImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
  isPlaceholder?: boolean;
};

export type NavLink = { label: string; href: string };

export type Placeholderable = { isPlaceholder?: boolean };

export type Service = Placeholderable & { title: string; description: string; icon: string; slug?: string };
export type Product = Placeholderable & { title: string; description: string; slug?: string };
export type Engagement = "independent" | "personal" | "professional";

export type Project = Placeholderable & {
  id: string;
  title: string;
  /**
   * When true, the project stays in data and files but is omitted from public
   * listings, sitemap, schema, recommendations and static case-study routes.
   * Remove the flag (or set it to false) to restore the project.
   */
  hidden?: boolean;
  /** Visitor-facing origin: independent, personal, or professional work. Not shown as a filter. */
  engagement: Engagement;
  category: string;
  tagline?: string;
  summary?: string;
  /** Short copy for the homepage work list. */
  description?: string;
  /** Image shown in the homepage work list hover preview. */
  preview?: ImageAsset;
  does?: string[];
  features?: { title: string; items: string[]; screenshot: ImageAsset }[];
  role?: string[];
  capabilities?: string[];
  url?: string;
  screenshots?: { cover: ImageAsset; dashboard: ImageAsset; mobile: ImageAsset; about: ImageAsset; tools: ImageAsset };
};
export type Technology = { name: string; group: string; brand: string; logo: string };
export type WhyUsItem = { title: string; description: string; signal: string };
export type Industry = Placeholderable & { title: string; focus?: string; image?: ImageAsset };
export type Testimonial = Placeholderable & { quote: string; role: string };
export type Faq = { question: string; answer: string };
export type TeamMember = { name: string; role: string; image?: ImageAsset; email?: string };
export type SocialLink = Placeholderable & { label: string; href: string };
