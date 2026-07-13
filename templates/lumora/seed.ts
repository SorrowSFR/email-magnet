import { LUMORA_STRUCTURE } from "./structure";
import { LUMORA_HTML_SHELL } from "./htmlShell";

export const LUMORA_TEMPLATE = {
  slug: "lumora-dental",
  name: "Lumora Dental",
  vertical: "dental",
  description:
    "Premium dental / healthcare clinic template built on the Lumora design system. " +
    "Features a hero carousel, services grid, about section, CTA strip, and full footer. " +
    "Powered by the Webflow Sora design system; all assets served from /templates/lumora/assets/.",
  structure: LUMORA_STRUCTURE,
  htmlShell: LUMORA_HTML_SHELL,
  defaultPalette: {
    primary: "#24a3b1",
    primaryDeep: "#011f23",
    accent: "#24a3b1",
    font: "Sora",
  },
} as const;

export type LumoraTemplate = typeof LUMORA_TEMPLATE;

/** Default export: the full template registry for this package. */
export default [LUMORA_TEMPLATE];
