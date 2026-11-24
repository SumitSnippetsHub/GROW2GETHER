/**
 * Sampled from public/brand/grow2gether-logo.png:
 * left figure blue (#0060e0 / #0090fc) → wordmark 2 teal (#00c89a) → right figure mint (#4ede90).
 */
export const logoGradient =
  "linear-gradient(92deg, #0060e0 0%, #0090fc 32%, #00c89a 68%, #4ede90 100%)";

export const logoGradientClass =
  "bg-[linear-gradient(92deg,#0060e0_0%,#0090fc_32%,#00c89a_68%,#4ede90_100%)] bg-clip-text text-transparent";

/** Display italics: same logo gradient as the intro, sized to the text so the full range shows. */
export const logoItalicClass = `${logoGradientClass} w-max max-w-full pr-[0.05em] font-normal italic tracking-[-0.03em]`;
