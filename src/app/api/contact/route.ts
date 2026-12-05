import { NextResponse } from "next/server";
import { z } from "zod";
import { sendBookingRequest, sendContactEmail } from "@/lib/email";
import { sendToPortal } from "@/lib/portal-intake";
import { BOOKING_BUDGETS, BOOKING_CURRENT_SITE, BOOKING_SERVICES, BOOKING_TIMELINES, ENTERPRISE_PROJECT_TYPES, CONTACT_SMS_CONSENT_TEXT, PREVIOUS_CONTACT_SMS_CONSENT_TEXT } from "@/lib/marketing/booking";
import { checkPhone } from "@/lib/phone";
import { prisma } from "@/lib/prisma";

// The get-started form posts its questionnaire here. The answers go to the
// studio inbox, the ArkiTech Portal and this app's CRM as a lead, before the
// visitor picks a time, so someone who closes the calendar is still someone
// we can follow up with.

const oneOf = (values: readonly string[]) => z.string().refine((v) => values.includes(v));

const contactFields = {
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  // Honeypot.
  website: z.string().max(200).optional(),
};

// Keep accepting selections from old forms left open across a deploy.
const previousServices = ["Growth Partnership", "Custom Websites", "Dashboards & CRM", "AEO & GEO Website Build", "Social Media Cross-Posting"];
const previousBudgets = ["Under $1,000", "$1,000 to $3,000", "$3,000 or more", "A monthly plan"];

const bookingSchema = z.object({
  ...contactFields,
  kind: z.literal("booking").default("booking"),
  phone: z.string().trim().min(7).max(40),
  business: z.string().trim().max(160).optional(),
  services: z.array(oneOf([...BOOKING_SERVICES, ...previousServices])).min(1).max(5),
  currentSite: oneOf(BOOKING_CURRENT_SITE.map((c) => c.value)).optional(),
  timeline: oneOf(BOOKING_TIMELINES.map((t) => t.value)),
  budget: oneOf([...BOOKING_BUDGETS.map((b) => b.value), ...previousBudgets]).optional(),
  message: z.string().trim().max(4_000).optional(),
  // An older tab may submit the bundled contact checkbox. Only the standalone
  // SMS checkbox qualifies as an SMS opt-in.
  smsOptIn: z.boolean().default(false),
  smsConsentText: z.enum([CONTACT_SMS_CONSENT_TEXT, PREVIOUS_CONTACT_SMS_CONSENT_TEXT]).optional(),
}).refine((data) => !data.smsOptIn || Boolean(data.smsConsentText));

const enterpriseSchema = z.object({
  ...contactFields,
  kind: z.literal("enterprise"),
  business: z.string().trim().min(1).max(160),
  projectType: z.enum(ENTERPRISE_PROJECT_TYPES),
  timeline: z.string().trim().max(120).optional(),
  briefUrl: z.string().trim().url().max(350).refine((url) => /^https?:\/\//i.test(url)).optional(),
  message: z.string().trim().min(1).max(1400),
}).transform((data) => ({
  ...data,
  services: [data.projectType],
  phone: undefined,
  currentSite: undefined,
  budget: undefined,
  smsOptIn: false,
  smsConsentText: undefined,
}));

const inquirySchema = z.union([bookingSchema, enterpriseSchema]);

// The dialog before the questionnaire, still open in someone's tab mid-deploy.
const plainSchema = z.object({
  name: z.string().trim().max(200).optional(),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(4_000),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  const inquiry = inquirySchema.safeParse(body);
  if (!inquiry.success) {
    if (body && typeof body === "object" && ("services" in body || "kind" in body)) {
      return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
    }
    const plain = plainSchema.safeParse(body);
    if (!plain.success) return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
    await sendContactEmail({ fromEmail: plain.data.email, subject: plain.data.name || "New project inquiry", message: plain.data.message });
    return NextResponse.json({ ok: true });
  }

  const data = inquiry.data;
  if (data.website?.trim()) return NextResponse.json({ ok: true });

  const enterprise = data.kind === "enterprise";
  const inquiryType = enterprise ? "Enterprise inquiry" : "Website enquiry";
  const briefUrl = enterprise ? data.briefUrl : undefined;
  const phone = checkPhone(data.phone);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const smsConsentText = data.smsOptIn ? data.smsConsentText : undefined;
  // Keep consent and structured answers first so they survive the portal's
  // intake note limit even when the visitor writes a long message.
  const inquiryDetails = [
    smsConsentText
      ? `SMS consent: opted in at ${new Date().toISOString()} from IP ${ip}: "${smsConsentText}"`
      : "SMS consent: no opt-in for this inquiry.",
    enterprise ? "Enterprise inquiry" : null,
    `${enterprise ? "Project type" : "Looking for"}: ${data.services.join(", ")}`,
    data.currentSite ? `Website today: ${data.currentSite}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    data.budget ? `Budget: ${data.budget}` : null,
    briefUrl ? `Project brief or RFP: ${briefUrl}` : null,
    data.message ? `
What they said:
${data.message}` : null,
    enterprise ? null : "They were shown the booking calendar next, so check for a booked call.",
  ]
    .filter(Boolean)
    .join("\n");

  const note = [
    `${inquiryType} form on arkitech-sol.com`,
    `Contact: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${phone.national ?? data.phone}` : null,
    "",
    inquiryDetails,
  ].filter((line) => line !== null).join("\n");

  // Any one landing is enough: the inbox and the two CRMs back each other up.
  const [mail, lead, portal] = await Promise.allSettled([
    sendBookingRequest({
      enterprise,
      briefUrl,
      name: data.name,
      email: data.email,
      phone: phone?.national ?? data.phone,
      business: data.business,
      services: data.services,
      currentSite: data.currentSite,
      timeline: data.timeline,
      budget: data.budget,
      message: data.message,
      smsConsentText,
    }).then((res) => {
      if (res.error) throw new Error(res.error.message);
    }),
    prisma.lead.create({
      data: {
        businessName: data.business || `${data.name} (website enquiry)`,
        category: inquiryType,
        email: data.email,
        phone: phone?.e164 ?? data.phone,
        status: "NEW",
        priority: "PRIORITY",
        source: enterprise ? "website-enterprise" : "website-booking",
        notes: note,
      },
      select: { id: true },
    }),
    sendToPortal({
      company: data.business || undefined,
      name: data.name,
      email: data.email,
      phone: phone?.e164 ?? data.phone,
      message: inquiryDetails,
    }),
  ]);

  for (const [label, result] of [["email", mail], ["lead", lead], ["ArkiTech Portal", portal]] as const) {
    if (result.status === "rejected") {
      console.error(`[Website inquiry] ${label} failed:`, result.reason instanceof Error ? result.reason.message : "unknown error");
    }
  }
  if (mail.status === "rejected" && lead.status === "rejected" && portal.status === "rejected") {
    return NextResponse.json({ error: "That didn't send." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
