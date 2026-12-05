import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ContactButton } from "@/components/marketing/site/contact-context";

export function Enterprise() {
  return (
    <section id="enterprise" aria-labelledby="enterprise-title" className="band-2 section">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="enterprise-title" className="ak-display h-xl max-w-[17ch]">Enterprise websites and digital systems.</h2>
          <p className="ak-lede mt-6 max-w-[45ch]">
            For institutions, nonprofits, and organizations coordinating across teams. We scope websites, portals,
            and internal tools around your stakeholders, workflows, and existing systems.
          </p>
          <div className="mt-8">
            <ContactButton>Discuss an enterprise project</ContactButton>
          </div>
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
