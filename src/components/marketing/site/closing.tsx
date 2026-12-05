"use client";

import { Phone } from "@phosphor-icons/react";
import { useContact } from "@/components/marketing/site/contact-context";
import { CTA_LABEL, SITE } from "@/lib/marketing/site";

/**
 * The bookend to the hero: the same view of Burlington, now with every light
 * on. The page opens at dusk and closes at night.
 */
export function Closing({
  title = "Let’s talk about your project.",
  body = "Share a few details, then pick a time to talk.",
}: {
  title?: string;
  body?: string;
}) {
  const { open } = useContact();
  return (
    <section className="band-night relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/burlington-night.jpg"
        alt=""
        width={1920}
        height={1080}
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-bottom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(to right, rgba(12,17,24,0.94) 0%, rgba(12,17,24,0.8) 38%, rgba(12,17,24,0.25) 75%, rgba(12,17,24,0.1) 100%), linear-gradient(to bottom, rgba(12,17,24,0.7), rgba(12,17,24,0) 40%)" }}
      />
      <div className="shell flex min-h-[26rem] flex-col justify-center py-20 sm:py-24">
        <h2 className="ak-display h-hero max-w-[18ch]">{title}</h2>
        <p className="ak-lede mt-7 max-w-[46ch]">{body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="button" onClick={open} className="ak-btn ak-btn-primary">
            {CTA_LABEL}
          </button>
          <a href={SITE.phoneHref} className="ak-btn ak-btn-ghost">
            <Phone size={16} aria-hidden="true" />
            <span className="figure">{SITE.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
