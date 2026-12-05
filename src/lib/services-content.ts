/**
 * Service and blog content for the marketing site.
 *
 * The service pages cover social cross-posting, dashboards and CRM, and AI search optimization. Rates and plan comparisons live on /pricing.
 */

import type { Link, Section } from "@/lib/content/types";
import type { Faq } from "@/lib/marketing/faq";

export type DemoPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** The search-result snippet: 140-160 characters, the topic named outright. */
  description: string;
  /** ISO dates. `updated` moves only when the body changes. */
  published: string;
  updated: string;
  readingTime: string;
  body: string[];
  /** The <title> when the post title alone is too short for search. */
  seoTitle?: string;
  /** What the post is about, for BlogPosting `about`, when it isn't the service it sits under. */
  about?: string;
};

export type Service = {
  slug: string;
  name: string;
  /** What people search for this, as the page title, H1 and snippet carry it. */
  seo: { title: string; h1: string; description: string };
  tagline: string;
  summary: string;
  includes: string[];
  options?: { title: string; items: string[] };
  /** Question H2s with answers, shown under "What's included". */
  sections?: Section[];
  /** Shown on the page and given as FAQPage schema, from the same array. */
  faqs?: Faq[];
  /** Guides and pages this service leads on to. */
  related?: Link[];
  /** The blog post that goes with this service, if there is one. */
  post?: DemoPost;
};

type BlogTopic = Pick<Service, "slug" | "name" | "summary"> & { post: DemoPost; href: string; linkTitle?: string };

const webDesignArticle: BlogTopic = {
  slug: "websites",
  name: "Web Design",
  summary: "See how the Growth Partnership combines a custom website with Google Business Profile and review management.",
  href: "/pricing#growth-partnership",
  linkTitle: "Growth Partnership",
  post: {
    slug: "speed-is-a-sales-number",
    title: "Speed is a sales number, not a tech number",
    excerpt:
      "A second of load time is not an engineering statistic. It's the gap between a customer calling you and calling the next result.",
    description:
      "Why page speed is a sales number for a local business: a slow site on a phone loses the caller to the next search result before they read a word.",
    published: "2026-08-19",
    updated: "2026-10-21",
    readingTime: "4 min read",
    body: [
      "Most small business owners get handed a performance score and told it matters, without anyone explaining why. So it goes in the same mental folder as the tyre pressure light: probably important, definitely someone else's job.",
      "Here is the version that matters. Someone searches for what you do. They tap the first result. If it hangs, they do not wait and think about your craftsmanship. They hit back and tap the next one. That is the entire mechanism, and it happens before a single word of your copy gets read.",
      "This is why we refuse page builders. A builder ships the code for every feature it might ever need, on every page, whether you use it or not. You end up paying for a toolbox on every single visit. Hand-written pages ship what the page uses and nothing else.",
      "The practical effect on a phone, on rural signal, is the difference between a site that appears and a site that loads. In our experience that gap is where most local leads quietly go missing. Not to a better competitor, just to a faster one.",
      "The same logic runs the other way once they land. A fast site that captures the enquiry properly and files it where you can see it is the difference between a visit and a booked job. That is what the CRM dashboard behind the site is for: every enquiry in one place, so none of them sit unanswered in an inbox.",
    ],
  },
};

