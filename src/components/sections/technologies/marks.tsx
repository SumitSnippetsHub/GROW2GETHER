import type { ReactNode } from "react";
import type { SimpleIcon } from "simple-icons";
import {
  siAstro,
  siClaude,
  siClaudecode,
  siCloudinary,
  siExpress,
  siFramer,
  siGit,
  siGoogleanalytics,
  siGooglemaps,
  siGooglesheets,
  siJavascript,
  siLucide,
  siMake,
  siMongodb,
  siMongoose,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siRailway,
  siRazorpay,
  siReact,
  siRedux,
  siResend,
  siSharp,
  siShopify,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siVercel,
  siVite,
  siWhatsapp,
  siZod,
} from "simple-icons";

import type { CapabilityIcon, StackName } from "@/data/technologies";
import { cn } from "@/lib/utils";

function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string | undefined }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("shrink-0", className)}>
      <path fill={`#${icon.hex}`} d={icon.path} />
    </svg>
  );
}

function Mark({
  className,
  children,
  viewBox = "0 0 24 24",
}: {
  className?: string | undefined;
  children: ReactNode;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} aria-hidden className={cn("shrink-0", className)}>
      {children}
    </svg>
  );
}

const capabilityPaths: Record<CapabilityIcon, ReactNode> = {
  puzzle: (
    <path d="M9.2 3.2c.9 0 1.6.7 1.6 1.6V6h2.4V4.8c0-.9.7-1.6 1.6-1.6s1.6.7 1.6 1.6V6H18c.9 0 1.6.7 1.6 1.6v1.8h-1.2c-.9 0-1.6.7-1.6 1.6s.7 1.6 1.6 1.6h1.2v1.8c0 .9-.7 1.6-1.6 1.6h-1.6v1.2c0 .9-.7 1.6-1.6 1.6s-1.6-.7-1.6-1.6V16H10.8v1.2c0 .9-.7 1.6-1.6 1.6s-1.6-.7-1.6-1.6V16H6c-.9 0-1.6-.7-1.6-1.6v-1.8h1.2c.9 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6H4.4V7.6C4.4 6.7 5.1 6 6 6h1.6V4.8c0-.9.7-1.6 1.6-1.6Z" />
  ),
  bolt: <path d="M13.6 2 6.2 13.2h5.1L9.4 22 17.8 10.4h-5.2L13.6 2Z" />,
  plane: <path d="M21 3 3 10.53l7.53 3 2.97 7.5L21 3Z" />,
  rocket: (
    <path d="M12.4 2.2c2.8 1.2 5.6 4.4 6.4 7.8-1.5.4-3.2.3-4.6-.4.1-1.1-.2-2.2-.9-3.1-.8.8-1.2 1.9-1.2 3.1-1.5-.2-3-.8-4.2-1.8 1.2-2.8 2.8-4.8 4.5-5.6Zm-1.7 8.4c1.3.4 2.6.5 3.9.3.2 1.5 0 3.1-.7 4.5l-1.6 2.4-1.7-1.1c-1.2-1.5-1.7-3.5-1.3-5.4.4-.3.9-.5 1.4-.7Zm-3.4 5.1 1.6 1.1-.9 2.6c-.7.2-1.6.1-2.3-.3-.4-.8-.4-1.8 0-2.6l1.6-.8Zm8.2.4 1.6.8c.5.8.5 1.8 0 2.6-.7.4-1.6.5-2.3.3l-.9-2.6 1.6-1.1Z" />
  ),
  wrench: (
    <path d="M20.2 7.4a5.2 5.2 0 0 1-7.1 4.8l-6.6 6.6a2 2 0 0 1-2.9-2.8l.1-.1 6.6-6.6a5.2 5.2 0 0 1 7.4-4.4l-2.4 2.4 2.3 2.3 2.6-2.2Z" />
  ),
};

/** Official Microsoft four-square mark (not in Simple Icons). */
function MicrosoftMark({ className }: { className?: string | undefined }) {
  return (
    <Mark className={className}>
      <rect x="1.2" y="1.2" width="9.8" height="9.8" fill="#F25022" />
      <rect x="13" y="1.2" width="9.8" height="9.8" fill="#7FBA00" />
      <rect x="1.2" y="13" width="9.8" height="9.8" fill="#00A4EF" />
      <rect x="13" y="13" width="9.8" height="9.8" fill="#FFB900" />
    </Mark>
  );
}

