import type { TemplateStructure } from "@/lib/schemas";

/**
 * Slot definition for the Lumora Dental template.
 *
 * Keys map 1-to-1 with {{slotKey}} tokens in htmlShell.ts.
 * `image` slots are resolved from site.images; everything else comes from site.content.
 */
export const LUMORA_STRUCTURE: TemplateStructure = {
  slots: [
    {
      key: "businessName",
      label: "Business Name",
      type: "text",
      hint: "The clinic's display name, used in the nav, footer, and page title.",
      maxLen: 60,
    },
    {
      key: "heroHeadline",
      label: "Hero Headline",
      type: "text",
      hint: "Large H1 shown over the hero carousel. Keep it punchy (5–10 words).",
      maxLen: 120,
    },
    {
      key: "heroSubhead",
      label: "Hero Sub-headline",
      type: "text",
      hint: "One sentence below the headline describing your practice's USP.",
      maxLen: 220,
    },
    {
      key: "ctaUrl",
      label: "Booking / CTA URL",
      type: "text",
      hint: "Full URL for all 'Book Now' / 'Refer Now' buttons (e.g. Calendly link).",
      maxLen: 300,
    },
    {
      key: "ctaText",
      label: "CTA Button Label",
      type: "text",
      hint: "Label shown on the primary action buttons, e.g. 'Book Now'.",
      maxLen: 40,
    },
    {
      key: "aboutTitle",
      label: "About / Story Title",
      type: "text",
      hint: "Section heading for the Our Story / About section.",
      maxLen: 120,
    },
    {
      key: "aboutBody",
      label: "About Body",
      type: "richtext",
      hint: "2–4 sentences describing the practice's story and values.",
    },
    {
      key: "services",
      label: "Services List",
      type: "list",
      hint: "Up to 4 service names (one per item). E.g. 'General Dentistry', 'Orthodontics'.",
    },
    {
      key: "phone",
      label: "Phone Number",
      type: "text",
      hint: "Display phone number, e.g. (02) 9123 4567.",
      maxLen: 30,
    },
    {
      key: "email",
      label: "Email Address",
      type: "text",
      hint: "Contact email shown in footer and info strip.",
      maxLen: 80,
    },
    {
      key: "heroImage",
      label: "Hero Background Image",
      type: "image",
      hint: "Main hero background photo (landscape, 1600×900 or wider).",
    },
    {
      key: "logo",
      label: "Logo (dark variant)",
      type: "image",
      hint: "SVG or PNG logo on a light/white background for navbar and footer.",
    },
  ],
};
