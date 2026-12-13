"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { contact } from "@/data/contact";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { cn } from "@/lib/utils";
import { useBooking } from "@/components/booking/BookingProvider";
import { track } from "@/lib/analytics";

function sectionId(href: string) {
  if (href === "/") return "home";
  const hash = href.split("#")[1];
  return hash || href.replace(/^\//, "");
}

function Logo({ className }: { className?: string }) {
  return (
    <img
      src={site.logo.src}
      alt=""
      width={site.logo.width}
      height={site.logo.height}
      className={cn("w-auto", className)}
    />
  );
}

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const { scrollTo } = useSmoothScroll();
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const booking = useBooking();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const update = () => {
      if (open) {
        setCompact(false);
        return;
      }
      if (pathname === "/") {
        const hero = document.getElementById("hero-title")?.closest("section");
        if (hero) {
          setCompact(hero.getBoundingClientRect().bottom < 88);
          return;
        }
      }
      setCompact(window.scrollY > 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [open, pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.split("/").filter(Boolean)[0] ?? null);
      return;
    }
    setActive("home");
    const ids = site.nav.filter((l) => l.href !== "/").map((l) => sectionId(l.href));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onTop = () => window.scrollY < 200 && setActive("home");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) toggleRef.current?.focus({ preventScroll: true });
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const root = menuRef.current;
    const focusables = root?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && focusables && focusables.length) {
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    const hash = href.startsWith("#") ? href : href.startsWith("/#") ? `#${href.split("#")[1]}` : null;
    if (!hash || pathname !== "/") {
      setOpen(false);
      return;
    }
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollTo(document.querySelector(hash) ? hash : 0), open ? 300 : 0);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-3 z-50 px-3 transition-[padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:top-[1.1rem]",
          compact && "sm:px-6",
        )}
        style={{ fontFamily: "var(--font-jost), ui-sans-serif, system-ui, sans-serif" }}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "nav-glass mx-auto flex w-full items-center justify-between py-[0.45rem] pl-4 pr-[0.45rem] transition-[max-width,width,border-radius,padding,gap,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            compact
              ? "max-w-[min(94vw,51rem)] gap-5 rounded-full pl-5 pr-2 shadow-[0_16px_40px_-22px_rgba(20,20,40,0.35)] sm:pl-5"
              : "max-w-[1240px] gap-3 rounded-[18px] sm:w-[84.5vw] sm:pl-6",
          )}
          style={{
            WebkitBackdropFilter: "blur(22px) saturate(180%)",
            backdropFilter: "blur(22px) saturate(180%)",
          }}
        >
          <a
            href="/"
            onClick={pathname === "/" ? go("#top") : undefined}
            aria-label={`${site.name} home`}
            className="flex shrink-0 items-center gap-1 text-black"
          >
            <Logo className={cn("w-auto transition-[height] duration-700", compact ? "h-8" : "h-8 sm:h-9")} />
          </a>

          <ul
            className={cn(
              "hidden min-w-0 items-center justify-center xl:flex",
              compact ? "gap-x-[1.15rem]" : "flex-1 gap-x-5 2xl:gap-x-7",
            )}
          >
            {site.nav.map((l) => {
              const id = sectionId(l.href);
              return (
                <li key={l.href} className="shrink-0">
                  <a
                    href={l.href}
                    onClick={l.href === "/" && pathname === "/" ? go("#top") : go(l.href)}
                    aria-current={active === id ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap font-medium tracking-[-0.01em] text-black transition-colors hover:text-black/55",
                      "text-[13.5px]",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => booking?.openBooking()}
              className={cn(
                "hidden items-center font-medium text-white transition-[background-color,padding,gap,border-radius] duration-500 hover:bg-black sm:inline-flex",
                compact
                  ? "gap-3 rounded-full bg-[#111] py-[0.6rem] pl-4 pr-3 text-[13px]"
                  : "gap-9 rounded-[10px] bg-[#111] py-[0.7rem] pl-4 pr-3.5 text-[13px]",
              )}
            >
              {site.primaryCta.label}
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </button>
            <button
              ref={toggleRef}
              type="button"
              suppressHydrationWarning
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-white/50 bg-white/50 text-black xl:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-0 z-[70] flex flex-col bg-white px-6 pb-10 pt-6 transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] xl:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center">
            <Logo className="h-8" />
          </span>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            className="grid size-11 place-items-center rounded-full border border-black/10"
          >
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-14 flex flex-1 flex-col gap-2">
          {site.nav.map((l, i) => (
            <li
              key={l.href}
              className={cn(
                "transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
            >
              <a
                href={l.href}
                onClick={l.href === "/" && pathname === "/" ? go("#top") : go(l.href)}
                aria-current={active === sectionId(l.href) ? "page" : undefined}
                tabIndex={open ? 0 : -1}
                className="display block py-1 text-[clamp(2.5rem,11vw,4rem)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-end justify-end gap-4 text-sm text-black/70">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              booking?.openBooking();
            }}
            tabIndex={open ? 0 : -1}
            className="rounded-full bg-black px-5 py-3 font-medium text-white"
          >
            {site.primaryCta.label}
          </button>
        </div>
        <a
          href={`mailto:${contact.email}`}
          onClick={() => track("email_click", { location: "nav" })}
          tabIndex={open ? 0 : -1}
          className="mt-4 text-sm text-black/60 transition-colors hover:text-black"
        >
          {contact.email}
        </a>
      </div>
    </>
  );
}
