"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isIOS, prefersReducedMotion } from "@/lib/motion";
import { createTextFx, type FxName, type TextFxEffect } from "@/lib/textFx";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/** Fired (bubbling) on a TextFx element once its text shows plainly. */
export const TEXT_FX_DONE = "textfx:done";

/**
 * Plays a WebGL character reveal the first time the block's top passes 80%
 * of the screen. It does not play again on scroll-up; a refresh or a new
 * visit starts it over. `once` skips scroll entirely (hero).
 */
export function TextFx({
  as = "p",
  fx,
  immediate = false,
  once = false,
  skipIos = false,
  className,
  style,
  children,
}: {
  as?: Tag;
  fx: FxName;
  /** Play as soon as it is ready instead of waiting for scroll (above the fold). */
  immediate?: boolean;
  once?: boolean;
  /** Skip the WebGL reveal on iPhone/iPad; the plain text stays (hero on iOS). */
  skipIos?: boolean;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    const body = root?.querySelector<HTMLElement>("[data-fx-body]");
    if (!root || !body) return;
    const markReady = () => root.setAttribute("data-fx-ready", "");
    const markDone = () => {
      root.setAttribute("data-fx-done", "");
      root.dispatchEvent(new Event(TEXT_FX_DONE, { bubbles: true }));
    };
    const cleanAttributes = () => {
      root.removeAttribute("data-fx-ready");
      root.removeAttribute("data-fx-done");
    };
    if (prefersReducedMotion() || (skipIos && isIOS())) {
      markReady();
      markDone();
      return cleanAttributes;
    }
    gsap.registerPlugin(ScrollTrigger);

    let effect: TextFxEffect | null = null;
    let played = false;
    let disposed = false;
    let resizeTimer = 0;
    let resizer: ResizeObserver | null = null;
    let approach: IntersectionObserver | null = null;
    const triggers: ScrollTrigger[] = [];

    const playOnce = () => {
      if (!effect || played) return;
      played = true;
      effect.play(markDone);
    };
    const settle = () => {
      if (played) return;
      played = true;
      effect?.show();
      markDone();
    };

    const fontsReady = "fonts" in document ? document.fonts.ready : Promise.resolve();
    void fontsReady.then(() => {
      if (disposed) return;
      try {
        effect = createTextFx(fx, root, body);
        markReady();

        if (immediate) {
          playOnce();
        } else {
          // the texture is worked out while the block is still a screen away
          approach = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) effect?.prepare();
            },
            { rootMargin: "100% 0px 100% 0px" },
          );
          approach.observe(root);
        }

        if (!once) {
          const rect = root.getBoundingClientRect();
          const vh = window.innerHeight;
          if (rect.bottom < 0) settle();
          else if (rect.top < vh * 0.8) playOnce();
          else {
            triggers.push(
              ScrollTrigger.create({
                trigger: root,
                start: "top 80%",
                once: true,
                onEnter: playOnce,
              }),
            );
          }
        }

        resizer = new ResizeObserver(() => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => effect?.refresh(), 120);
        });
        resizer.observe(root);
      } catch {
        effect?.kill();
        effect = null;
        markReady();
        markDone();
      }
    });

    return () => {
      disposed = true;
      window.clearTimeout(resizeTimer);
      resizer?.disconnect();
      approach?.disconnect();
      triggers.forEach((trigger) => trigger.kill());
      effect?.kill();
      cleanAttributes();
    };
  }, [fx, immediate, once, skipIos]);

  return createElement(
    as,
    { ref, className, style, "data-fx": fx },
    <span data-fx-body className="block">
      {children}
    </span>,
  );
}