const stackIcons: Record<StackName, SimpleIcon | "microsoft"> = {
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Git: siGit,
  Astro: siAstro,
  Shopify: siShopify,
  Stripe: siStripe,
  Supabase: siSupabase,
  Vercel: siVercel,
  n8n: siN8n,
  Make: siMake,
  "Microsoft 365": "microsoft",
  Sheets: siGooglesheets,
};

const extraIcons: Record<string, SimpleIcon> = {
  MongoDB: siMongodb,
  Express: siExpress,
  Razorpay: siRazorpay,
  Tailwind: siTailwindcss,
  Vite: siVite,
  Cloudinary: siCloudinary,
  Railway: siRailway,
  Redux: siRedux,
  "Redux Toolkit": siRedux,
  Sharp: siSharp,
  GridFS: siMongodb,
  Resend: siResend,
  Zod: siZod,
  "Framer Motion": siFramer,
  Motion: siFramer,
  WhatsApp: siWhatsapp,
  Mongoose: siMongoose,
  "TanStack Start": siTanstack,
  "TanStack Router": siTanstack,
  "Google Maps": siGooglemaps,
  Lucide: siLucide,
  "Claude Code": siClaudecode,
  Claude: siClaude,
  Analytics: siGoogleanalytics,
};

const customMarks: Record<string, ReactNode> = {
  Codex: (
    <>
      <circle cx="12" cy="12" r="11" fill="#5b63f6" />
      <path
        d="M8.2 6.4c2.2-1.6 5.4-1.6 7.6 0 2.2 1.6 3.2 4.5 2.4 7.1-.8 2.6-3.3 4.4-6.2 4.4s-5.4-1.8-6.2-4.4c-.8-2.6.2-5.5 2.4-7.1Z"
        fill="#8f97ff"
        opacity=".55"
      />
      <path d="m8.3 9.6 2.6 2.4-2.6 2.4" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.6 15h3.4" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
    </>
  ),
  NextAuth: (
    <>
      <circle cx="12" cy="12" r="11" fill="#888" />
      <path
        fill="#fff"
        d="M12 6.2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Zm0 7.6c2.6 0 5.6 1.3 5.6 2.8V18H6.4v-1.4c0-1.5 3-2.8 5.6-2.8Z"
      />
    </>
  ),
  pdfkit: (
    <>
      <path fill="#E11D48" d="M14.5 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5L14.5 2Z" />
      <path fill="#F87171" d="M14.5 2v4A1.5 1.5 0 0 0 16 7.5h4L14.5 2Z" />
      <path
        fill="#fff"
        d="M8.2 13.2h1.7c1.2 0 1.9.6 1.9 1.6 0 1-.7 1.6-1.9 1.6H8.2v-3.2Zm1.1 2.3h.5c.5 0 .8-.3.8-.7 0-.4-.3-.7-.8-.7h-.5v1.4Zm3.1-2.3h1.9c1.6 0 2.5.8 2.5 2.1s-.9 2.1-2.5 2.1h-1.9v-4.2Zm1.1 3.2h.7c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-.7v2.2Z"
      />
    </>
  ),
  Recharts: (
    <>
      <rect x="4" y="13" width="3.2" height="7" rx="0.6" fill="#8884d8" />
      <rect x="10.4" y="8" width="3.2" height="12" rx="0.6" fill="#82ca9d" />
      <rect x="16.8" y="4" width="3.2" height="16" rx="0.6" fill="#8884d8" />
    </>
  ),
};

function renderBrand(name: string, className?: string) {
  if (name === "Microsoft 365") return <MicrosoftMark className={className} />;
  const stack = stackIcons[name as StackName];
  if (stack && stack !== "microsoft") return <BrandIcon icon={stack} className={className} />;
  const extra = extraIcons[name];
  if (extra) return <BrandIcon icon={extra} className={className} />;
  const custom = customMarks[name];
  if (custom) return <Mark className={className}>{custom}</Mark>;
  return null;
}

export const techIconNames = [
  ...Object.keys(stackIcons),
  ...Object.keys(extraIcons),
  ...Object.keys(customMarks),
].sort((a, b) => b.length - a.length);

export function CapabilityMark({ name, className }: { name: CapabilityIcon; className?: string }) {
  return <Mark className={cn("fill-current", className)}>{capabilityPaths[name]}</Mark>;
}

export function StackMark({ name, className }: { name: StackName; className?: string }) {
  return renderBrand(name, className);
}

export function TechMark({ name, className }: { name: string; className?: string }) {
  return renderBrand(name, className);
}

export function hasTechIcon(name: string) {
  return name in stackIcons || name in extraIcons || name in customMarks;
}
