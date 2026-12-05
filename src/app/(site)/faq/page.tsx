import { PageHeader } from "@/components/marketing/site/page-header";
import { FaqSearch } from "@/components/marketing/faq/faq-search";
import { Closing } from "@/components/marketing/site/closing";
import { JsonLd } from "@/components/marketing/seo/json-ld";
import { loadPlans } from "@/lib/marketing/plans";
import { faqGroups } from "@/lib/marketing/faq";
import { SITE } from "@/lib/marketing/site";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: "Website Design FAQ: Cost, Ownership, Timelines | ArkiTech",
  description:
    "Straight answers on what ArkiTech costs, contracts and ownership, AEO and GEO, Google Business Profile and reviews, build times, and optional client portal access.",
  path: "/faq",
});

// The money answers quote live prices.
export const revalidate = 300;

export default async function FaqPage() {
  const groups = faqGroups(await loadPlans());

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "FAQ", path: "/faq" }]), faqJsonLd(groups.flatMap((g) => g.items))]} />
      <PageHeader
        title="Frequently asked questions"
        wide
        lede={
          <>
            Find answers about our plans, website builds, reviews, and AI search. You can also call{" "}
            <a href={SITE.phoneHref} className="text-link text-[var(--fg)]">{SITE.phone}</a>.
          </>
        }
      />
      <FaqSearch groups={groups} />
      <Closing />
    </>
  );
}
