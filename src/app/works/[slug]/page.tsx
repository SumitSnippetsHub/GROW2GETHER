import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SilverStitchStudy } from "@/components/case-studies/SilverStitchStudy";
import { TyagiAssociatesStudy } from "@/components/case-studies/TyagiAssociatesStudy";
import { TyagRajStudy } from "@/components/case-studies/TyagRajStudy";
import { ZenmenStudy } from "@/components/case-studies/ZenmenStudy";
import { ZynovateStudy } from "@/components/case-studies/ZynovateStudy";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { silverStitchStudy } from "@/data/caseStudies/silverStitch";
import { tyagiAssociatesStudy } from "@/data/caseStudies/tyagiAssociates";
import { tyagRajStudy } from "@/data/caseStudies/tyagRaj";
import { zenmenStudy } from "@/data/caseStudies/zenmen";
import { zynovateStudy } from "@/data/caseStudies/zynovate";
import type { CaseStudyData } from "@/data/caseStudies/types";
import { projects } from "@/data/projects";
import { getServicePage, isListedServicePage } from "@/data/servicePages";
import { engagementLabel, isProfessionalWork, professionalDisclosure } from "@/lib/attribution";
import { getPublicProject, isProjectPublic, projectSlug, publicProjects } from "@/lib/projects";
import { breadcrumbSchema, creativeWorkSchema, faqSchema, graph } from "@/lib/schema";
import type { Project } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";

const relatedServices: Record<string, string[]> = {
  "01": ["web-application-development", "custom-software-development"],
  "02": ["web-application-development", "business-automation"],
  "03": ["website-development", "web-application-development", "custom-software-development", "ui-ux-design"],
  "04": ["website-development"],
  "05": ["website-development", "ui-ux-design"],
  "06": ["website-development", "web-application-development", "custom-software-development", "ui-ux-design"],
  "07": ["website-development", "shopify-development"],
  "08": ["website-redesign", "ui-ux-design"],
  "09": ["custom-software-development", "business-automation"],
  "10": ["nextjs-development", "website-development"],
};

const studies: Record<string, { data: CaseStudyData; View: typeof SilverStitchStudy }> = {
  [silverStitchStudy.slug]: { data: silverStitchStudy, View: SilverStitchStudy },
  [tyagRajStudy.slug]: { data: tyagRajStudy, View: TyagRajStudy },
  [tyagiAssociatesStudy.slug]: { data: tyagiAssociatesStudy, View: TyagiAssociatesStudy },
  [zenmenStudy.slug]: { data: zenmenStudy, View: ZenmenStudy },
  [zynovateStudy.slug]: { data: zynovateStudy, View: ZynovateStudy },
};

function detailedStudy(slug: string) {
  return studies[slug]?.data;
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publicProjects.map((project) => ({ slug: projectSlug(project.title) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublicProject(slug);
  if (!project) {
    return { title: "Project not found", robots: { index: false, follow: false } };
  }
  const detailed = detailedStudy(slug);
  if (detailed) {
    return pageMetadata({
      title: detailed.seo.title,
      description: detailed.seo.description,
      path: `/works/${slug}`,
      keywords: detailed.seo.keywords,
    });
  }
  return pageMetadata({
    title: `${project.title} — ${project.category} Case Study`,
    description: project.description ?? project.tagline ?? project.summary ?? project.title,
    path: `/works/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getPublicProject(slug);
  if (!project) notFound();

  const services = (relatedServices[project.id] ?? [])
    .map((id) => getServicePage(id))
    .filter(isListedServicePage)
    .map((item) => ({ title: item.title, href: item.path }));
  const credit = project.role?.[0];

  const detailed = studies[slug];
  if (detailed) {
    const related = detailed.data.relatedProjectIds
      .map((id) => projects.find((item) => item.id === id))
      .filter((item): item is Project => item !== undefined && isProjectPublic(item))
      .map((item) => ({ title: item.title, href: `/works/${projectSlug(item.title)}` }));
    const View = detailed.View;

    return (
      <SiteShell>
        <JsonLd
          data={graph(
            creativeWorkSchema(project),
            breadcrumbSchema([
              { name: "Work", path: "/works" },
              { name: project.title, path: `/works/${slug}` },
            ]),
            faqSchema(detailed.data.faqs),
          )}
        />
        <View services={services} related={related} />
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <JsonLd
        data={graph(
          creativeWorkSchema(project),
          breadcrumbSchema([
            { name: "Work", path: "/works" },
            { name: project.title, path: `/works/${slug}` },
          ]),
        )}
      />
      <article className="bg-white text-foreground">
        <header className="mx-auto max-w-4xl px-5 pb-10 pt-32 sm:px-8 md:pt-40">
          <p className="eyebrow text-primary">{project.category}</p>
          <p className="mt-3 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-foreground/45">
            {engagementLabel(project)}
          </p>
          <h1 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)] leading-[0.95]">{project.title}</h1>
          {project.tagline ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">{project.tagline}</p> : null}
          {credit ? <p className="mt-4 text-sm text-foreground/55">{credit}</p> : null}
        </header>

        {project.preview ? (
          <figure className="mx-auto max-w-6xl px-5 sm:px-8">
            <img
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              fetchPriority="high"
              className="w-full rounded-[1.5rem] border border-foreground/10 object-cover object-top"
            />
          </figure>
        ) : null}

        <div className="mx-auto grid max-w-4xl gap-12 px-5 py-16 sm:px-8">
          {project.summary ? <p className="text-lg leading-relaxed text-foreground/80">{project.summary}</p> : null}

          {project.does?.length ? (
            <section>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">What it does</h2>
              <ul className="mt-5 space-y-2 text-foreground/75">
                {project.does.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.role && project.role.length > 1 ? (
            <section>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">Role</h2>
              <ul className="mt-5 space-y-2 text-foreground/75">
                {project.role.slice(1).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.capabilities?.length ? (
            <section>
              <h2 className="display text-[clamp(2rem,4vw,3rem)]">What went into it</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.capabilities.map((item) => (
                  <li key={item} className="rounded-full border border-foreground/15 px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {isProfessionalWork(project) ? (
            <section>
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-foreground/45">{professionalDisclosure.title}</p>
              <p className="mt-3 max-w-[40rem] text-foreground/65 leading-relaxed">{professionalDisclosure.body}</p>
            </section>
          ) : null}

          <div className="flex flex-wrap gap-4">
            {project.url ? (
              <a href={project.url} target="_blank" rel="noreferrer" className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background">
                Visit the live site
              </a>
            ) : null}
            <Link href="/works" className="rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold">
              All work
            </Link>
          </div>

          {services.length ? (
            <section>
              <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-foreground/45">Related services</h2>
              <ul className="mt-4 space-y-2">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link href={service.href} className="font-semibold hover:text-primary">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </SiteShell>
  );
}
