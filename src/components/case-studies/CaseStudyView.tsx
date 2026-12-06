"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BloomCta } from "@/components/motion/BloomCta";
import { DotHoverCard } from "@/components/motion/DotHoverCard";
import { TextFx } from "@/components/motion/TextFx";
import {
  StudyHeading,
  StudyShot,
  StudyWrap,
  ease,
  grid,
  jost,
  logoItalicClass,
  mono,
  pageWash,
  sectionWashes,
  serif,
  tones,
  withTechIcons,
} from "@/components/case-studies/CaseStudyBits";
import { hasTechIcon, TechMark } from "@/components/sections/technologies/marks";
import type { CaseStudyData } from "@/data/caseStudies/types";
import { site } from "@/data/site";
import {
  engagementLabel,
  isProfessionalWork,
  professionalDisclosure,
} from "@/lib/attribution";
import { getProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

type LinkItem = { title: string; href: string };

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative mt-[0.15em] grid size-8 shrink-0 place-items-center text-[#111]">
      <span className="absolute h-px w-[18px] bg-current" />
      <span className={cn("absolute h-[18px] w-px origin-center bg-current transition-transform duration-500", ease, open && "rotate-90")} />
    </span>
  );
}

function PhoneShot({ image }: { image: CaseStudyData["images"][string] }) {
  return (
    <figure className="grid place-items-center rounded-[20px] bg-[#f7f5f2] px-8 py-10">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="h-auto w-[min(100%,280px)] object-contain"
      />
    </figure>
  );
}

