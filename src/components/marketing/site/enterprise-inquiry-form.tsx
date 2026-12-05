"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { trackGoogleEvent } from "@/lib/google-tag";
import { ENTERPRISE_PROJECT_TYPES } from "@/lib/marketing/booking";
import { SITE } from "@/lib/marketing/site";

export function EnterpriseInquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const { briefUrl, ...answers } = fields;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...answers,
          kind: "enterprise",
          briefUrl: typeof briefUrl === "string" ? briefUrl.trim() || undefined : undefined,
        }),
      });
      if (!response.ok) throw new Error("Could not send inquiry");
      trackGoogleEvent("generate_lead", { lead_source: "enterprise-inquiry" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div>
        <h2 ref={confirmation} tabIndex={-1} className="ak-display h-lg">Inquiry received</h2>
        <p className="mt-4 text-[var(--fg-2)]">We’ll review your project details and follow up by email.</p>
        <Link href="/#enterprise" className="ak-arrow-link mt-6">Back to enterprise projects</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enterprise-name" className="field-label">Your name</label>
          <input id="enterprise-name" name="name" autoComplete="name" required maxLength={120} className="field" />
        </div>
        <div>
          <label htmlFor="enterprise-email" className="field-label">Work email</label>
          <input id="enterprise-email" name="email" type="email" autoComplete="email" required maxLength={200} className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="enterprise-organization" className="field-label">Organization</label>
        <input id="enterprise-organization" name="business" autoComplete="organization" required maxLength={160} className="field" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enterprise-project" className="field-label">Project type</label>
          <select id="enterprise-project" name="projectType" required defaultValue="" className="field">
            <option value="" disabled>Choose a project type</option>
            {ENTERPRISE_PROJECT_TYPES.map((type) => <option key={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="enterprise-timeline" className="field-label">
            Target date <span className="font-normal text-[var(--dim)]">(optional)</span>
          </label>
          <input id="enterprise-timeline" name="timeline" maxLength={120} className="field" placeholder="Launch or proposal deadline" />
        </div>
      </div>
      <div>
        <label htmlFor="enterprise-message" className="field-label">Project goals and requirements</label>
        <textarea
          id="enterprise-message"
          name="message"
          rows={5}
          required
          maxLength={1400}
          className="field resize-y"
          placeholder="What are you trying to achieve? Include any accessibility, integration, or approval requirements."
        />
      </div>
      <div>
        <label htmlFor="enterprise-brief" className="field-label">
          Project brief or RFP link <span className="font-normal text-[var(--dim)]">(optional)</span>
        </label>
        <input id="enterprise-brief" name="briefUrl" type="url" pattern="https?://.+" maxLength={350} className="field" placeholder="https://" />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
      {status === "error" ? (
        <p role="alert" className="field-error">
          We couldn’t send your inquiry. Try again or email <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      ) : null}
      <button type="submit" disabled={status === "sending"} className="ak-btn ak-btn-primary w-fit">
        {status === "sending" ? "Sending inquiry…" : "Send enterprise inquiry"}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
