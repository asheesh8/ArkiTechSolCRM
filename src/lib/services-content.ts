/**
 * Service and blog content for the marketing site.
 *
 * The service pages cover social cross-posting and AI search optimization. Rates and plan comparisons live on /pricing.
 */

import type { Link, Section } from "@/lib/content/types";
import { CLIENT_PORTAL_ACCESS, CUSTOM_AEO_BUILD } from "@/lib/marketing/offers";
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
  /** Question H2s with answers, shown under "What's included". */
  sections?: Section[];
  /** Shown on the page and given as FAQPage schema, from the same array. */
  faqs?: Faq[];
  /** Guides and pages this service leads on to. */
  related?: Link[];
};

type BlogTopic = Pick<Service, "slug" | "name" | "summary"> & { post: DemoPost; href: string; linkTitle?: string };

const webDesignArticle: BlogTopic = {
  slug: "websites",
  name: "Web Design",
  summary: "See how ReviewReady combines a custom website with Google Business Profile and review management.",
  href: "/pricing#reviewready",
  linkTitle: "ReviewReady",
  post: {
    slug: "speed-is-a-sales-number",
    title: "Speed is a sales number, not a tech number",
    excerpt:
      "When a page takes too long to load, a potential customer may leave before they can call or ask for a quote.",
    description:
      "Learn how slow pages can get in a customer’s way, what Google PageSpeed Insights measures, and how to test your website’s mobile contact flow.",
    published: "2026-08-19",
    updated: "2026-12-05",
    readingTime: "2 min read",
    body: [
      "Most small business owners get handed a performance score and told it matters, without anyone explaining why. So it goes in the same mental folder as the tyre pressure light: probably important, definitely someone else's job.",
      "Here is the version that matters. Someone searches for what you do and taps your site. If the page hangs or the call button takes too long to respond, they may go back to the results. Check how long it takes for a visitor to read the page, tap the number, or submit the form.",
      "Large images, unused scripts, and third-party widgets can slow down a page on any platform. We build our websites with custom code so we can control what loads, then test for problems on mobile.",
      "Google PageSpeed Insights uses a simulated Lighthouse test for its Performance score and can also show data from real Chrome visits when there’s enough traffic. Run the mobile test and try the contact flow on an actual phone too. [How PageSpeed Insights measures performance](https://developers.google.com/speed/docs/insights/v5/about)",
      "The same logic runs the other way once they land. A fast site that captures the enquiry properly gives you a better chance to turn a visit into a booked job. If you use a CRM, you can keep those enquiries in one place and follow up.",
    ],
  },
};

const crmArticle: BlogTopic = {
  slug: "dashboards",
  name: "CRM",
  summary: CLIENT_PORTAL_ACCESS,
  href: "/pricing#reviewready",
  linkTitle: "ReviewReady",
  post: {
    slug: "your-crm-is-a-notebook",
    title: "Your CRM is a notebook and that's the problem",
    excerpt: "Nothing wrong with a notebook. The problem is it only exists in one van.",
    description:
      "When the customer list lives in one notebook in one van, leads get lost. Why local small businesses outgrow paper, and what a simple CRM changes.",
    published: "2026-08-19",
    updated: "2026-12-05",
    readingTime: "2 min read",
    body: [
      "Most local businesses run a perfectly good system. It is just distributed across a notebook in the van, a phone's call history, and one person's recall. It works right up until two people need the same answer at once.",
      "The failure is never dramatic. Somebody quotes a job that was already quoted. A customer gets chased for an invoice they settled last week. A callback promised on a Tuesday evening never lands anywhere it can be seen.",
      "Putting everything on one record does not make anyone work harder. It makes the second person able to answer without ringing the first.",
      "Putting leads and clients in one CRM gives the next person the context they need to follow up. Start with a few fields your team will use: the customer’s name, who owns the next step, and when it’s due. If you want access to your own CRM in the ArkiTech Portal, ask us to set it up.",
      "The test is simple: if the person who normally handles a customer is off for a week, can anyone else pick it up cold? If not, the system is a memory, not a process.",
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
      "Growth Partnership includes social cross-posting. Send us a business update once and we’ll format and publish it across the channels you choose.",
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
    slug: "ai-search",
    name: CUSTOM_AEO_BUILD,
    seo: {
      title: "Custom AEO & GEO Website Builds | ArkiTech",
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
        q: "Do I need a monthly plan as well?",
        a: "No. The AEO & GEO Website Build is a one-time project on its own. Afterwards you can choose a hosting plan or own the site outright. ReviewReady and Growth Partnership are separate monthly packages.",
        link: { href: "/pricing", label: "Compare the plans" },
      },
    ],
    related: [
      { href: "/aeo-geo/does-a-small-business-need-aeo-geo", label: "Does a small business need AEO and GEO?" },
      { href: "/aeo-geo/seo-vs-aeo-vs-geo", label: "SEO vs AEO vs GEO: what's the difference?" },
      { href: "/aeo-geo/how-to-get-recommended-by-chatgpt", label: "How to get recommended by ChatGPT" },
    ],
  },
];

const reviewsArticle: BlogTopic = {
  slug: "google-reviews",
  name: "Google Reviews",
  summary: "ReviewReady and Growth Partnership include Google Business Profile management, review requests, and replies.",
  href: "/pricing#reviewready",
  linkTitle: "ReviewReady",
  post: {
    slug: "reviews-are-the-storefront",
    title: "Reviews are the storefront now",
    seoTitle: "Why Google Reviews Are Your Storefront Now | ArkiTech",
    about: "Google reviews and Google Business Profile",
    excerpt:
      "Customers walk past your business in the search results. What they see there is your window display.",
    description:
      "How Google reviews help potential customers evaluate your business, and how to ask for honest feedback without incentives or review gating.",
    published: "2026-08-19",
    updated: "2026-12-05",
    readingTime: "2 min read",
    body: [
      "A high street business knows what its window looks like. A local trade often has no idea what its equivalent is, because the window is a search result and nobody stands in front of it.",
      "Your Google Business Profile can show a star rating and review count. Customers can also read recent reviews and see how you reply. Those details help people decide whether to call.",
      "Recent reviews can give customers a better sense of what to expect today. Google says more reviews and positive ratings can help local ranking alongside other factors. [Google’s guide to local ranking](https://support.google.com/business/answer/7091?hl=en)",
      "Make asking for honest feedback part of your normal follow-up after a job. Share your Google review link and use the same approach with customers regardless of the rating you expect. Google prohibits review incentives and selectively soliciting positive reviews. [Google’s policy on review manipulation](https://support.google.com/contributionpolicy/answer/16597280?hl=en)",
    ],
  },
};

export const blogTopics = [webDesignArticle, crmArticle, reviewsArticle];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getPost(slug: string) {
  const topic = blogTopics.find((item) => item.post.slug === slug);
  return topic ? { topic, post: topic.post } : undefined;
}
