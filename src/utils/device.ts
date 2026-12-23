type CapableNavigator = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/** True when the browser can create a WebGL context. */
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Whether to render the 3D scenes. Phones and touch-only tablets, reduced-motion users,
 * data-saver mode, low-memory or low-core devices and browsers without WebGL get the 2D fallbacks.
 * Add ?3d=on or ?3d=off to the URL to force either mode.
 */
export function shouldRender3D(): boolean {
  if (typeof window === 'undefined') return false;

  const override = new URLSearchParams(window.location.search).get('3d');
  if (override === 'off') return false;
  if (override === 'on') return supportsWebGL();

  const nav = navigator as CapableNavigator;
  const media = (query: string) => window.matchMedia(query).matches;

  if (media('(prefers-reduced-motion: reduce)')) return false;
  if (media('(max-width: 767px)')) return false;
  if (media('(pointer: coarse)') && !media('(any-pointer: fine)')) return false;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency < 4) return false;
  return supportsWebGL();
}

/** Decided once per page load, so layouts and scenes agree. */
export const CAN_RENDER_3D: boolean = shouldRender3D();
