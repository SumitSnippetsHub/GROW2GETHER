import { publishedArticles } from "@/data/articles";
import { serviceCovers } from "@/data/serviceCovers";
import { listedServicePages } from "@/data/servicePages";
import { site } from "@/data/site";
import { projectSlug, publicProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

export type Frequency = "weekly" | "monthly" | "yearly";

export type SitemapPage = {
  path: string;
  priority: number;
  changeFrequency: Frequency;
  lastModified: Date;
  images?: string[];
};

const siteStamp = day(site.contentUpdated);

function day(iso: string) {
  return new Date(`${iso}T00:00:00.000Z`);
}

function later(...dates: Date[]) {
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

function imageUrls(...srcs: Array<string | undefined>) {
  const urls = [
    ...new Set(
      srcs
        .filter((src): src is string => Boolean(src))
        .map((src) => (src.startsWith("http://") || src.startsWith("https://") ? src : absoluteUrl(src))),
    ),
  ];
  return urls.length ? urls : undefined;
}

function page(
  path: string,
  priority: number,
  changeFrequency: Frequency,
  lastModified: Date,
  ...srcs: Array<string | undefined>
): SitemapPage {
  const images = imageUrls(...srcs);
  return {
    path,
    priority,
    changeFrequency,
    lastModified,
    ...(images ? { images } : {}),
  };
}

function articleStamp(article: { date: string; updated?: string | undefined }) {
  return day(article.updated ?? article.date);
}

const latestArticleStamp = publishedArticles.reduce(
  (latest, article) => later(latest, articleStamp(article)),
  siteStamp,
);

const serviceImages = listedServicePages.map((service) => serviceCovers[service.slug]?.image.src);
const workImages = publicProjects.map((project) => project.preview?.src);
const blogImages = publishedArticles.map((article) => article.image.src);

/** Canonical, indexable URLs only: no drafts, noindex, redirects, hashes, or hidden work. */
export function sitemapPages(): SitemapPage[] {
  return [
    page("/", 1, "weekly", siteStamp),
    page("/services", 0.9, "weekly", siteStamp, ...serviceImages),
    ...listedServicePages.map((service) =>
      page(service.path, service.slug === "website-development" ? 0.9 : 0.8, "monthly", siteStamp),
    ),
    page("/works", 0.9, "weekly", siteStamp, ...workImages),
    ...publicProjects.map((project) =>
      page(`/works/${projectSlug(project.title)}`, 0.7, "monthly", siteStamp, project.preview?.src),
    ),
    page("/blog", 0.8, "weekly", latestArticleStamp, ...blogImages),
    ...publishedArticles.map((article) => page(`/blog/${article.slug}`, 0.7, "monthly", articleStamp(article))),
    page("/products", 0.7, "monthly", siteStamp),
    page("/about", 0.7, "monthly", siteStamp, "/images/team/sumit-mohit.jpg"),
    page("/contact", 0.8, "monthly", siteStamp),
    page("/terms", 0.2, "yearly", siteStamp),
    page("/privacy-policy", 0.2, "yearly", siteStamp),
  ];
}

export function sitemapPaths() {
  return sitemapPages().map((entry) => entry.path);
}
