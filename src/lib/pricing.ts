import { CLIENT_PORTAL_ACCESS, CUSTOM_AEO_BUILD, GROWTH_PARTNERSHIP, REVIEW_READY } from "@/lib/marketing/offers";
import { prisma } from "@/lib/prisma";

/**
 * Pricing for the public site.
 *
 * The numbers live in the PricingPlan table so owners can change them in CRM
 * settings without a deploy. DEFAULT_PLANS below is the seed and the fallback:
 * it is what the site shows before anybody has touched settings, and what it
 * falls back to if the database is unreachable. A pricing page that 500s
 * because Postgres hiccuped is worse than one showing a slightly stale price.
 *
 * Money is in cents everywhere. Format with `formatMoney`.
 */

export type PricingPlan = {
  slug: string;
  group: string;
  name: string;
  blurb: string;
  monthlyCents: number | null;
  onceCents: number | null;
  priceNote: string | null;
  features: string[];
  featured: boolean;
  active: boolean;
  sortOrder: number;
};

export const PRICING_GROUPS = [
  {
    key: "plans",
    label: "Plans",
    blurb:
      "Compare ReviewReady, Growth Partnership, and the Custom AEO & GEO Website Build.",
  },
] as const;

const CUSTOM_PRICING = "Custom pricing";
const REVIEW_READY_BUNDLE = "Everything in ReviewReady";
const GROWTH_BLURB = "Send us your business updates once. We’ll format and publish them across the social channels you choose.";

export const DEFAULT_PLANS: PricingPlan[] = [
  // ------------------------------------------------------------------- Plans
  {
    slug: "growth-partnership",
    group: "plans",
    name: REVIEW_READY,
    blurb:
      "We build your website, keep it fast, make your edits, and manage your Google Business Profile and reviews.",
    monthlyCents: 30000,
    onceCents: null,
    priceNote: null,
    features: [
      "Custom website, designed and built by us",
      "PageSpeed 90+ mobile guarantee, so the site is fast on phones",
      "Unlimited edits",
      "Google Business Profile management",
      "Replies to your Google reviews",
      "30 review requests a month",
      CLIENT_PORTAL_ACCESS,
    ],
    featured: true,
    active: true,
    sortOrder: 10,
  },
  {
    slug: "social-cross-posting",
    group: "plans",
    name: GROWTH_PARTNERSHIP,
    blurb: GROWTH_BLURB,
    monthlyCents: 45000,
    onceCents: null,
    priceNote: null,
    features: [
      REVIEW_READY_BUNDLE,
      "Cross-posting to your agreed social channels",
      "Formatting updates for each channel",
      "A posting schedule agreed with your team",
    ],
    featured: false,
    active: true,
    sortOrder: 20,
  },
  {
    slug: "ai-search",
    group: "plans",
    name: CUSTOM_AEO_BUILD,
    blurb:
      "Up to 200 unique, value-packed pages built to be found and cited by answer engines like ChatGPT, Perplexity, Google AI Overviews, Gemini and Claude.",
    monthlyCents: null,
    onceCents: null,
    priceNote: CUSTOM_PRICING,
    features: [
      "Up to 200 unique, value-packed pages",
      "Built to be found and cited by AI answer engines",
      // TODO(owner): define what "kept optimized" includes and for how long.
      "Kept optimized after launch",
      "Then pick a hosting plan, or own it outright",
    ],
    featured: false,
    active: true,
    sortOrder: 30,
  },
];

const RETIRED_PLAN = "custom-website";
const SOCIAL_PLAN = DEFAULT_PLANS.find((p) => p.slug === "social-cross-posting")!;

/** Bring previously saved offers in line with the current public packages. */
export function reconcilePricingPlans(rows: PricingPlan[]): PricingPlan[] {
  const current = rows.filter((p) => p.group === "plans" && p.slug !== RETIRED_PLAN);
  if (current.length === 0) return DEFAULT_PLANS;

  const plans = current.map((plan) => {
    if (plan.slug === "growth-partnership") {
      return {
        ...plan,
        name: REVIEW_READY,
        blurb: plan.blurb.replace(/^A 12-month partnership:\s*we\b/i, "We"),
        priceNote: /^12[- ]month/i.test(plan.priceNote ?? "") ? null : plan.priceNote,
        features: [
          ...plan.features.filter((feature) => feature !== CLIENT_PORTAL_ACCESS && !/\bdashboards?\b/i.test(feature)),
          CLIENT_PORTAL_ACCESS,
        ],
      };
    }
    if (plan.slug === SOCIAL_PLAN.slug) {
      return {
        ...plan,
        name: GROWTH_PARTNERSHIP,
        blurb: GROWTH_BLURB,
        features: [REVIEW_READY_BUNDLE, ...plan.features.filter((feature) => feature !== REVIEW_READY_BUNDLE)],
      };
    }
    if (plan.slug === "ai-search") {
      return {
        ...plan,
        name: CUSTOM_AEO_BUILD,
        onceCents: null,
        monthlyCents: null,
        priceNote: CUSTOM_PRICING,
      };
    }
    return plan;
  });
  if (!plans.some((p) => p.slug === SOCIAL_PLAN.slug)) plans.push(SOCIAL_PLAN);
  return plans.sort((a, b) => a.sortOrder - b.sortOrder);
}

export function formatMoney(cents: number) {
  const dollars = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    // Keep whole prices clean ($195, not $195.00) but never hide real cents.
    minimumFractionDigits: Number.isInteger(dollars) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(dollars);
}

/**
 * Active plans, database first.
 *
 * Falls back to DEFAULT_PLANS when the table is empty (nobody has saved
 * settings yet) or unreachable (no DATABASE_URL during a build, Postgres
 * down). Both are normal states, so neither throws.
 */
export async function getPricingPlans(): Promise<PricingPlan[]> {
  try {
    const rows = await prisma.pricingPlan.findMany({
      orderBy: [{ group: "asc" }, { sortOrder: "asc" }],
    });
    return reconcilePricingPlans(rows).filter((plan) => plan.active);
  } catch {
    return DEFAULT_PLANS;
  }
}
