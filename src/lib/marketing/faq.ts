import { CLIENT_PORTAL_ACCESS, CUSTOM_AEO_BUILD, GROWTH_PARTNERSHIP, REVIEW_READY } from "@/lib/marketing/offers";
import { money, type Plan } from "@/lib/marketing/plan-display";
import { SPEED_FLOOR } from "@/lib/pagespeed-audit";

/**
 * Questions and answers, as data. Each page that shows a set renders it and
 * builds its FAQPage schema from the same array, so the schema can never say
 * something the page doesn't. Answers are plain text (they go into JSON-LD
 * as-is); `link` is rendered under the answer. `todo` is an owner note shown
 * in development only and never in the answer or the schema.
 */
export type Faq = { q: string; a: string; link?: { href: string; label: string }; todo?: string };

const find = (plans: Plan[], slug: string) => plans.find((p) => p.slug === slug && p.active !== false);

/** Live prices, read from the pricing table, as the words the answers use. */
function priceWords(plans: Plan[]) {
  const reviewReady = find(plans, "growth-partnership");
  const growth = find(plans, "social-cross-posting");
  return {
    reviewReady: reviewReady?.monthlyCents != null ? `${money(reviewReady.monthlyCents)}/month` : null,
    growth: growth?.monthlyCents != null ? `${money(growth.monthlyCents)}/month` : null,
  };
}

/** The pricing page's question sections, also the start of the FAQ hub's money group. */
export function pricingQuestions(): Faq[] {
  return [
    {
      q: "Which plan is right for my business?",
      a: "ReviewReady covers your website, Google Business Profile, and reviews. Growth Partnership adds Google Business Profile posts written for you, social cross-posting, and monthly reporting. Choose a custom AEO & GEO build for a website designed around questions your customers ask in search.",
    },
    {
      q: "Can I cancel?",
      a: "Cancellation terms for monthly services are covered in your written proposal before work starts. The AEO & GEO Website Build is a one-time project.",
    },
    {
      q: "Do I own my website?",
      a: "After an AEO & GEO Website Build, you can choose a hosting plan or take ownership of the site outright. For monthly packages, ownership is covered in the written agreement.",
    },
    {
      q: "Do I have to host with you?",
      a: "After an AEO & GEO Website Build, you can choose a hosting plan with us or take the site and host it elsewhere. Monthly package hosting details are covered in the written agreement.",
    },
    {
      q: "Are there setup fees or hidden costs?",
      a: "Monthly rates are listed on the pricing page. For a custom AEO & GEO website build, we’ll review your requirements and confirm what’s included and what it costs in your proposal.",
    },
    {
      q: "What does the PageSpeed guarantee mean?",
      a: `For ReviewReady and Growth Partnership websites, we guarantee a ${SPEED_FLOOR}+ mobile Performance score on Google PageSpeed Insights at launch. We test the live site and keep working at no extra charge until it meets that score. PageSpeed’s Performance score comes from a simulated test.`,
    },
  ];
}

export type FaqGroup = { heading: string; items: Faq[] };

const pick = (items: Faq[], q: string) => {
  const item = items.find((i) => i.q === q);
  if (!item) throw new Error(`No pricing question "${q}"`);
  return item;
};

/**
 * The FAQ hub, by group. Each answer is 40-80 words and links to the page
 * with the full story. The money and contract answers are the pricing page's,
 * so the two can never disagree.
 */
