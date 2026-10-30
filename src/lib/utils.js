import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * True when this document is framed by another origin.
 *
 * Must NOT be evaluated at module scope: `window` is undefined during
 * server/prerender evaluation, which would throw at import time and take
 * down every module that imports `cn`. Read it through a function instead.
 */
export function isIframe() {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    // Cross-origin access to window.top throws — that is still framed.
    return true;
  }
}
