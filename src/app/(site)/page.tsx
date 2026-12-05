import { Hero } from "@/components/marketing/home/hero";
import { WorkShowcase } from "@/components/marketing/home/work-showcase";
import { ServicesGrid } from "@/components/marketing/home/services-grid";
import { Enterprise } from "@/components/marketing/home/enterprise";
import { Closing } from "@/components/marketing/site/closing";
import { PageView } from "@/components/marketing/site/page-view";
import { pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: "Burlington, VT Web Design, Local SEO & AEO/GEO | ArkiTech",
  description:
    "ArkiTech Solutions builds fast custom websites, manages Google Business Profiles and reviews, and builds AEO & GEO pages for Burlington, Vermont businesses.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <PageView site="arkitech-landing" />
      <Hero />
      <WorkShowcase />
      <ServicesGrid />
      <Enterprise />
      <Closing />
    </>
  );
}
