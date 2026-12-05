/**
 * Terms that go with each plan but aren't stored in the pricing table: the
 * contract length, whether it can be cancelled, what isn't included, and who
 * owns or hosts the result. The pricing page, service pages, FAQ and the Offer
 * schema all read these, keyed by plan slug, so the wording stays in step.
 * Prices themselves stay in the pricing table (src/lib/pricing.ts).
 */
export const REVIEW_READY = "ReviewReady";
export const GROWTH_PARTNERSHIP = "Growth Partnership";
export const GROWTH_POSTING_FEATURES = [
  "Google Business Profile posts written and published for you",
  "Cross-posting to your agreed social channels",
  "Formatting updates for each channel",
  "A posting schedule agreed with your team",
  "Monthly reporting on Google Business Profile and social posting",
];

const PLAN_ANCHORS: Record<string, string> = {
  "growth-partnership": "reviewready",
  "social-cross-posting": "growth-partnership",
};

/** Keep saved plan IDs while making public links match the current names. */
export function planAnchor(slug: string) {
  return PLAN_ANCHORS[slug] ?? slug;
}

export const CUSTOM_AEO_BUILD = "Custom AEO & GEO Website Build";
export const CLIENT_PORTAL_ACCESS = "Clients can request access to their own CRM or analytics in the ArkiTech Portal.";

export type OfferTerms = {
  /** Fixed contract length, in months. */
  termMonths?: number;
  cancelAnytime?: boolean;
  notIncluded?: string[];
  hosting?: string;
  ownership?: string;
  contactForQuote?: boolean;
};

export const OFFER_TERMS: Record<string, OfferTerms> = {
  "ai-search": {
    contactForQuote: true,
    ownership: "After the build, pick a hosting plan or own the site outright.",
  },
};

/** The plan slugs each service page offers, in the order its Offer schema lists them. */
export const SERVICE_OFFERS: Record<string, string[]> = {
  "social-cross-posting": ["social-cross-posting"],
  "ai-search": ["ai-search"],
};
