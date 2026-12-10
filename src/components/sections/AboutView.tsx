"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BloomCta } from "@/components/motion/BloomCta";
import { IntroBackdrop } from "@/components/motion/IntroBackdrop";
import { TextFx } from "@/components/motion/TextFx";
import { TechMark } from "@/components/sections/technologies/marks";
import {
  aboutBuild,
  aboutCta,
  aboutFacts,
  aboutHero,
  aboutProcess,
  aboutStory,
  aboutValues,
  aboutWork,
  type AboutTone,
} from "@/data/about";
import { contact } from "@/data/contact";
import { intro } from "@/data/intro";
import { sequence } from "@/data/sequence";
import { listedServicePages } from "@/data/servicePages";
import { whyIntro, whyUs } from "@/data/whyUs";
import { logoGradientClass, logoItalicClass } from "@/lib/brand";
import { prefersReducedMotion } from "@/lib/motion";
import { projectSlug, publicProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const jost = "var(--font-jost), ui-sans-serif, system-ui, sans-serif";
const serif = "var(--font-instrument), Georgia, 'Times New Roman', serif";
const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const tones: Record<AboutTone, { border: string; wash: string; glow: string; dot: string }> = {
  lavender: {
    border: "linear-gradient(135deg,#e4e1f3 0%,#ecebf1 45%,#d9d0fb 80%,#cfc4fb 100%)",
    wash: "linear-gradient(160deg,#fbfaff 0%,#ffffff 45%,#fbf9ff 100%)",
    glow: "radial-gradient(closest-side,rgba(196,182,255,0.55),rgba(214,204,255,0.25) 55%,transparent)",
    dot: "#8e7cf0",
  },
  peach: {
    border: "linear-gradient(135deg,#eeeaf0 0%,#f2e9e4 45%,#f7d9c6 85%,#e9dcef 100%)",
    wash: "linear-gradient(160deg,#ffffff 0%,#fffdfb 50%,#fbf9ff 100%)",
    glow: "radial-gradient(closest-side,rgba(255,206,170,0.6),rgba(255,224,200,0.25) 55%,transparent)",
    dot: "#f0965a",
  },
  mint: {
    border: "linear-gradient(135deg,#cfe9ea 0%,#e6eef1 40%,#eae7f5 75%,#d8d2f7 100%)",
    wash: "linear-gradient(160deg,#f8fdfd 0%,#ffffff 45%,#fbfaff 100%)",
    glow: "radial-gradient(closest-side,rgba(176,226,226,0.6),rgba(200,226,246,0.28) 55%,transparent)",
    dot: "#2fb7a4",
  },
  pink: {
    border: "linear-gradient(135deg,#ecebf2 0%,#f0e8f1 45%,#ecd3ec 80%,#f6dccb 100%)",
    wash: "linear-gradient(160deg,#ffffff 0%,#fffcfe 50%,#fdf9fb 100%)",
    glow: "radial-gradient(closest-side,rgba(236,190,236,0.55),rgba(214,200,255,0.25) 55%,transparent)",
    dot: "#d670c8",
  },
};

const brandMark = `${logoGradientClass} pr-[0.03em] tracking-[-0.01em]`;

function Heading({ top, accent }: { top: string; accent: string }) {
  return (
    <TextFx
      as="h2"
      fx="photon"
      className="font-medium tracking-[-0.045em]"
      style={{ fontSize: "clamp(2.6rem, 5.6vw, 6rem)", lineHeight: 0.98 }}
    >
      <span className="block">{top}</span>
      <em className={`block ${logoItalicClass}`} style={{ fontFamily: serif }}>
        {accent}
      </em>
    </TextFx>
  );
}

function NameTag({ label, className }: { label: string; className: string }) {
  return (
    <span data-about-tag className={`name-tag-float pointer-events-none absolute z-10 block ${className}`}>
      <span className="relative block rounded-full bg-[#a7e6b5] px-[0.8em] py-[0.32em] text-[clamp(0.72rem,0.95vw,0.95rem)] font-medium leading-none text-[#14301b] shadow-[0_8px_18px_-8px_rgba(20,60,30,0.55)]">
        {label}
        <svg
          aria-hidden
          viewBox="0 0 10 10"
          className="absolute left-1/2 top-full -mt-[0.06em] size-[0.7em] -translate-x-1/2 fill-[#a7e6b5]"
        >
          <path d="M0 0h10L5 10Z" />
        </svg>
      </span>
    </span>
  );
}

/** Splits `*accent*` runs and words so each word can light up on scroll. */
function StoryWords({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    const accent = part.startsWith("*") && part.endsWith("*");
    const words = (accent ? part.slice(1, -1) : part).split(/(\s+)/);
    return (
      <Fragment key={index}>
        {words.map((word, i) =>
          /^\s+$/.test(word) || !word ? (
            word
          ) : (
            <span
              key={i}
              data-story-word
              className={cn("inline-block", accent && brandMark)}
              style={accent ? { fontFamily: serif, fontStyle: "italic" } : undefined}
            >
              {word}
            </span>
          ),
        )}
      </Fragment>
    );
  });
}

