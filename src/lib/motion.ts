const matches = (query: string) =>
  typeof window !== "undefined" && window.matchMedia(query).matches;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

export const prefersReducedMotion = () => matches(REDUCED_MOTION_QUERY);

export const isTouchDevice = () => matches(TOUCH_QUERY);

/** iPhone, iPad, iPod — including iPadOS that reports as Mac. */
export const isIOS = () => {
  if (typeof navigator === "undefined") return false;
  if (/iP(hone|od|ad)/.test(navigator.userAgent)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
};

/** Pinned and parallax scenes only run with a fine pointer, full motion, and enough width. */
export const canPin = (minWidth = 1024) =>
  !prefersReducedMotion() && !isTouchDevice() && matches(`(min-width: ${minWidth}px)`);
