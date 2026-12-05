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
      "Compare the Growth Partnership, Social Media Cross-Posting, and the AEO & GEO Website Build.",
  },
  {
    key: "addons",
    label: "Dashboard add-ons",
    // Every dashboard is listed without a price, by the owner's decision (2026-11-11).
    blurb:
      "Overview and CRM come with the Growth Partnership. Add dashboards as needed.",
  },
] as const;

export const DEFAULT_PLANS: PricingPlan[] = [
  // ------------------------------------------------------------------- Plans
  {
    slug: "growth-partnership",
    group: "plans",
    name: "Growth Partnership",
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
      // TODO(owner): confirm the Overview and CRM dashboards are still included.
      "Overview and CRM dashboards included",
    ],
    featured: true,
    active: true,
    sortOrder: 10,
  },
  {
    slug: "social-cross-posting",
    group: "plans",
    name: "Social Media Cross-Posting",
    blurb: "Send us your business updates once, and we’ll format and publish them across your agreed social channels.",
    monthlyCents: 45000,
    onceCents: null,
    priceNote: null,
    features: [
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
    name: "AEO & GEO Website Build",
    blurb:
      "Up to 200 unique, value-packed pages built to be found and cited by answer engines like ChatGPT, Perplexity, Google AI Overviews, Gemini and Claude.",
    monthlyCents: null,
    onceCents: 300000,
    priceNote: null,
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

  // ---------------------------------------------------------- Dashboard add-ons
  {
    slug: "dashboard-analytics",
    group: "addons",
    name: "Analytics",
    blurb: "Google Analytics, Meta and your other social accounts, connected in one view.",
    monthlyCents: null,
    onceCents: null,
    priceNote: null,
    features: [],
    featured: false,
    active: true,
    sortOrder: 10,
  },
  {
    slug: "dashboard-finance",
    group: "addons",
    name: "Finance",
    blurb: "Quote generation, and the money coming in and going out.",
    monthlyCents: null,
    onceCents: null,
    priceNote: null,
    features: [],
    featured: false,
    active: true,
    sortOrder: 20,
  },
  {
    slug: "dashboard-ai-assistant",
    group: "addons",
    name: "AI Assistant",
    blurb: "Reads all your centralized data and gives you clear answers about your business.",
    monthlyCents: null,
    onceCents: null,
    priceNote: null,
    features: [],
    featured: false,
    active: true,
    sortOrder: 30,
  },
  {
    slug: "dashboard-scheduling",
    group: "addons",
    name: "Scheduling",
    blurb: "Every calendar you use, synced into one.",
    monthlyCents: null,
    onceCents: null,
    priceNote: null,
    features: [],
    featured: false,
    active: true,
    sortOrder: 40,
  },
];

const RETIRED_PLAN = "custom-website";
const SOCIAL_PLAN = DEFAULT_PLANS.find((p) => p.slug === "social-cross-posting")!;

/** Reconcile saved pricing from before the social package was introduced. */
export function reconcilePricingPlans(rows: PricingPlan[]): PricingPlan[] {
  if (rows.length === 0 || rows.some((p) => !PRICING_GROUPS.some((g) => g.key === p.group))) {
    return DEFAULT_PLANS;
  }

  const plans = rows.filter((p) => p.slug !== RETIRED_PLAN).map((p) =>
    p.slug === "growth-partnership"
      ? {
          ...p,
          blurb: p.blurb.replace(/^A 12-month partnership:\s*we\b/i, "We"),
          priceNote: /^12[- ]month/i.test(p.priceNote ?? "") ? null : p.priceNote,
        }
      : p,
  );
  if (!plans.some((p) => p.slug === SOCIAL_PLAN.slug)) plans.push(SOCIAL_PLAN);
  return plans.sort((a, b) => a.group.localeCompare(b.group) || a.sortOrder - b.sortOrder);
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