export function CaseStudyView({
  study,
  services,
  related,
}: {
  study: CaseStudyData;
  services: LinkItem[];
  related: LinkItem[];
}) {
  const [open, setOpen] = useState(0);
  const images = study.images;
  const project = getProject(study.slug);
  const snapshot = project
    ? [{ label: "Engagement", value: engagementLabel(project) }, ...study.snapshot]
    : study.snapshot;

  return (
    <article className="relative text-[#111]" style={{ fontFamily: jost, backgroundImage: pageWash }}>
      <header className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={grid} />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[20%] top-0 h-[28rem] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(27,140,255,0.22),rgba(46,224,164,0.12)_55%,transparent)] blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[10%] top-24 h-[22rem] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(72,224,108,0.18),rgba(20,196,228,0.1)_50%,transparent)] blur-2xl"
        />
        <StudyWrap className="relative pb-10 pt-32 md:pb-14 md:pt-40">
          <p className="text-[0.95rem] font-medium tracking-[-0.02em]">
            <Link href="/works" className="text-[#555] hover:text-[#111]">
              Work
            </Link>
            <span className="mx-2 text-[#bbb]">/</span>
            {study.category}
          </p>
          {project ? (
            <p className="mt-4 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
              {engagementLabel(project)}
            </p>
          ) : null}
          <TextFx
            as="h1"
            fx="photon"
            immediate
            className="mt-4 max-w-[14ch] font-medium tracking-[-0.045em]"
            style={{ fontSize: "clamp(3.2rem, 7vw, 6.6rem)", lineHeight: 0.95 }}
          >
            {study.title}
          </TextFx>
          <TextFx
            fx="photon"
            immediate
            className={`mt-5 max-w-[28rem] ${logoItalicClass}`}
            style={{ fontFamily: serif, fontSize: "clamp(1.8rem, 3.4vw, 3rem)", lineHeight: 1.05 }}
          >
            {study.headline}
          </TextFx>
          <TextFx
            fx="photon"
            immediate
            className="mt-6 max-w-[40rem] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-[1.55] text-[#222]"
          >
            {study.lede}
          </TextFx>
          <p className="mt-4 max-w-[40rem] text-[1.02rem] font-medium tracking-[-0.02em]">{study.locationLine}</p>
          <p className="mt-2 text-[0.95rem] text-[#555]">{study.credit}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white/90 px-3 py-1.5 text-[0.82rem] font-medium tracking-[-0.01em]"
              >
                {hasTechIcon(tag) ? <TechMark name={tag} className="size-3.5" /> : null}
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-8 rounded-[11px] bg-[#111] px-5 py-3 text-[1rem] font-medium text-white hover:bg-black"
            >
              {study.liveLabel}
              <ArrowUpRight className="size-4" />
            </a>
            <BloomCta />
          </div>
        </StudyWrap>
      </header>

      <StudyWrap className="pb-6">
        <StudyShot
          image={images.hero}
          priority
          className="aspect-[21/9] rounded-[20px] object-cover object-[center_35%] md:aspect-[2.2/1]"
        />
      </StudyWrap>

      <section className={`border-y border-black/10 ${sectionWashes[0]}`}>
        <StudyWrap className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {snapshot.map((item) => (
            <div key={item.label}>
              <p className="text-[0.78rem] uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
                {item.label}
              </p>
              <p className="mt-1 text-[1.05rem] font-medium tracking-[-0.02em]">{withTechIcons(item.value)}</p>
            </div>
          ))}
        </StudyWrap>
      </section>

      <section className={`py-16 md:py-20 ${sectionWashes[1]}`}>
        <StudyWrap className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <StudyHeading title={study.overviewTitle} italic={study.overviewItalic} />
          <div className="space-y-4 text-[1.08rem] leading-[1.65] text-[#222]">
            {study.overview.map((paragraph) => (
              <TextFx key={paragraph} fx="photon">
                {withTechIcons(paragraph)}
              </TextFx>
            ))}
          </div>
        </StudyWrap>
      </section>

      <section className={`pb-16 md:pb-20 ${sectionWashes[2]}`}>
        <StudyWrap className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <StudyHeading kicker="Context" title={study.background.heading} />
            <div className="mt-6 max-w-[38rem] space-y-4 text-[1.08rem] leading-[1.65] text-[#333]">
              {study.background.body.map((paragraph) => (
                <TextFx key={paragraph} fx="photon">
                  {withTechIcons(paragraph)}
                </TextFx>
              ))}
            </div>
          </div>
          <StudyShot image={images.cover} className="aspect-[16/10] rounded-[20px] object-top" />
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[3]}`}>
        <StudyWrap>
          <StudyHeading title={study.problemTitle} italic={study.problemItalic} />
          {study.problemNote ? (
            <TextFx fx="photon" className="mt-6 max-w-[42rem] text-[1.02rem] leading-[1.65] text-[#555]">
              {study.problemNote}
            </TextFx>
          ) : null}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {study.problems.map((problem, i) => {
              const tone = tones[i % tones.length]!;
              return (
                <article
                  key={problem.title}
                  className="rounded-[20px] p-px shadow-[0_18px_40px_-30px_rgba(60,50,120,0.35)]"
                  style={{ backgroundImage: tone.border }}
                >
                  <div className="rounded-[19px] px-6 py-7" style={{ backgroundImage: tone.wash }}>
                    <p className="text-[#8a8a8a]" style={{ fontFamily: mono }}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <TextFx
                      as="h3"
                      fx="photon"
                      className="mt-3 text-[clamp(1.35rem,1.8vw,1.7rem)] font-medium leading-[1.15] tracking-[-0.03em]"
                    >
                      {problem.title}
                    </TextFx>
                    <TextFx fx="photon" className="mt-3 text-[1.05rem] leading-[1.6] text-[#222]">
                      {withTechIcons(problem.description)}
                    </TextFx>
                  </div>
                </article>
              );
            })}
          </div>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[0]}`}>
        <StudyWrap className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <StudyHeading title={study.objectivesTitle} italic={study.objectivesItalic} />
          <ol>
            {study.objectives.map((item, i) => (
              <li key={item} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-black/10 py-4">
                <span className="pt-1 text-[#8a8a8a]" style={{ fontFamily: mono }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[1.08rem] leading-[1.5]">{withTechIcons(item)}</p>
              </li>
            ))}
          </ol>
        </StudyWrap>
      </section>

      {study.features.map((feature, i) => {
        const image = images[feature.imageKey];
        const reverse = i % 2 === 1;
        return (
          <section key={feature.title} className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[i % sectionWashes.length]}`}>
            <StudyWrap
              className={cn("grid items-center gap-10 lg:grid-cols-2", reverse && "lg:[&>div:first-child]:order-2")}
            >
              <div>
                <p className="text-[0.78rem] uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
                  {String(i + 1).padStart(2, "0")} · Feature
                </p>
                <TextFx
                  as="h2"
                  fx="photon"
                  className="mt-3 max-w-[28rem] font-medium tracking-[-0.04em]"
                  style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1.02 }}
                >
                  {feature.title}
                </TextFx>
                <TextFx fx="photon" className="mt-5 max-w-[34rem] text-[1.08rem] leading-[1.65] text-[#222]">
                  {withTechIcons(feature.why)}
                </TextFx>
              </div>
              {feature.phone && image ? (
                <PhoneShot image={image} />
              ) : image ? (
                <StudyShot image={image} className="aspect-[16/9] rounded-[20px] object-top" />
              ) : null}
            </StudyWrap>
          </section>
        );
      })}

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[1]}`}>
        <StudyWrap>
          <StudyHeading title="How people" italic="move through it." />
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {study.journeys.map((journey) => (
              <article key={journey.title} className="border-t border-black/10 pt-5">
                <TextFx as="h3" fx="photon" className="text-[1.4rem] font-medium tracking-[-0.03em]">
                  {journey.title}
                </TextFx>
                <ol className="mt-4 space-y-2">
                  {journey.steps.map((step, i) => (
                    <li key={step} className="grid grid-cols-[auto_1fr] gap-3 text-[1rem] leading-[1.5] text-[#333]">
                      <span className="text-[#8a8a8a]" style={{ fontFamily: mono }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {withTechIcons(step)}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[2]}`}>
        <StudyWrap className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <StudyHeading title={study.architectureTitle} italic={study.architectureItalic} />
            <TextFx fx="photon" className="mt-6 max-w-[32rem] text-[1.08rem] leading-[1.65] text-[#222]">
              {withTechIcons(study.architectureIntro)}
            </TextFx>
          </div>
          <ol className="border-t border-black/10">
            {study.architecture.map((item, i) => (
              <li key={item.name} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-black/10 py-5">
                <span className="pt-1 text-[#8a8a8a]" style={{ fontFamily: mono }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="inline-flex items-center gap-2 text-[1.2rem] font-medium tracking-[-0.03em]">
                    {hasTechIcon(item.name) ? <TechMark name={item.name} className="size-5" /> : null}
                    {item.name}
                  </h3>
                  <p className="mt-1 leading-[1.55] text-[#333]">{withTechIcons(item.detail)}</p>
                </div>
              </li>
            ))}
          </ol>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 ${sectionWashes[3]}`}>
        <StudyWrap className="py-10">
          <p className="text-[0.78rem] uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
            Stack
          </p>
          <ul
            aria-label={`Tools used on ${study.title}`}
            className="stack-grid mt-5 grid grid-cols-4 gap-px overflow-hidden rounded-[22px] border border-[#e4e6ea] bg-[#e8eaee]"
          >
            {study.stack.map((item) => (
              <li key={item.name} className="min-h-[5.4rem] bg-white sm:min-h-[6.5rem] lg:min-h-[7.25rem]">
                <DotHoverCard
                  label={`${item.name} — ${item.role}`}
                  className="stack-cell h-full min-h-[5.4rem] sm:min-h-[6.5rem] lg:min-h-[7.25rem]"
                >
                  <TechMark
                    name={item.name}
                    className="stack-mark size-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:size-9 lg:size-10"
                  />
                  <span className="stack-name pointer-events-none absolute inset-x-1 bottom-[0.55rem] text-center text-[0.58rem] font-medium tracking-[-0.02em] text-[#111] sm:inset-x-2 sm:bottom-[0.85rem] sm:text-[0.72rem] sm:tracking-[-0.01em]">
                    {item.name}
                  </span>
                </DotHoverCard>
              </li>
            ))}
          </ul>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[0]}`}>
        <StudyWrap>
          <StudyHeading title="Engineering," italic="without a lab score." />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {study.challenges.map((item) => (
              <article key={item.title} className="border-t border-black/10 pt-5">
                <TextFx as="h3" fx="photon" className="text-[1.35rem] font-medium tracking-[-0.03em]">
                  {item.title}
                </TextFx>
                <TextFx fx="photon" className="mt-3 text-[1.05rem] leading-[1.65] text-[#222]">
                  {withTechIcons(item.solution)}
                </TextFx>
              </article>
            ))}
          </div>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 md:py-20 ${sectionWashes[1]}`}>
        <StudyWrap className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <StudyHeading title="What shipped." italic="No invented lift." />
          <div>
            <ul className="space-y-3 text-[1.08rem] leading-[1.5]">
              {study.deliverables.map((item) => (
                <li key={item} className="border-b border-black/10 pb-3">
                  {withTechIcons(item)}
                </li>
              ))}
            </ul>
            <TextFx fx="photon" className="mt-6 text-[1rem] leading-[1.6] text-[#555]">
              {study.notClaimed}
            </TextFx>
          </div>
        </StudyWrap>
      </section>

      <section className={`border-t border-black/10 py-16 ${sectionWashes[2]}`}>
        <StudyWrap>
          <StudyHeading title="Selected" italic="frames." />
          <div className="mt-10 grid gap-4 md:grid-cols-6">
            {study.gallery.map((frame) => {
              const image = images[frame.imageKey];
              if (!image) return null;
              if (frame.phone) {
                return (
                  <figure
                    key={frame.imageKey}
                    className={cn("grid place-items-center rounded-[18px] bg-[#f7f5f2] p-6", frame.figureClassName)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      className="h-auto w-[min(100%,220px)] object-contain"
                    />
                  </figure>
                );
              }
              return (
                <StudyShot
                  key={frame.imageKey}
                  image={image}
                  {...(frame.figureClassName ? { figureClassName: frame.figureClassName } : {})}
                  {...(frame.className ? { className: frame.className } : {})}
                />
              );
            })}
          </div>
        </StudyWrap>
      </section>

      {services.length || related.length ? (
        <section className={`border-t border-black/10 ${sectionWashes[3]}`}>
          <StudyWrap className="grid gap-12 py-16 md:grid-cols-2">
            {services.length ? (
              <div>
                <h2 className="text-[1.6rem] font-medium tracking-[-0.03em]">Related services</h2>
                <ul className="mt-4 space-y-3">
                  {services.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 text-[1.15rem] font-medium tracking-[-0.02em] hover:text-[#555]"
                      >
                        {link.title}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {related.length ? (
              <div>
                <h2 className="text-[1.6rem] font-medium tracking-[-0.03em]">Related work</h2>
                <ul className="mt-4 space-y-3">
                  {related.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 text-[1.15rem] font-medium tracking-[-0.02em] hover:text-[#555]"
                      >
                        {link.title}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </StudyWrap>
        </section>
      ) : null}

      <section className={`border-t border-black/10 py-16 ${sectionWashes[0]}`}>
        <StudyWrap>
          <h2 className="font-medium tracking-[-0.04em]" style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)", lineHeight: 0.95 }}>
            <TextFx as="span" fx="photon" className="block">
              Questions,
            </TextFx>
            <TextFx as="span" fx="photon" className={`block ${logoItalicClass}`} style={{ fontFamily: serif }}>
              answered.
            </TextFx>
          </h2>
          <ul className="mt-8">
            {study.faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={faq.question}
                  className={
                    isOpen
                      ? "my-3 rounded-[22px] border border-[#e4dff5] bg-[linear-gradient(165deg,#f6f3ff_0%,#ffffff_46%,#fbf9ff_100%)] px-5 py-5"
                      : "border-b border-black/10"
                  }
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className={cn("grid w-full grid-cols-[auto_1fr_auto] items-start gap-x-4 text-left", !isOpen && "py-5")}
                    >
                      <span className="pt-1 text-[#8a8a8a]" style={{ fontFamily: mono }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="font-medium tracking-[-0.03em]"
                        style={{ fontSize: isOpen ? "clamp(1.25rem, 2vw, 1.7rem)" : "1.15rem" }}
                      >
                        {withTechIcons(faq.question)}
                      </span>
                      <PlusMinus open={isOpen} />
                    </button>
                  </h3>
                  {isOpen ? (
                    <p className="max-w-[46rem] pb-2 pl-10 leading-[1.65] text-[#222]">{withTechIcons(faq.answer)}</p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </StudyWrap>
      </section>

      {project && isProfessionalWork(project) ? (
        <section className={`border-t border-black/10 py-12 md:py-14 ${sectionWashes[3]}`}>
          <StudyWrap>
            <p className="text-[0.78rem] uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
              {professionalDisclosure.title}
            </p>
            <p className="mt-3 max-w-[40rem] text-[1.02rem] leading-[1.65] text-[#555]">{professionalDisclosure.body}</p>
          </StudyWrap>
        </section>
      ) : null}

      <section className={`border-t border-black/10 py-16 md:py-24 ${sectionWashes[1]}`}>
        <StudyWrap className="flex flex-col items-center gap-4 text-center">
          <TextFx fx="photon" className="text-[clamp(1.15rem,1.6vw,1.45rem)] tracking-[-0.02em]">
            {study.ctaLine}
          </TextFx>
          <BloomCta href={site.primaryCta.href} />
        </StudyWrap>
      </section>
    </article>
  );
}
