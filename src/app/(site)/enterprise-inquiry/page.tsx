import { EnterpriseInquiryForm } from "@/components/marketing/site/enterprise-inquiry-form";
import { PageHeader } from "@/components/marketing/site/page-header";
import { pageMetadata } from "@/lib/marketing/seo";
import { SITE } from "@/lib/marketing/site";

export const metadata = pageMetadata({
  title: "Enterprise Project Inquiry | ArkiTech Solutions",
  description: "Tell ArkiTech Solutions about your organization’s website, portal, or systems integration project.",
  path: "/enterprise-inquiry",
});

export default function EnterpriseInquiryPage() {
  return (
    <>
      <PageHeader
        back={{ href: "/#enterprise", label: "Enterprise projects" }}
        title="Tell us about your project"
        lede="For organizations planning a website, portal, or digital system. Share your goals and any requirements your team is working with."
        wide
      />
      <div className="band pb-20 sm:pb-28">
        <div className="shell grid gap-10 border-t border-[var(--rule)] pt-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-20">
          <EnterpriseInquiryForm />
          <aside className="self-start border-t border-[var(--rule)] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h2 className="ak-display h-md">What happens next</h2>
            <p className="mt-3 max-w-[38ch] text-[var(--fg-2)]">
              We’ll review your scope and email you about next steps. You can also send your brief directly.
            </p>
            <a href={`mailto:${SITE.email}`} className="text-link mt-4 inline-block break-all text-[var(--fg)]">{SITE.email}</a>
          </aside>
        </div>
      </div>
    </>
  );
}
