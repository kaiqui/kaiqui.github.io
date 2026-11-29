/**
 * Inline backdrop blur for glass elements. Kept out of the stylesheet because
 * the CSS build strips the -webkit- prefix, and Safari on iOS 17 and older
 * only understands -webkit-backdrop-filter.
 */
export const GLASS_BLUR = "-webkit-backdrop-filter: blur(22px) saturate(1.9); backdrop-filter: blur(22px) saturate(1.9)";
