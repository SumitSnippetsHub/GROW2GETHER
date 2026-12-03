"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCw } from "lucide-react";
import { publicTestimonials as testimonials, testimonialsIntro } from "@/data/testimonials";
import { useCanPin } from "@/hooks/use-can-pin";
import { logoItalicClass } from "@/lib/brand";
import { prefersReducedMotion } from "@/lib/motion";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

const jost = "var(--font-jost), ui-sans-serif, system-ui, sans-serif";
const serif = "var(--font-instrument), Georgia, 'Times New Roman', serif";

const faces = [
  "#d7f6ea",
  "#d4ebff",
  "#c5f1e4",
  "#e7e3ff",
  "#ffe8d4",
  "#d9f4f0",
  "#cfe4ff",
];

const SIDE = "4.5vw";

const pairSpots = [
  [
    { side: "left" as const, top: "16%", rotate: -7 },
    { side: "right" as const, top: "22%", rotate: 8 },
  ],
  [
    { side: "left" as const, top: "28%", rotate: -5 },
    { side: "right" as const, top: "14%", rotate: 6 },
  ],
  [
    { side: "left" as const, top: "14%", rotate: 6 },
    { side: "right" as const, top: "30%", rotate: -6 },
  ],
  [
    { side: "left" as const, top: "20%", rotate: -6 },
    { side: "right" as const, top: "24%", rotate: 7 },
  ],
];

function splitTitle(title: string) {
  const match = /^(.*)\s+(say\.?)$/i.exec(title.trim());
  if (!match?.[1] || !match[2]) return { top: title, bottom: "" };
  return { top: match[1], bottom: match[2] };
}

function splitRole(role: string) {
  const [name, ...rest] = role.split(" · ");
  return { name: name ?? role, company: rest.join(" · ") };
}

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 64" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M33.2 64H0L18.6 0h27.2L33.2 64Zm37.2 0H37.2L55.8 0h27.2L70.4 64Z"
      />
    </svg>
  );
}

