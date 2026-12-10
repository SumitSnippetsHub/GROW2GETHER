import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { publishedArticles } from "@/data/articles";
import { projects } from "@/data/projects";
import { products } from "@/data/products";
import { listedServicePages, servicePages } from "@/data/servicePages";
import { hiddenWorkPaths, projectSlug, publicProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

const hiddenTitles = ["SeatsBrokers", "SeatsConnect", "SeatsGroup"] as const;
const publicTitles = [
  "The Silver Stitch",
  "Tyag Raj Law Firm",
  "Tyagi & Associates",
  "Zenmen",
  "Blessing Mens",
  "Anuraag Kaushik",
  "Zynovate",
] as const;

describe("hidden portfolio projects", () => {
  it("keeps the three projects in data with hidden: true", () => {
    for (const title of hiddenTitles) {
      const project = projects.find((item) => item.title === title);
      expect(project).toBeDefined();
      expect(project?.hidden).toBe(true);
    }
  });

  it("omits hidden projects from public listings and keeps the rest", () => {
    expect(publicProjects.map((project) => project.title)).toEqual([...publicTitles]);
    for (const title of hiddenTitles) {
      expect(publicProjects.some((project) => project.title === title)).toBe(false);
    }
  });

  it("excludes hidden case studies from the sitemap but lets crawlers see their 404", () => {
    const urls = sitemap().map((entry) => entry.url);
    const rules = robots().rules;
    const ruleList = Array.isArray(rules) ? rules : [rules];
    const disallowed = ruleList.flatMap((rule) =>
      rule.disallow ? [rule.disallow].flat() : [],
    );

    for (const title of hiddenTitles) {
      expect(urls).not.toContain(absoluteUrl(`/works/${projectSlug(title)}`));
    }
    expect(hiddenWorkPaths()).toEqual([
      "/works/seatsbrokers",
      "/works/seatsconnect",
      "/works/seatsgroup",
    ]);
    for (const path of hiddenWorkPaths()) {
      expect(disallowed).not.toContain(path);
    }
  });

  it("includes the current public website routes once", () => {
    const urls = sitemap().map((entry) => entry.url);
    const expected = [
      "/",
      "/services",
      ...listedServicePages.map((service) => service.path),
      "/works",
      ...publicProjects.map((project) => `/works/${projectSlug(project.title)}`),
      "/blog",
      ...publishedArticles.map((article) => `/blog/${article.slug}`),
      "/products",
      "/about",
      "/contact",
      "/terms",
      "/privacy-policy",
    ].map((path) => absoluteUrl(path));

    expect(urls).toEqual([...new Set(expected)]);
  });

  it("omits folded website services from listings and the sitemap", () => {
    const unlisted = ["web-design", "ecommerce-development", "website-development-delhi"] as const;
    const urls = sitemap().map((entry) => entry.url);
    for (const slug of unlisted) {
      const page = servicePages.find((item) => item.slug === slug);
      expect(page?.listed).toBe(false);
      expect(listedServicePages.some((item) => item.slug === slug)).toBe(false);
      expect(urls).not.toContain(absoluteUrl(`/${slug}`));
    }
  });

  it("keeps the sitemap to canonical indexable URLs with stable lastmod", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.startsWith("https://www.grow2gether.in"))).toBe(true);
    expect(urls.some((url) => url.includes("#"))).toBe(false);

    for (const product of products) {
      expect(urls).not.toContain(absoluteUrl(`/products/${product.slug}`));
    }

    const home = entries.find((entry) => entry.url === absoluteUrl("/"));
    expect(home?.lastModified).toEqual(new Date("2026-12-06T00:00:00.000Z"));

    const cost = entries.find((entry) => entry.url === absoluteUrl("/blog/website-cost-india"));
    expect(cost?.lastModified).toEqual(new Date("2026-12-06T00:00:00.000Z"));
    expect(cost?.images).toBeUndefined();

    const services = entries.find((entry) => entry.url === absoluteUrl("/services"));
    expect(services?.images?.length).toBeGreaterThan(0);
    expect(services?.images?.every((src) => src.startsWith("https://www.grow2gether.in/services/"))).toBe(true);

    const works = entries.find((entry) => entry.url === absoluteUrl("/works"));
    expect(works?.images?.length).toBe(publicProjects.length);

    const blog = entries.find((entry) => entry.url === absoluteUrl("/blog"));
    expect(blog?.priority).toBe(0.8);
    expect(blog?.images?.length).toBe(publishedArticles.length);
  });
});
