import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/marketing/site/page-header";
import { pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: "Leave a Google Review | ArkiTech Solutions",
  description: "Share your experience working with ArkiTech Solutions by leaving a Google review.",
  path: "/review",
});

export default function ReviewPage() {
  return (
    <PageHeader
      title="Leave us a review"
      lede="Worked with ArkiTech Solutions? We’d appreciate hearing about your experience."
      backdrop
    >
      <a href="https://g.page/r/CXg9X_h2__TiEBM/review" className="ak-btn ak-btn-primary">
        Leave a Google review <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </PageHeader>
  );
}
