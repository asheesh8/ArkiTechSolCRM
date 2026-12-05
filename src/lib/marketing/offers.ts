/**
 * Terms that go with each plan but aren't stored in the pricing table: the
 * contract length, whether it can be cancelled, what isn't included, and who
 * owns or hosts the result. The pricing page, service pages, FAQ and the Offer
 * schema all read these, keyed by plan slug, so the wording stays in step.
 * Prices themselves stay in the pricing table (src/lib/pricing.ts).
 */
export type OfferTerms = {
  /** Fixed contract length, in months. */
  termMonths?: number;
  cancelAnytime?: boolean;
  notIncluded?: string[];
  hosting?: string;
  ownership?: string;
};

export const OFFER_TERMS: Record<string, OfferTerms> = {
  "ai-search": {
    ownership: "After the build, pick a hosting plan or own the site outright.",
  },
};

/** The plan slugs each service page offers, in the order its Offer schema lists them. */
export const SERVICE_OFFERS: Record<string, string[]> = {
  "social-cross-posting": ["social-cross-posting"],
  "ai-search": ["ai-search"],
  // Dashboards are listed without prices, so the page carries no Offer for them.
  dashboards: [],
};
