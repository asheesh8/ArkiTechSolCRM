import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/marketing/site/page-header";
import { Plate } from "@/components/marketing/art/plate";
import { Reveal } from "@/components/marketing/site/reveal";
import { Closing } from "@/components/marketing/site/closing";
import { FaqSearch } from "@/components/marketing/faq/faq-search";
import { loadPlans } from "@/lib/marketing/plans";
import { faqGroups } from "@/lib/marketing/faq";
import { SERVICE_PLATE } from "@/lib/marketing/art";
import { blogTopics } from "@/lib/services-content";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/marketing/seo";
import { JsonLd } from "@/components/marketing/seo/json-ld";

export const metadata = pageMetadata({
  title: "Resources: Website Design FAQs and Articles | ArkiTech",
  description:
    "Search common questions about working with ArkiTech and read our articles on website performance, Google reviews, and keeping track of leads.",
  path: "/resources",
});

export const revalidate = 300;

export default async function ResourcesPage() {
  const groups = faqGroups(await loadPlans());
  const [lead, ...rest] = blogTopics;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Resources", path: "/resources" }]),
          faqJsonLd(groups.flatMap((group) => group.items)),
        ]}
      />
      <PageHeader
        title="Resources"
        lede="Find answers about our plans and projects, or read about website performance, Google reviews, and keeping track of leads."
      >
        <a href="#faq" className="ak-btn ak-btn-primary">Search FAQs</a>
        <a href="#articles" className="ak-btn ak-btn-ghost">Browse articles</a>
      </PageHeader>

      <FaqSearch groups={groups} />

      <section id="articles" aria-labelledby="articles-title" className="band-2 section scroll-mt-20">
        <div className="shell">
          <h2 id="articles-title" className="ak-display h-lg mb-8">Articles</h2>
          <Reveal>
            <Link
              href={`/blog/${lead.post.slug}`}
              className="group grid gap-10 border-y border-[var(--rule)] py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16"
            >
              <div>
                <p className="text-sm text-[var(--dim)]">
                  {lead.name}, {lead.post.readingTime}
                </p>
                <h3 className="ak-display h-lg mt-4 max-w-[19ch] group-hover:text-[var(--accent-text)]">{lead.post.title}</h3>
                <p className="ak-lede mt-6 max-w-[50ch]">{lead.post.excerpt}</p>
                <span className="ak-arrow-link mt-8">
                  Read it <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
              <div className="flex h-48 items-center justify-center bg-[var(--bg)] p-8 lg:h-64">
                <Plate name={SERVICE_PLATE[lead.slug]} fill className="h-full w-full opacity-75" />
              </div>
            </Link>
          </Reveal>

          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {rest.map((s, i) => (
              <Reveal as="li" key={s.post.slug} delay={i * 60} className="border-b border-[var(--rule)]">
                <Link href={`/blog/${s.post.slug}`} className="group flex h-full gap-6 py-10">
                  <div className="hidden h-24 w-24 shrink-0 items-center justify-center bg-[var(--bg)] p-3 sm:flex">
                    <Plate name={SERVICE_PLATE[s.slug]} fill className="h-full w-full opacity-70" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--dim)]">
                      {s.name}, {s.post.readingTime}
                    </p>
                    <h3 className="ak-display mt-2 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight group-hover:text-[var(--accent-text)]">{s.post.title}</h3>
                    <p className="mt-3 leading-relaxed text-[var(--fg-2)]">{s.post.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Closing />
    </>
  );
}
