/**
 * Template registry — re-exports every template's seed data.
 * Import this in admin tooling / seed scripts to upsert all templates at once.
 */
export { LUMORA_TEMPLATE } from "./lumora/seed";
export { LUMORA_STRUCTURE } from "./lumora/structure";
export { LUMORA_HTML_SHELL, buildServiceCard } from "./lumora/htmlShell";

import lumoraTemplates from "./lumora/seed";

/** Flat array of all available templates, ordered by insertion preference. */
export const ALL_TEMPLATES = [...lumoraTemplates];

export default ALL_TEMPLATES;
