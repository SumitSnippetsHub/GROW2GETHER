"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";
import { createTextFx, type FxName, type TextFxEffect } from "@/lib/textFx";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/** Fired (bubbling) on a TextFx element once its text shows plainly. */
export const TEXT_FX_DONE = "textfx:done";

/**
 * Plays a WebGL character reveal when the block's top passes 80% of the
 * screen, again only after it has left the screen and come back, and on
 * click. `once` plays a single time and ignores scroll and clicks.
 */
export function TextFx({
  as = "p",
  fx,
  immediate = false,
  once = false,
  className,
  style,
  children,
}: {
  as?: Tag;
  fx: FxName;
  /** Play as soon as it is ready instead of waiting for scroll (above the fold). */
  immediate?: boolean;
  once?: boolean;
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
    if (prefersReducedMotion()) {
      markReady();
      markDone();
      return cleanAttributes;
    }
    gsap.registerPlugin(ScrollTrigger);

    let effect: TextFxEffect | null = null;
    let armed = true;
    let disposed = false;
    let resizeTimer = 0;
    let resizer: ResizeObserver | null = null;
    let approach: IntersectionObserver | null = null;
    const triggers: ScrollTrigger[] = [];

    const replay = () => {
      if (!effect) return;
      armed = false;
      root.removeAttribute("data-fx-done");
      effect.play(markDone);
    };
    const playIfArmed = () => {
      if (armed) replay();
    };
    const rearm = () => {
      armed = true;
      root.removeAttribute("data-fx-done");
      effect?.reset();
      effect?.sleep();
    };

    const fontsReady = "fonts" in document ? document.fonts.ready : Promise.resolve();
    void fontsReady.then(() => {
      if (disposed) return;
      try {
        effect = createTextFx(fx, root, body);
        markReady();

        if (immediate) {
          replay();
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
          const zone = ScrollTrigger.create({
            trigger: root,
            start: "top 80%",
            end: "bottom 35%",
            onEnter: playIfArmed,
            onEnterBack: playIfArmed,
          });
          const onScreen = ScrollTrigger.create({
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            onLeave: rearm,
            onLeaveBack: rearm,
          });
          triggers.push(zone, onScreen);
          if (!immediate) {
            if (zone.isActive) playIfArmed();
            else if (onScreen.isActive) {
              // already past its play zone but still on screen, as after a reload mid-page
              armed = false;
              effect.show();
              markDone();
            }
          }
          root.addEventListener("click", replay);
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
      root.removeEventListener("click", replay);
      effect?.kill();
      cleanAttributes();
    };
  }, [fx, immediate, once]);

  return createElement(
    as,
    { ref, className, style, "data-fx": fx },
    <span data-fx-body className="block">
      {children}
    </span>,
  );
}