function Hero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-[#fbfdfe] pb-[clamp(3rem,6vw,5rem)] text-[#111]"
    >
      <IntroBackdrop />
      <header data-about-hero className="relative mx-auto max-w-[1425px] px-6 pt-[clamp(8.25rem,11vw,9.4rem)] md:px-8">
        <p className="mx-auto flex w-max items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-[0.82rem] font-medium tracking-[-0.01em] text-black/60 backdrop-blur-[2px]">
          <span aria-hidden className="size-1.5 rounded-full bg-[#00c89a] shadow-[0_0_0_3px_rgba(0,200,154,0.18)]" />
          {aboutHero.eyebrow}
        </p>
        <div data-about-title className="mt-[clamp(1.1rem,2vw,1.6rem)] will-change-transform">
          <h1
            id="about-title"
            className="text-center font-medium leading-[0.95] tracking-[-0.055em]"
            style={{ fontSize: "clamp(3.3rem, 10vw, 9.4rem)" }}
          >
            <TextFx as="span" fx="caustics" immediate once className="block">
              {aboutHero.titleTop}
            </TextFx>
            <TextFx as="span" fx="caustics" immediate once className="block">
              <em className={`inline-block ${logoItalicClass}`} style={{ fontFamily: serif }}>
                {aboutHero.titleAccent}
              </em>
            </TextFx>
          </h1>
        </div>

        <p className="relative z-[1] mx-auto mt-[clamp(1.15rem,2.2vw,1.85rem)] max-w-[44rem] text-center text-[clamp(1.02rem,1.55vw,1.28rem)] font-medium leading-[1.45] tracking-[-0.03em] text-black/58">
          {aboutHero.leadBefore}{" "}
          <span
            className={`mx-[0.22em] inline-block h-[1.38em] w-[2.55em] shrink-0 -translate-y-[0.14em] overflow-hidden rounded-[0.42em] bg-[#1b1f2e] align-middle shadow-[0_10px_20px_-12px_rgba(20,20,40,0.55)] ring-1 ring-black/10 ${ease} origin-center transition-transform duration-500 hover:scale-[1.06]`}
          >
            <img
              src={whyIntro.founder.photo.src}
              alt=""
              width={160}
              height={96}
              className="h-full w-full object-cover object-[center_22%]"
            />
          </span>{" "}
          <em className={logoItalicClass} style={{ fontFamily: serif }}>
            {whyIntro.founder.name}
          </em>
          . {aboutHero.leadAfter}
        </p>
      </header>

      <div className="relative mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] w-[min(92vw,1100px)]">
        <div
          data-about-photo
          className="relative aspect-[3/2] overflow-hidden rounded-[28px] bg-[#1b1f2e] shadow-[0_40px_80px_-40px_rgba(20,20,40,0.5),0_12px_28px_-16px_rgba(20,20,40,0.28)]"
        >
          <Image
            data-about-photo-img
            src={intro.image.src}
            alt={intro.image.alt}
            fill
            priority
            sizes="(min-width: 1200px) 1100px, 92vw"
            className="object-cover object-[center_28%] will-change-transform"
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
          <ul className="absolute bottom-[clamp(0.9rem,2vw,1.6rem)] left-[clamp(0.9rem,2vw,1.6rem)] flex flex-wrap gap-2">
            {aboutHero.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[clamp(0.72rem,0.95vw,0.88rem)] font-medium text-white backdrop-blur-md"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
        {intro.people.map((person) => (
          <NameTag key={person.label} label={person.label} className={person.className} />
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section data-about-story aria-labelledby="about-story" className="bg-white text-[#111]">
      <div className="mx-auto grid w-[min(92vw,1240px)] gap-6 py-[clamp(4.5rem,10vw,9rem)] md:grid-cols-[minmax(0,0.24fr)_minmax(0,1fr)] md:gap-12">
        <h2 id="about-story" className="flex items-center gap-2.5 self-start pt-[0.55em] text-[0.82rem] font-medium uppercase tracking-[0.14em] text-black/45">
          <span aria-hidden className="h-px w-7 bg-black/25" />
          {aboutStory.label}
        </h2>
        <p
          className="font-normal tracking-[-0.035em]"
          style={{ fontSize: "clamp(1.65rem, 3.4vw, 3.4rem)", lineHeight: 1.16 }}
        >
          <StoryWords text={aboutStory.text} />
        </p>
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section aria-label="The studio at a glance" className="bg-white pb-[clamp(4.5rem,9vw,8rem)] text-[#111]">
      <ul className="mx-auto grid w-[min(92vw,1240px)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aboutFacts.map((fact) => {
          const tone = tones[fact.tone];
          return (
            <li
              key={fact.label}
              data-about-fact
              className={cn(
                "group relative rounded-[22px] p-px shadow-[0_18px_40px_-30px_rgba(60,50,120,0.35)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-34px_rgba(60,50,120,0.45)]",
                ease,
              )}
              style={{ backgroundImage: tone.border }}
            >
              <div
                className="relative flex h-full min-h-[15rem] flex-col overflow-hidden rounded-[21px] p-[clamp(1.3rem,1.8vw,1.75rem)]"
                style={{ backgroundImage: tone.wash }}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -right-[18%] -top-[30%] aspect-square w-[70%] blur-2xl transition-transform duration-700 group-hover:scale-110",
                    ease,
                  )}
                  style={{ backgroundImage: tone.glow }}
                />
                <p className="relative flex items-center gap-2 text-[0.82rem] font-medium text-black/50">
                  <span aria-hidden className="size-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
                  {fact.label}
                </p>
                <p
                  className="relative mt-auto whitespace-nowrap pt-8 font-medium leading-none tracking-[-0.05em]"
                  style={{ fontSize: "clamp(2.2rem, 2.7vw, 3.2rem)" }}
                >
                  {fact.value}
                </p>
                <p className="relative mt-3 text-[0.98rem] leading-[1.5] text-[#333]">{fact.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Values() {
  return (
    <section
      aria-label="What we stand for"
      className="bg-white px-[clamp(0.5rem,1.1vw,1rem)] py-[clamp(0.5rem,1.1vw,1rem)]"
    >
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#15151a_0%,#0f0f13_45%,#0b0b0d_100%)] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[18%] -top-[40%] aspect-square w-[70%] min-w-[520px]"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.14), rgba(190,190,205,0.06) 45%, rgba(120,120,140,0.02) 70%, transparent)",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-[clamp(3.5rem,8vw,7rem)] pt-[clamp(4.5rem,9vw,8rem)] sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
            <Heading top={aboutValues.titleTop} accent={aboutValues.titleAccent} />
            <p className="max-w-[22rem] pb-[0.4em] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-[1.5] text-white/60">
              {aboutValues.description}
            </p>
          </div>

          <ul className="mt-[clamp(2.75rem,5vw,4.5rem)] grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, i) => (
              <li
                key={item.title}
                data-about-value
                className={cn(
                  "group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.03] p-[clamp(1.25rem,1.8vw,1.75rem)] transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]",
                  ease,
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: "radial-gradient(closest-side,rgba(0,200,154,0.35),rgba(0,144,252,0.15),transparent)" }}
                />
                <div className="relative flex items-center justify-between gap-3">
                  <code className="truncate rounded-[8px] border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[0.78rem] text-[#7fe3c0]">
                    {item.signal}
                  </code>
                  <span className="font-mono text-[0.75rem] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3
                  className="relative mt-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.035em]"
                  style={{ fontSize: "clamp(1.4rem, 1.9vw, 1.85rem)" }}
                >
                  {item.title}
                </h3>
                <p className="relative mt-2.5 text-[1rem] leading-[1.55] text-white/60 transition-colors duration-500 group-hover:text-white/85">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section data-about-process aria-label="How a project runs" className="relative isolate overflow-hidden bg-[#fbfdfe] text-[#111]">
      <IntroBackdrop />
      <div className="mx-auto w-[min(92vw,1240px)] py-[clamp(4.5rem,10vw,9rem)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <Heading top={aboutProcess.titleTop} accent={aboutProcess.titleAccent} />
          <p className="max-w-[24rem] pb-[0.4em] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-[1.5]">
            {aboutProcess.description}
          </p>
        </div>

        <div className="relative mt-[clamp(3rem,6vw,5rem)]">
          <div aria-hidden className="absolute left-0 right-0 top-[0.55rem] hidden h-px bg-black/10 lg:block">
            <div
              data-process-line
              className="h-full origin-left bg-[linear-gradient(90deg,#0060e0_0%,#0090fc_32%,#00c89a_68%,#4ede90_100%)]"
            />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {sequence.map((step) => {
              const tone = tones[step.tone];
              return (
                <li key={step.number} data-about-step className="relative">
                  <span
                    aria-hidden
                    className="relative z-[1] block size-[1.1rem] rounded-full border-[3px] border-[#fbfdfe]"
                    style={{ backgroundColor: tone.dot, boxShadow: `0 0 0 1px ${tone.dot}33, 0 6px 16px -6px ${tone.dot}` }}
                  />
                  <p className="mt-5 font-mono text-[0.8rem] text-black/40">{step.number}</p>
                  <h3
                    className="mt-1.5 font-medium leading-[1.1] tracking-[-0.035em]"
                    style={{ fontSize: "clamp(1.4rem, 1.9vw, 1.8rem)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[19rem] text-[1rem] leading-[1.55] text-[#333]">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const projects = publicProjects.filter((project) => project.preview ?? project.screenshots?.cover).slice(0, 3);
  if (!projects.length) return null;
  return (
    <section aria-label="Recent work" className="bg-white text-[#111]">
      <div className="mx-auto w-[min(92vw,1240px)] py-[clamp(4.5rem,9vw,8rem)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <Heading top={aboutWork.titleTop} accent={aboutWork.titleAccent} />
          <div className="flex flex-col items-start gap-3 pb-[0.4em] md:items-end">
            <p className="max-w-[22rem] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-[1.5] md:text-right">
              {aboutWork.description}
            </p>
            <a
              href="/works"
              className="group inline-flex items-center gap-1.5 text-[1rem] font-medium text-[#111] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
            >
              See all work
              <ArrowUpRight className={cn("size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", ease)} />
            </a>
          </div>
        </div>
        <ul className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const image = project.preview ?? project.screenshots?.cover;
            return (
              <li key={project.id}>
                <article className="work-card group">
                  <div className="work-card-inner p-2.5">
                    <a href={`/works/${projectSlug(project.title)}`} className="relative block overflow-hidden rounded-[16px] bg-[#f4f4f4]">
                      {image ? (
                        <img
                          src={image.src}
                          alt={image.alt || project.title}
                          width={image.width ?? 960}
                          height={image.height ?? 600}
                          loading="lazy"
                          className={`aspect-[16/10] w-full object-cover transition-[filter,transform] duration-500 ${ease} group-hover:scale-[1.05] group-hover:blur-[10px]`}
                        />
                      ) : null}
                      <span
                        className={`pointer-events-none absolute inset-0 grid place-items-center bg-black/10 text-[clamp(1.35rem,2vw,1.75rem)] italic tracking-[-0.03em] text-white opacity-0 transition-opacity duration-500 ${ease} group-hover:opacity-100`}
                        style={{ fontFamily: serif }}
                      >
                        View Project
                      </span>
                    </a>
                    <div className="px-1 pb-1 pt-4">
                      <p className="text-[1.2rem] font-medium tracking-[-0.03em]">{project.title}</p>
                      <p className="mt-0.5 text-[0.88rem] text-black/45">{project.category}</p>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Build() {
  return (
    <section aria-label="What we build" className="bg-white text-[#111]">
      <div className="mx-auto grid w-[min(92vw,1240px)] gap-[clamp(2.5rem,5vw,5rem)] py-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <div>
          <Heading top={aboutBuild.titleTop} accent={aboutBuild.titleAccent} />
          <p className="mt-[clamp(1.25rem,2vw,1.75rem)] max-w-[28rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-[1.55] text-[#333]">
            {aboutBuild.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {aboutBuild.stack.map((tool) => (
              <li
                key={tool}
                className="flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-2 text-[0.9rem] font-medium shadow-[0_8px_20px_-16px_rgba(20,20,40,0.4)]"
              >
                <TechMark name={tool} className="size-4 shrink-0" />
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <ul className="border-b border-black/10">
          {listedServicePages.map((service) => (
            <li key={service.slug} className="border-t border-black/10">
              <a href={service.path} className="group relative flex items-center justify-between gap-6 py-[clamp(1rem,1.6vw,1.35rem)]">
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-x-[-0.75rem] inset-y-1 origin-left scale-x-0 rounded-[12px] bg-black/[0.035] transition-transform duration-700 group-hover:scale-x-100",
                    ease,
                  )}
                />
                <span
                  className={cn("relative font-medium tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2", ease)}
                  style={{ fontSize: "clamp(1.2rem, 1.7vw, 1.6rem)" }}
                >
                  {service.title}
                </span>
                <ArrowUpRight
                  className={cn(
                    "relative size-5 shrink-0 text-black/35 transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00a884]",
                    ease,
                  )}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section aria-labelledby="about-cta" className="bg-white px-[clamp(0.5rem,1.1vw,1rem)] pb-[clamp(0.5rem,1.1vw,1rem)]">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#fbfdfe] px-5 py-[clamp(4.5rem,10vw,8.5rem)] text-center text-[#111]">
        <IntroBackdrop />
        <h2
          id="about-cta"
          className="font-medium leading-[0.95] tracking-[-0.055em]"
          style={{ fontSize: "clamp(3rem, 8.5vw, 8rem)" }}
        >
          <TextFx as="span" fx="photon" className="block">
            {aboutCta.titleTop}
          </TextFx>
          <TextFx as="span" fx="photon" className="block">
            <em className={`inline-block ${logoItalicClass}`} style={{ fontFamily: serif }}>
              {aboutCta.titleAccent}
            </em>
          </TextFx>
        </h2>
        <p className="mx-auto mt-[clamp(1.1rem,2vw,1.6rem)] max-w-[32rem] text-[clamp(1.02rem,1.4vw,1.22rem)] leading-[1.5] text-black/60">
          {aboutCta.text}
        </p>
        <div className="mt-[clamp(1.75rem,3vw,2.5rem)] flex flex-col items-center gap-4">
          <BloomCta />
          <a href={`mailto:${contact.email}`} className="text-[0.98rem] text-black/55 underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#111]">
            or write to {contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function AboutView() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to("[data-about-title]", {
        y: () => (window.innerWidth < 768 ? 24 : 120),
        ease: "none",
        scrollTrigger: { trigger: "[data-about-hero]", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });

      gsap.fromTo(
        "[data-about-photo]",
        { clipPath: "inset(7% 9% 7% 9% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          ease: "none",
          scrollTrigger: { trigger: "[data-about-photo]", start: "top 92%", end: "top 30%", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-about-photo-img]",
        { scale: 1.14 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-about-photo]", start: "top 92%", end: "bottom top", scrub: true } },
      );
      gsap.fromTo(
        "[data-about-tag]",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "back.out(2)",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-about-photo]", start: "top 45%", once: true },
        },
      );

      gsap.fromTo(
        "[data-story-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-about-story]", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );

      const reveal = (selector: string, trigger: string, stagger = 0.08) =>
        gsap.fromTo(
          selector,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger,
            scrollTrigger: { trigger, start: "top 85%", once: true },
          },
        );
      reveal("[data-about-fact]", "[data-about-fact]", 0.1);
      reveal("[data-about-value]", "[data-about-value]", 0.07);
      reveal("[data-about-step]", "[data-about-process] ol", 0.12);

      gsap.fromTo(
        "[data-process-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-about-process] ol", start: "top 80%", end: "bottom 55%", scrub: true },
        },
      );
    }, node);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} style={{ fontFamily: jost }}>
      <Hero />
      <Story />
      <Facts />
      <Values />
      <Process />
      <Work />
      <Build />
      <Cta />
    </div>
  );
}