export const services: Service[] = [
  {
    slug: "social-cross-posting",
    name: "Social Media Cross-Posting",
    seo: {
      title: "Social Media Cross-Posting for Small Businesses | ArkiTech",
      h1: "Social media cross-posting for small businesses",
      description: "Share business updates across your social media accounts with ArkiTech Solutions. Choose your channels and plan your posting schedule with us.",
    },
    tagline: "Share business updates across your social channels",
    summary:
      "Keep your social accounts current by sharing the same business updates across the channels you choose. We coordinate publishing so you can send us an update once.",
    includes: [
      "Cross-posting to your agreed social channels",
      "Formatting updates for each channel",
      "A posting schedule agreed with your team",
    ],
    sections: [
      {
        h2: "How cross-posting works",
        blocks: [
          { p: "Share updates you want customers to see, such as a completed project, a new service, or a seasonal announcement. We prepare them for your agreed channels and coordinate when they go live." },
        ],
      },
    ],
  },
  {
    slug: "dashboards",
    name: "Dashboards & CRM",
    seo: {
      title: "Business Dashboards & CRM for Small Businesses | ArkiTech",
      h1: "Business dashboards and CRM for small businesses",
      description:
        "Overview and CRM dashboards for your leads and clients, plus Analytics, Finance, an AI Assistant and Scheduling dashboards you can add to your website plan."
    },
    tagline: "Your whole business in one place",
    summary:
      "Track leads, manage clients, and see how your business is doing. Overview and CRM come with the Growth Partnership.",
    includes: [
      "Overview: the state of the business at a glance",
      "CRM: every lead and client in one place",
    ],
    options: {
      title: "Dashboard add-ons",
      items: [
        "Analytics: connect Google Analytics, Meta, and social accounts",
        "Finance: create quotes and track income and expenses",
        "AI Assistant: ask questions about your business data",
        "Scheduling: sync your calendars in one place",
      ],
    },
    post: {
      slug: "your-crm-is-a-notebook",
      title: "Your CRM is a notebook and that's the problem",
      excerpt: "Nothing wrong with a notebook. The problem is it only exists in one van.",
      description:
        "When the customer list lives in one notebook in one van, leads get lost. Why local small businesses outgrow paper, and what a simple CRM changes.",
      published: "2026-08-19",
      updated: "2026-10-21",
      readingTime: "4 min read",
      body: [
        "Most local businesses run a perfectly good system. It is just distributed across a notebook in the van, a phone's call history, and one person's recall. It works right up until two people need the same answer at once.",
        "The failure is never dramatic. Somebody quotes a job that was already quoted. A customer gets chased for an invoice they settled last week. A callback promised on a Tuesday evening never lands anywhere it can be seen.",
        "Putting everything on one record does not make anyone work harder. It makes the second person able to answer without ringing the first.",
        "Putting every lead and client in one dashboard is what changes that. The CRM dashboard holds every enquiry your website brings in and every client you have worked with, so the second person can answer without ringing the first.",
        "The test is simple: if the person who normally handles a customer is off for a week, can anyone else pick it up cold? If not, the system is a memory, not a process.",
      ],
    },
  },
  {
    slug: "ai-search",
    name: "AEO & GEO Website Build",
    seo: {
      title: "AEO & GEO Website Build for Local Businesses | ArkiTech",
      h1: "AEO & GEO website build for local businesses",
      description:
        "An AEO & GEO website build with up to 200 pages written to answer customer questions and help tools like ChatGPT, Perplexity, and Gemini find and cite them.",
    },
    tagline: "Pages written to be found and cited by answer engines",
    summary:
      "A website built to answer your customers’ questions and help AI search tools like ChatGPT, Perplexity, and Google AI Overviews find and cite your pages.",
    includes: [
      "Up to 200 unique pages based on real customer questions",
      "Content written for search and AI answer engines",
      "Post-launch optimization",
    ],
    sections: [
      {
        h2: "What is AEO and GEO?",
        blocks: [
          {
            p: "AEO (answer engine optimization) is shaping pages so an answer engine can lift a clear answer from them. GEO (generative engine optimization) is being cited when an AI tool writes an answer. Both start where good SEO does: useful pages, written plainly, that crawlers can read. [SEO vs AEO vs GEO](/aeo-geo/seo-vs-aeo-vs-geo) explains the difference.",
          },
        ],
      },
      {
        h2: "What's in the pages?",
        blocks: [
          {
            p: "Each page answers one question your customers actually ask, with the answer first and the detail after, in your own facts: your services, the towns you serve, your prices and how you work. No two pages are the same text with a keyword swapped.",
          },
          { todo: "confirm how many pages a typical build has and their mix (for example services, towns, questions, comparisons) so this section can list it." },
        ],
      },
      {
        h2: "Which AI tools does it target?",
        blocks: [
          {
            p: "The answer engines people use to ask who to hire: ChatGPT, Perplexity, Google AI Overviews and AI Mode, Gemini and Claude. The pages are also ordinary, well-built web pages, so they work in Google and Bing search too.",
          },
        ],
      },
      {
        h2: "How do you keep it optimized?",
        blocks: [
          { p: "The build is kept optimized after launch." },
          { todo: "define what \"kept optimized\" includes (updates, new pages, checks) and for how long, then say it here." },
        ],
      },
      {
        h2: "Do I own it?",
        blocks: [
          {
            p: "Yes, if you want to. After the build you choose: one of our hosting plans, or take the site and own it outright.",
          },
        ],
      },
      {
        h2: "What can't you promise?",
        blocks: [
          {
            p: "That any AI tool will mention your business. ChatGPT, Google and the others decide what they show and change how they decide, so no one can guarantee a place in their answers. What we can do is give them up to 200 clear, accurate, well-built pages to find and cite.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will this get my business recommended by ChatGPT?",
        a: "We can't promise that, and neither can anyone else: the AI tools decide what they show. The build gives answer engines up to 200 clear, specific pages about your business to find and cite, which is the part within anyone's control.",
        link: { href: "/aeo-geo/how-to-get-recommended-by-chatgpt", label: "How to get recommended by ChatGPT" },
      },
      {
        q: "How is this different from a normal website?",
        a: "A normal small business site has a handful of pages. This build is up to 200 unique pages, each answering one real question a customer asks, written answer-first so an answer engine can quote it and a person can act on it.",
      },
      {
        q: "Do I need the Growth Partnership as well?",
        a: "No. The AEO & GEO Website Build is a one-time project on its own. Afterwards you can choose a hosting plan or own the site outright. The Growth Partnership is a separate plan for the website plus Google Business Profile and reviews.",
        link: { href: "/pricing", label: "Compare the plans" },
      },
    ],
    related: [
      { href: "/aeo-geo/does-a-small-business-need-aeo-geo", label: "Does a small business need AEO and GEO?" },
      { href: "/aeo-geo/seo-vs-aeo-vs-geo", label: "SEO vs AEO vs GEO: what's the difference?" },
      { href: "/aeo-geo/how-to-get-recommended-by-chatgpt", label: "How to get recommended by ChatGPT" },
    ],
    post: {
      slug: "reviews-are-the-storefront",
      title: "Reviews are the storefront now",
      seoTitle: "Why Google Reviews Are Your Storefront Now | ArkiTech",
      about: "Google reviews and Google Business Profile",
      excerpt:
        "Customers walk past your business in the search results. What they see there is your window display.",
      description:
        "Google reviews are the first thing a local customer sees. How review count and recency decide who gets the call, and how to ask every customer.",
      published: "2026-08-19",
      updated: "2026-10-21",
      readingTime: "4 min read",
      body: [
        "A high street business knows what its window looks like. A local trade often has no idea what its equivalent is, because the window is a search result and nobody stands in front of it.",
        "That result is your star rating, your review count, the recency of the last one, and whether anybody replied. A prospect reads all four in about two seconds and decides whether to keep scrolling.",
        "Review count matters more than most owners expect, and recency matters more than count. Forty reviews with the newest from two years ago reads worse than twelve that are current. It suggests you were good once.",
        "This is why asking has to be systematic rather than heroic. Not a push, not a campaign: a request that goes out after every completed job, forever, without anyone deciding to send it.",
      ],
    },
  },
];

/** The services that have a blog post, which is what the blog lists. */
export const blogTopics: BlogTopic[] = [
  webDesignArticle,
  ...services
    .filter((s): s is Service & { post: DemoPost } => s.post != null)
    .map((s) => ({ ...s, href: `/services/${s.slug}` })),
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getPost(slug: string) {
  const topic = blogTopics.find((item) => item.post.slug === slug);
  return topic ? { topic, post: topic.post } : undefined;
}
