"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IntroBackdrop } from "@/components/motion/IntroBackdrop";
import { intro } from "@/data/intro";
import { logoGradientClass } from "@/lib/brand";
import { prefersReducedMotion } from "@/lib/motion";

const jost = "var(--font-jost), ui-sans-serif, system-ui, sans-serif";
const serif = "var(--font-instrument), Georgia, 'Times New Roman', serif";

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const brandMark = `${logoGradientClass} pr-[0.03em] tracking-[-0.01em]`;

function withBrandMarks(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={index} className={brandMark} style={{ fontFamily: serif }}>
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    ),
  );
}

function NameTag({ label, className }: { label: string; className: string }) {
  return (
    <span className={`name-tag-float pointer-events-none absolute z-10 block ${className}`}>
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

export function Intro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-intro-reveal]",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={root}
      aria-label="About grow2gether"
      className="relative isolate overflow-hidden bg-[#fbfdfe] text-[#111]"
      style={{ fontFamily: jost }}
    >
      <IntroBackdrop />
      <div className="grid items-center gap-y-10 px-[3.4vw] py-[clamp(4rem,9vw,8.5rem)] max-md:px-5 md:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] md:gap-x-[7vw]">
        <div data-intro-reveal className="group relative">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] bg-[#1b1f2e] shadow-[0_30px_60px_-28px_rgba(20,20,40,0.45),0_10px_24px_-14px_rgba(20,20,40,0.25)]">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 768px) 38vw, 100vw"
              className={`origin-center object-cover object-[center_28%] transition-transform duration-700 ${ease} will-change-transform group-hover:scale-[1.04]`}
            />
          </div>
          {intro.people.map((person) => (
            <NameTag key={person.label} label={person.label} className={person.className} />
          ))}
        </div>

        <div
          data-intro-reveal
          className="w-full min-w-0 tracking-[-0.025em]"
          style={{ fontSize: "clamp(1.5rem, 2.75vw, 2.75rem)", lineHeight: 1.2 }}
        >
          <h2 className="font-normal tracking-[-0.03em]">
            {intro.headingBefore}
            <em className={`${brandMark} text-[1.06em]`} style={{ fontFamily: serif }}>
              {intro.headingAccent}
            </em>
            {intro.headingAfter}
          </h2>
          <div className="mt-[0.55em] space-y-[0.55em]">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{withBrandMarks(paragraph)}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
