import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function Enterprise({ compact = false }: { compact?: boolean }) {
  const inquiryLink = (
    <Link href="/enterprise-inquiry" className="ak-btn ak-btn-primary">Discuss an enterprise project</Link>
  );

  if (compact) {
    return (
      <section id="enterprise" aria-labelledby="enterprise-title" className="band section-tight scroll-mt-20">
        <div className="shell">
          <div className="grid items-center gap-6 border-y border-[var(--rule)] py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10">
            <div>
              <h2 id="enterprise-title" className="ak-display h-md">Enterprise websites and digital systems</h2>
              <p className="mt-3 max-w-[58ch] text-[var(--fg-2)]">
                We scope websites, portals, and internal tools around your teams, requirements, and existing systems.
              </p>
            </div>
            <div>{inquiryLink}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="enterprise" aria-labelledby="enterprise-title" className="band-2 section scroll-mt-20">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="enterprise-title" className="ak-display h-xl max-w-[17ch]">Enterprise websites and digital systems.</h2>
          <p className="ak-lede mt-6 max-w-[45ch]">
            For institutions, nonprofits, and organizations coordinating across teams. We scope websites, portals,
            and internal tools around your stakeholders, workflows, and existing systems.
          </p>
          <div className="mt-8">{inquiryLink}</div>
        </div>

        <div>
          <dl className="border-y border-[var(--rule)]">
            <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-5">
              <dt className="font-semibold">Scope and approvals</dt>
              <dd className="text-[var(--fg-2)]">Define priorities, accessibility requirements, and what each team needs to approve.</dd>
            </div>
            <div className="grid gap-2 border-t border-[var(--rule)] py-5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-5">
              <dt className="font-semibold">Design and integration</dt>
              <dd className="text-[var(--fg-2)]">Build around your content, user roles, and the tools your staff already use.</dd>
            </div>
            <div className="grid gap-2 border-t border-[var(--rule)] py-5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-5">
              <dt className="font-semibold">Launch and handoff</dt>
              <dd className="text-[var(--fg-2)]">Plan testing, migration, and staff training so your team can run the site after launch.</dd>
            </div>
          </dl>
          <Link
            href="/work/vermont-comforts-of-home"
            className="text-link mt-5 inline-flex items-center gap-2 text-[var(--fg)]"
          >
            See our work for Vermont Comforts of Home
            <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
