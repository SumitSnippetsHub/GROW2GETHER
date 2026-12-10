import { publishedArticles } from "@/data/articles";
import { contact } from "@/data/contact";
import { faqs } from "@/data/faqs";
import { listedServicePages } from "@/data/servicePages";
import { site } from "@/data/site";
import { publicProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.metaDescription}`,
    "",
    `${site.name} is the independent studio of Sumit Mishra and Mohit for web design and development. ${site.location.line} Every project is designed individually (no templates), the fixed price is agreed before work starts, and individual solutions start from ₹5,900. Website packages are listed on the website development page. The first conversation is a free 30-minute call.`,
    "",
    "## Services",
    ...listedServicePages.map((s) => `- [${s.title}](${absoluteUrl(s.path)}): ${s.seo.description}`),
    "",
    "## Pages",
    `- [Home](${absoluteUrl("/")}): overview, process, pricing and FAQ`,
    `- [Work](${absoluteUrl("/works")}): live client projects`,
    `- [Pricing](${absoluteUrl("/")}#products): what every project includes`,
    `- [About](${absoluteUrl("/about")}): who we are, how we work and the steps of a project`,
    `- [Contact](${absoluteUrl("/contact")}): book a free call, request a call back or chat on WhatsApp`,
    "",
    "## Selected work",
    ...publicProjects.map((p) => `- ${p.title} (${p.category}): ${p.tagline}${p.url ? ` ${p.url}` : ""}`),
    "",
    "## Notes",
    ...publishedArticles.map((article) => `- [${article.title}](${absoluteUrl(`/blog/${article.slug}`)}): ${article.description}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Contact",
    `- Email: ${contact.email}`,
    `- Website: ${site.url}`,
    `- Location: ${site.location.line}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
