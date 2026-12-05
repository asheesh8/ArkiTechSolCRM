import Link from "next/link";
import { PageHeader } from "@/components/marketing/site/page-header";
import { PlanCard } from "@/components/marketing/pricing/plan-card";
import { Closing } from "@/components/marketing/site/closing";
import { Enterprise } from "@/components/marketing/home/enterprise";
import { ContactButton } from "@/components/marketing/site/contact-context";
import { GROUPS, loadPlans } from "@/lib/marketing/plans";
import { plansIn } from "@/lib/marketing/plan-display";
import { breadcrumbJsonLd, faqJsonLd, offerJsonLd, pageMetadata, SITE_URL } from "@/lib/marketing/seo";
import { pricingQuestions } from "@/lib/marketing/faq";
import { OwnerTodo } from "@/components/marketing/site/owner-todo";
import { JsonLd } from "@/components/marketing/seo/json-ld";

export const metadata = pageMetadata({
  title: "Website, Google Business Profile & AEO Pricing | ArkiTech",
  description:
    "Compare ArkiTech’s ReviewReady, Growth Partnership, and Custom AEO & GEO Website Build. See monthly rates and request a quote for a custom build.",
  path: "/pricing",
});


// Prices live in the database and owners change them from CRM settings,
// which also revalidates this path directly.
export const revalidate = 300;

export default async function PricingPage() {
  const all = await loadPlans();
  const plans = plansIn(all, "plans");
  const [planGroup] = GROUPS;
  const questions = pricingQuestions();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Pricing", path: "/pricing" }]),
          {
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            name: "ArkiTech Solutions plans",
            url: `${SITE_URL}/pricing`,
            itemListElement: plans.map(offerJsonLd),
          },
          faqJsonLd(questions),
        ]}
      />
      <PageHeader
        kicker="Website, Google Business Profile & AEO pricing"
        title="What it costs."
        lede="Get a website and review management with ReviewReady, or add Google Business Profile posts, social cross-posting, and monthly reporting with Growth Partnership."
      >
        <ContactButton />
      </PageHeader>

      <section className="band">
        <div className="shell">
          <h2 className="sr-only">{planGroup.label}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <Enterprise compact />

      <section className="band-2 section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="ak-display h-lg">Questions about price</p>
            <p className="mt-6 max-w-[40ch] text-[var(--fg-2)]">
              More answers in the <Link href="/resources#faq" className="text-link text-[var(--fg)]">FAQ</Link>, and the details of each plan on the{" "}
              <Link href="/services" className="text-link text-[var(--fg)]">services</Link> pages.
            </p>
          </div>
          <div className="grid gap-10">
            {questions.map((item) => (
              <div key={item.q} className="border-t border-[var(--rule-strong)] pt-6">
                <h2 className="ak-display text-[1.6rem] leading-tight">{item.q}</h2>
                <p className="mt-3 leading-relaxed text-[var(--fg-2)]">{item.a}</p>
                {item.todo ? <OwnerTodo>{item.todo}</OwnerTodo> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closing title="Not sure which plan?" body="Tell us where your business is now. We'll say which plan fits, or whether you need one at all." />
    </>
  );
}
