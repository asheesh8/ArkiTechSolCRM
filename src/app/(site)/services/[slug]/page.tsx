import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/marketing/site/page-header";
import { ContactButton } from "@/components/marketing/site/contact-context";
import { Plate } from "@/components/marketing/art/plate";
import { Closing } from "@/components/marketing/site/closing";
import { SERVICE_PLATE } from "@/lib/marketing/art";
import { loadPlans } from "@/lib/marketing/plans";
import { getService, services } from "@/lib/services-content";
import { SERVICE_OFFERS } from "@/lib/marketing/offers";
import { JsonLd } from "@/components/marketing/seo/json-ld";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/marketing/seo";
import { FaqBlock, plainText, Related, Sections } from "@/components/marketing/templates/blocks";

// Prices are read from the database. Saving pricing in CRM settings also
// revalidates these paths directly (api/settings/pricing).
export const revalidate = 300;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const plans = await loadPlans();
  const offers = plans.filter((plan) => SERVICE_OFFERS[service.slug]?.includes(plan.slug));
  const pricingAnchor = service.slug === "dashboards" ? "dashboards" : offers[0]?.slug;
  const pricingHref = pricingAnchor ? `/pricing#${pricingAnchor}` : "/pricing";
  const others = services.filter((s) => s.slug !== service.slug);
  const post = service.post;

  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: service.name,
            description: service.summary,
            path,
            offers,
          }),
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: service.name, path },
          ]),
          ...(service.faqs?.length ? [faqJsonLd(service.faqs.map((f) => ({ q: f.q, a: plainText(f.a) })))] : []),
        ]}
      />
      <PageHeader
        back={{ href: "/services", label: "All services" }}
        title={service.name}
        lede={service.summary}
        wide
        plate={SERVICE_PLATE[service.slug]}
      >
        <ContactButton />
        <Link href={pricingHref} className="ak-btn ak-btn-ghost">
          {service.slug === "dashboards" ? "See plans and add-ons" : "See pricing"}
        </Link>
      </PageHeader>

      <section className="band pb-16 sm:pb-24" aria-labelledby="included">
        <div className="shell">
          <div className="grid gap-10 border-t border-[var(--rule)] pt-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="included" className="ak-display h-md">What&apos;s included</h2>
              <ul className="mt-5 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 py-3 text-[var(--fg-2)]">
                    <Check size={17} className="mt-1 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {service.options ? (
              <div>
                <h2 className="ak-display h-md">{service.options.title}</h2>
                <ul className="mt-5 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                  {service.options.items.map((item) => (
                    <li key={item} className="py-3 text-[var(--fg-2)]">{item}</li>
                  ))}
                </ul>
                <Link href={pricingHref} className="ak-arrow-link mt-5">
                  See eligible plans <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {service.sections?.length ? (
        <div className="band-2 section-tight">
          <div className="shell max-w-[48rem]">
            <Sections sections={service.sections} />
          </div>
        </div>
      ) : null}

      {service.faqs?.length || service.related?.length ? (
        <section className="band section-tight">
          <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
            {service.faqs?.length ? <FaqBlock items={service.faqs} /> : null}
            {service.related?.length ? <Related links={service.related} title="Related guides" /> : null}
          </div>
        </section>
      ) : null}

      {post ? (
        <section className="band-2 section-tight">
          <div className="shell">
            <Link
              href={`/blog/${post.slug}`}
              className="group grid gap-8 border border-[var(--rule)] bg-[var(--bg)] p-8 transition-colors hover:border-[var(--rule-strong)] sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            >
              <div>
                <p className="text-sm text-[var(--dim)]">From the blog, {post.readingTime}</p>
                <h2 className="ak-display h-lg mt-3 max-w-[20ch]">{post.title}</h2>
                <p className="mt-5 max-w-[58ch] text-[var(--fg-2)]">{post.excerpt}</p>
              </div>
              <span className="ak-arrow-link w-fit">
                Read it <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      <section className="band section-tight">
        <div className="shell">
          <h2 className="ak-display h-md">Other services</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex h-full flex-col border border-[var(--rule)] p-6 transition-colors hover:border-[var(--rule-strong)]"
                >
                  <div className="h-24">
                    <Plate name={SERVICE_PLATE[o.slug]} fill className="h-full w-full opacity-60 transition-opacity group-hover:opacity-90" />
                  </div>
                  <p className="ak-display mt-6 text-[1.45rem] leading-tight">{o.name}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{o.tagline}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing />
    </>
  );
}
