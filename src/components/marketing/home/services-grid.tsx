import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Plate } from "@/components/marketing/art/plate";
import { Reveal } from "@/components/marketing/site/reveal";
import { SERVICE_PLATE } from "@/lib/marketing/art";
import { services } from "@/lib/services-content";

const LAYOUT: Record<string, { art: string; tone: "raised" | "night"; detail: string }> = {
  "social-cross-posting": {
    art: "h-44",
    tone: "raised",
    detail: "Coordinated publishing across your social channels",
  },
  "ai-search": {
    art: "h-44",
    tone: "night",
    detail: "Search strategy and content built around real questions",
  },
};

export function ServicesGrid() {
  return (
    <section id="services" className="band section">
      <div className="shell">
        <div className="max-w-3xl">
          <h2 className="ak-display h-xl">Social posting and AI search.</h2>
          <p className="ak-lede mt-6 max-w-[52ch]">
            Share business updates across your social channels and create pages that AI search tools can find and cite.
          </p>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2">
          {services.map((s, i) => {
            const l = LAYOUT[s.slug];
            return (
              <Reveal as="li" key={s.slug} delay={i * 70}>
                <Link
                  href={`/services/${s.slug}`}
                  className={clsx(
                    "group relative isolate flex h-full flex-col overflow-hidden border p-7 transition-colors duration-300 sm:p-8",
                    l.tone === "raised" && "border-transparent bg-[var(--bg-2)] hover:border-[var(--rule-strong)]",
                    l.tone === "night" && "band-night border-transparent",
                  )}
                >
                  <div className="relative z-10 max-w-[30rem]">
                    <h3 className="ak-display h-md">{s.name}</h3>
                    <p className="mt-3 text-[var(--fg-2)]">{s.tagline}.</p>
                  </div>
                  <div className={clsx("relative my-7", l.art)}>
                    <Plate
                      fill
                      name={SERVICE_PLATE[s.slug]}
                      className="absolute inset-0 h-full w-full opacity-60 transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
                    />
                  </div>
                  <div className="relative z-10 mt-auto flex items-end justify-between gap-6">
                    <p className="text-sm text-[var(--dim)]">
                      {l.detail}
                    </p>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--rule-strong)] transition-colors duration-300 group-hover:border-[var(--lamp)] group-hover:bg-[var(--lamp)] group-hover:text-[var(--ink)]">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
