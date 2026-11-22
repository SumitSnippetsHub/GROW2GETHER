import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import { servicePages } from "@/data/servicePages";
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

  it("excludes hidden case studies from the sitemap and robots", () => {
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
    expect(disallowed).toEqual(expect.arrayContaining(hiddenWorkPaths()));
  });

  it("includes the current public website routes once", () => {
    const urls = sitemap().map((entry) => entry.url);
    const expected = [
      "/",
      "/services",
      ...servicePages.map((service) => service.path),
      "/works",
      ...publicProjects.map((project) => `/works/${projectSlug(project.title)}`),
      "/blog",
      ...articles.filter((article) => article.published).map((article) => `/blog/${article.slug}`),
      "/products",
      "/about",
      "/contact",
      "/terms",
      "/privacy-policy",
    ].map((path) => absoluteUrl(path));

    expect(urls).toEqual([...new Set(expected)]);
  });
});
