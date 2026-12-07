import Link from "next/link";
import { Lockup } from "@/components/marketing/brand/mark";
import { CookieNotice } from "@/components/marketing/site/cookie-notice";
import { SiteFrame } from "@/components/marketing/site/site-frame";
import { pageMetadata, SITE_URL } from "@/lib/marketing/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Leave a Google Review | ArkiTech Solutions",
    description: "Share your experience working with ArkiTech Solutions by leaving a Google review.",
    path: "/review",
  }),
};

export default function ReviewPage() {
  return (
    <SiteFrame withChrome={false}>
      <div className="flex min-h-dvh flex-col px-5 pt-[max(1.75rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <header className="flex justify-center">
          <Link href="/" aria-label="ArkiTech Solutions, home">
            <Lockup compact />
          </Link>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center py-12 text-center sm:py-20">
          <h1 className="ak-display h-lg text-balance">Leave us a review</h1>
          <p className="mt-3 max-w-xs text-[var(--fg-2)]">
            We’d love to hear about your experience working with us.
          </p>
          <a
            href="https://g.page/r/CXg9X_h2__TiEBM/review"
            className="ak-btn ak-btn-primary mt-6 w-full max-w-xs sm:w-auto"
          >
            Leave a Google review
          </a>
        </main>

        <CookieNotice inline />

        <footer className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          <Link href="/legal/privacy" className="text-[var(--dim)] underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          <Link href="/legal/terms" className="text-[var(--dim)] underline-offset-4 hover:underline">
            Terms
          </Link>
        </footer>
      </div>
    </SiteFrame>
  );
}
