import type { ReactNode } from "react";
import { TextFx } from "@/components/motion/TextFx";
import { hasTechIcon, TechMark, techIconNames } from "@/components/sections/technologies/marks";
import { logoItalicClass } from "@/lib/brand";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const techNamePattern = new RegExp(`\\b(${techIconNames.map(escapeRegExp).join("|")})\\b`);

export function TechChip({ name, className }: { name: string; className?: string }) {
  if (!hasTechIcon(name)) return name;
  return (
    <span className={cn("inline-flex items-center gap-[0.35em] whitespace-nowrap align-middle", className)}>
      <TechMark name={name} className="size-[1.15em]" />
      <span>{name}</span>
    </span>
  );
}

export function withTechIcons(text: string): ReactNode {
  const parts = text.split(techNamePattern);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (hasTechIcon(part) ? <TechChip key={`${part}-${i}`} name={part} /> : part));
}

export const jost = "var(--font-jost), ui-sans-serif, system-ui, sans-serif";
export const serif = "var(--font-instrument), Georgia, 'Times New Roman', serif";
export const mono = "var(--font-jetbrains), ui-monospace, monospace";
export const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

export const grid = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)",
  backgroundSize: "72px 72px",
};

export { logoItalicClass };

export const pageWash =
  "linear-gradient(180deg, rgba(214,236,255,0.7) 0%, rgba(226,252,244,0.55) 16%, rgba(255,255,255,0.92) 28%, rgba(239,232,255,0.5) 46%, rgba(255,244,234,0.55) 64%, rgba(226,252,244,0.45) 82%, #ffffff 100%)";

export const sectionWashes = [
  "bg-[linear-gradient(180deg,rgba(219,236,255,0.62)_0%,rgba(255,255,255,0.28)_100%)]",
  "bg-[linear-gradient(180deg,rgba(226,252,244,0.55)_0%,rgba(255,255,255,0.28)_100%)]",
  "bg-[linear-gradient(180deg,rgba(239,232,255,0.55)_0%,rgba(255,255,255,0.28)_100%)]",
  "bg-[linear-gradient(180deg,rgba(255,244,234,0.62)_0%,rgba(255,255,255,0.28)_100%)]",
];

export const tones = [
  {
    border: "linear-gradient(135deg,#e4e1f3 0%,#ecebf1 45%,#d9d0fb 80%,#cfc4fb 100%)",
    wash: "linear-gradient(160deg,#fbfaff 0%,#ffffff 45%,#fbf9ff 100%)",
  },
  {
    border: "linear-gradient(135deg,#eeeaf0 0%,#f2e9e4 45%,#f7d9c6 85%,#e9dcef 100%)",
    wash: "linear-gradient(160deg,#ffffff 0%,#fffdfb 50%,#fbf9ff 100%)",
  },
  {
    border: "linear-gradient(135deg,#cfe9ea 0%,#e6eef1 40%,#eae7f5 75%,#d8d2f7 100%)",
    wash: "linear-gradient(160deg,#f8fdfd 0%,#ffffff 45%,#fbfaff 100%)",
  },
  {
    border: "linear-gradient(135deg,#ecebf2 0%,#f0e8f1 45%,#ecd3ec 80%,#f6dccb 100%)",
    wash: "linear-gradient(160deg,#ffffff 0%,#fffcfe 50%,#fdf9fb 100%)",
  },
];

export function StudyWrap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-[3.4vw] lg:w-[84.5vw] lg:max-w-[1240px] lg:px-0", className)}>
      {children}
    </div>
  );
}

export function StudyHeading({
  kicker,
  title,
  italic,
}: {
  kicker?: string;
  title: string;
  italic?: string;
}) {
  return (
    <header className="max-w-[36rem]">
      {kicker ? (
        <p className="text-[0.85rem] font-medium uppercase tracking-[0.14em] text-[#777]" style={{ fontFamily: mono }}>
          {kicker}
        </p>
      ) : null}
      <h2
        className="mt-3 font-medium tracking-[-0.04em]"
        style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", lineHeight: 0.98 }}
      >
        <TextFx as="span" fx="photon" className="block">
          {title}
        </TextFx>
        {italic ? (
          <TextFx as="span" fx="photon" className={`mt-1 block ${logoItalicClass}`} style={{ fontFamily: serif }}>
            {italic}
          </TextFx>
        ) : null}
      </h2>
    </header>
  );
}

export function StudyShot({
  image,
  priority = false,
  className,
  figureClassName,
}: {
  image: ImageAsset;
  priority?: boolean;
  className?: string;
  figureClassName?: string;
}) {
  return (
    <figure className={figureClassName}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width ?? 1600}
        height={image.height ?? 900}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className={cn("w-full bg-[#f4f4f4] object-cover", className)}
      />
    </figure>
  );
}
