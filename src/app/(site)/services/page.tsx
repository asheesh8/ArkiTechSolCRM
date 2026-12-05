import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/marketing/site/page-header";
import { Plate } from "@/components/marketing/art/plate";
import { Reveal } from "@/components/marketing/site/reveal";
import { Closing } from "@/components/marketing/site/closing";
import { Enterprise } from "@/components/marketing/home/enterprise";
import { SERVICE_PLATE } from "@/lib/marketing/art";
import { services } from "@/lib/services-content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";
import { JsonLd } from "@/components/marketing/seo/json-ld";

export const metadata = pageMetadata({
  title: "Social Media & AI Search in Vermont | ArkiTech",
  description:
    "An Essex Junction, Vermont studio offering social media cross-posting and custom AEO & GEO website builds.",
  path: "/services",
});

export default function ServicesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <PageHeader
        title="Social media & AI search"
        wide
        lede="Keep your social channels current and help customers find you through AI search."
      >
        <Link href="/pricing" className="ak-btn ak-btn-ghost">Compare plans and pricing</Link>
      </PageHeader>

      <section className="band pb-24 sm:pb-32">
        <div className="shell">
          <ul className="border-t border-[var(--rule)]">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 40} className="border-b border-[var(--rule)]">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid items-center gap-6 py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:py-10"
                >
                  <div className="flex h-40 items-center justify-center bg-[var(--bg-2)] p-6 transition-colors duration-300 group-hover:bg-[var(--bg-3)] md:h-44">
                    <Plate name={SERVICE_PLATE[s.slug]} fill className="h-full w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  <div className="max-w-[62ch]">
                    <h2 className="ak-display h-lg">{s.name}</h2>
                    <p className="mt-3 leading-relaxed text-[var(--fg-2)]">{s.summary}</p>
                    <span className="ak-arrow-link mt-4" aria-hidden="true">
                      Explore service <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Enterprise />
      <Closing />
    </>
  );
}