export function faqGroups(plans: Plan[]): FaqGroup[] {
  const w = priceWords(plans);
  const pricing = pricingQuestions();
  return [
    {
      heading: "Money",
      items: [
        {
          q: "What does it cost?",
          a: [
            w.reviewReady ? `${REVIEW_READY} is ${w.reviewReady}.` : null,
            w.growth ? `${GROWTH_PARTNERSHIP} is ${w.growth} and adds Google Business Profile posts, social cross-posting, and monthly reporting.` : null,
            `Contact us for ${CUSTOM_AEO_BUILD} pricing.`,
          ].filter(Boolean).join(" "),
          link: { href: "/pricing", label: "See every plan" },
        },
        { ...pick(pricing, "Which plan is right for my business?"), link: { href: "/pricing", label: "Compare the plans" } },
        { ...pick(pricing, "Are there setup fees or hidden costs?"), link: { href: "/pricing", label: "View plans and pricing" } },
      ],
    },
    {
      heading: "Contracts & ownership",
      items: [
        { ...pick(pricing, "Can I cancel?"), link: { href: "/pricing", label: "Plan terms" } },
        { ...pick(pricing, "Do I own my website?"), link: { href: "/pricing", label: "Plan terms" } },
        { ...pick(pricing, "Do I have to host with you?"), link: { href: "/pricing#reviewready", label: REVIEW_READY } },
      ],
    },
    {
      heading: "AEO & GEO",
      items: [
        {
          q: "What are AEO and GEO?",
          a: "Answer engine optimization (AEO) focuses on answering questions clearly. Generative engine optimization (GEO) focuses on helping AI tools discover and reference your content. Both build on useful, accurate pages and sound SEO. Google uses the same basic search eligibility requirements for AI Overviews and AI Mode.",
          link: { href: "/aeo-geo/seo-vs-aeo-vs-geo", label: "SEO vs AEO vs GEO" },
        },
        {
          q: `What’s in the ${CUSTOM_AEO_BUILD}?`,
          a: `A custom build can include up to 200 pages based on real customer questions. We agree on the page count, launch schedule, and any post-launch work in your proposal. After the build, you can choose a hosting plan or own the site outright.`,
          link: { href: "/services/ai-search", label: CUSTOM_AEO_BUILD },
        },
        {
          q: "Can you guarantee my business shows up in ChatGPT?",
          a: "No, and nobody honestly can. ChatGPT, Google and the other AI tools decide what they show and change how they decide. What we can do is make your pages clear, accurate and easy to cite, and keep your business facts the same everywhere they appear.",
          link: { href: "/aeo-geo/how-to-get-recommended-by-chatgpt", label: "How to get recommended by ChatGPT" },
        },
      ],
    },
    {
      heading: "Google Business Profile & reviews",
      items: [
        {
          q: "What does Google Business Profile management include?",
          a: "Keeping your Google listing complete and current: name, phone, hours, services and photos, plus replies to your reviews and 30 review requests a month. It’s part of ReviewReady and Growth Partnership. Google describes its main local ranking factors as relevance, distance, and how well known a business is. Google says businesses can’t pay to improve their organic local ranking.",
          link: { href: "/local-seo/google-business-profile-management", label: "Google Business Profile management" },
        },
        {
          q: "How do the 30 review requests a month work?",
          a: "Both monthly packages include 30 review requests per month. Each request links to your Google review form and asks for honest feedback. Google prohibits incentives for reviews and selectively asking for positive reviews.",
          link: { href: "/local-seo/google-reviews", label: "Getting Google reviews the right way" },
        },
        {
          q: "Why do you reply to reviews?",
          a: "Because the next customer reads them. A thank-you on a good review shows you notice, and a calm reply to a bad one shows how you handle problems. Replies are about trust with the people reading, not a trick for rankings. Both monthly packages include review replies.",
          link: { href: "/local-seo/google-reviews", label: "More on replying to reviews" },
        },
      ],
    },
    {
      heading: "The work",
      items: [
        {
          q: "Do you use WordPress, Wix, or a page builder?",
          a: "We build our custom websites with code and test how they perform on mobile. If you have an existing site or platform, we’ll discuss what needs to migrate or stay connected.",
          link: { href: "/pricing#reviewready", label: REVIEW_READY },
        },
        { ...pick(pricing, "What does the PageSpeed guarantee mean?"), link: { href: "/pricing#reviewready", label: REVIEW_READY } },
        {
          q: "How long does a build take?",
          a: "Timing depends on the number of pages, how much content is ready, integrations, and review rounds. We’ll discuss your target date and confirm a projected schedule once we’ve scoped the work.",
        },
        {
          q: "What does social cross-posting include?",
          a: "With Growth Partnership, we write and publish posts on your Google Business Profile, adapt them for the social channels we agree on, and send you a report each month.",
          link: { href: "/services/social-cross-posting", label: "How social cross-posting works" },
        },
        {
          q: "Can I access my CRM or website analytics?",
          a: CLIENT_PORTAL_ACCESS,
        },
      ],
    },
    {
      heading: "How it runs",
      items: [
        {
          q: "Who actually does the work?",
          a: "Ashish leads design and development. Terri handles client communication and coordination. You can reach the studio directly with questions about your project.",
          link: { href: "/about", label: "About us" },
        },
        {
          q: "Do you only work with Vermont businesses?",
          a: "We’re based in Essex Junction, Vermont, and work remotely with clients across the US.",
          link: { href: "/service-areas", label: "Where we work" },
        },
        {
          q: "How do I send an enterprise inquiry or RFP?",
          a: "Use the enterprise inquiry form to share your organization, project goals, and any target date. You can include a link to a project brief or RFP. We’ll follow up by email.",
          link: { href: "/enterprise-inquiry", label: "Enterprise inquiry form" },
        },
        {
          q: "What happens on the first call?",
          a: "We’ll ask what you want to accomplish, review what you have today, and discuss the plans or custom work that could help. You can choose a time after submitting the general inquiry form.",
        },
      ],
    },
  ];
}