function ReviewCard({
  item,
  index,
  open,
  onToggle,
  className,
}: {
  item: Testimonial;
  index: number;
  open: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const { name, company } = splitRole(item.role);
  const fill = faces[index % faces.length] ?? faces[0]!;

  return (
    <article className={cn("review-card h-full w-full", className)} data-open={open || undefined}>
      <button
        type="button"
        className="review-card-inner block h-full w-full text-left"
        aria-expanded={open}
        aria-label={`${open ? "Hide" : "Read"} review from ${name}`}
        onClick={onToggle}
      >
        <div className="review-card-face overflow-hidden rounded-[22px] border border-black/[0.06] bg-white p-2.5 shadow-[0_18px_40px_-24px_rgba(20,30,60,0.35)]">
          <div
            className="relative grid aspect-[1.02] place-items-center overflow-hidden rounded-[16px]"
            style={{ background: fill }}
          >
            <QuoteMark className="w-[38%] text-[#111]" />
          </div>
          <div className="flex items-end justify-between gap-3 px-1.5 pb-1 pt-3">
            <div className="min-w-0">
              <p className="truncate text-[1.02rem] font-semibold tracking-[-0.02em] text-[#111]">{name}</p>
              {company ? <p className="mt-0.5 truncate text-[0.82rem] text-black/50">{company}</p> : null}
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 pb-0.5 text-[0.72rem] font-medium text-black/40">
              Turn over
              <RotateCw className="size-3" strokeWidth={2.2} />
            </span>
          </div>
        </div>

        <div className="review-card-face review-card-back flex h-full flex-col overflow-hidden rounded-[22px] bg-[#111] px-7 py-8 text-white shadow-[0_24px_50px_-22px_rgba(0,0,0,0.55)]">
          <blockquote
            className="flex flex-1 items-center text-[clamp(1.5rem,2.05vw,2.05rem)] font-bold leading-[1.28] tracking-[-0.035em]"
            style={{ fontFamily: jost }}
          >
            “{item.quote}”
          </blockquote>
          <p className="mt-6 text-[1rem] font-semibold tracking-[-0.02em] text-white/70">{item.role}</p>
        </div>
      </button>
    </article>
  );
}

export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const pin = useCanPin(1024);
  const { top, bottom } = splitTitle(testimonialsIntro.title);
  const [open, setOpen] = useState<string | null>(null);
  const hoverFlip = useRef(false);
  const pairCount = Math.ceil(testimonials.length / 2);

  useEffect(() => {
    hoverFlip.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  useEffect(() => {
    const el = stage.current;
    const ring = lens.current;
    if (!el || !ring) return;
    const move = (event: PointerEvent) => {
      ring.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [pin]);

  useEffect(() => {
    if (!root.current || !pin) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = Array.from(root.current.querySelectorAll<HTMLElement>("[data-review-card]"));
    const ctx = gsap.context(() => {
      gsap.set(cards, { y: "130vh", autoAlpha: 1 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });

      for (let pair = 0; pair < pairCount; pair += 1) {
        const els = cards.filter((card) => Number(card.dataset["pair"]) === pair);
        if (els.length === 0) continue;
        tl.fromTo(
          els,
          { y: "130vh" },
          { y: "-130vh", duration: 2.4, stagger: 0.08 },
          pair * 2.15,
        );
      }
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [pin, pairCount]);

  useEffect(() => {
    if (!root.current || pin || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-reviews-reveal]",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, [pin]);

  if (testimonials.length === 0) return null;

  const toggle = (id: string) => {
    if (hoverFlip.current) return;
    setOpen((current) => (current === id ? null : id));
  };

  const heading = (
    <div className="relative z-0 mx-auto text-center">
      <p className="text-[0.92rem] font-medium tracking-[0.18em] text-black/40 uppercase">{testimonialsIntro.eyebrow}</p>
      <h2
        id="testimonials-title"
        className="mt-4 font-semibold tracking-[-0.055em] text-[#c8c8c8]"
        style={{ fontSize: "clamp(2.6rem, 6.4vw, 6.4rem)", lineHeight: 0.92 }}
      >
        <span className="block whitespace-nowrap">{top}</span>
        {bottom ? (
          <span className={`mx-auto mt-[0.06em] block ${logoItalicClass}`} style={{ fontFamily: serif }}>
            {bottom}
          </span>
        ) : null}
      </h2>
      <p className="mt-5 text-[0.95rem] text-black/45">5 out of 5 stars</p>
    </div>
  );

  return (
    <section
      id="testimonials"
      ref={root}
      aria-labelledby="testimonials-title"
      className={cn("overflow-x-clip bg-white text-[#111]", pin ? "" : "py-[clamp(4.5rem,9vw,8rem)]")}
      style={{
        fontFamily: jost,
        ...(pin ? { height: `${Math.max(pairCount, 1) * 230 + 70}vh` } : {}),
      }}
    >
      <div
        ref={stage}
        className={cn(
          "review-stage relative",
          pin ? "sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden pt-20" : "mx-auto w-[min(92vw,1180px)]",
        )}
      >
        {pin ? <span ref={lens} className="review-lens" aria-hidden /> : null}
        {heading}

        {pin ? (
          <ul className="pointer-events-none absolute inset-0">
            {testimonials.map((item, index) => {
              const pair = Math.floor(index / 2);
              const slot = index % 2;
              const spots = pairSpots[pair % pairSpots.length]!;
              const spot = spots[slot] ?? spots[0]!;
              return (
                <li
                  key={item.role}
                  data-review-card
                  data-pair={pair}
                  className="pointer-events-auto absolute z-10 w-[clamp(22rem,25vw,28rem)] hover:z-30"
                  style={{
                    top: spot.top,
                    ...(spot.side === "left" ? { left: SIDE } : { right: SIDE }),
                  }}
                >
                  <div className="h-[clamp(27.5rem,32vw,34rem)]" style={{ transform: `rotate(${spot.rotate}deg)` }}>
                    <ReviewCard
                      item={item}
                      index={index}
                      open={open === item.role}
                      onToggle={() => toggle(item.role)}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2" data-reviews-reveal>
            {testimonials.map((item, index) => (
              <li
                key={item.role}
                className="mx-auto w-full max-w-[26rem]"
                style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}
              >
                <div className="h-[32rem]">
                  <ReviewCard
                    item={item}
                    index={index}
                    open={open === item.role}
                    onToggle={() => toggle(item.role)}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
