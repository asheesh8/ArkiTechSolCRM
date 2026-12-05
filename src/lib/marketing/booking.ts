/**
 * The questions the get-started form asks before the calendar. The dialog
 * renders these and /api/contact accepts only these, so a changed option is
 * one edit here.
 */
export const BOOKING_SERVICES = ["Website", "Marketing", "Visibility", "Not sure yet"] as const;

export const ENTERPRISE_PROJECT_TYPES = [
  "Website redesign or migration",
  "Portal or internal tool",
  "Systems integration",
  "Other or still scoping",
] as const;

// Accepted from forms left open before the general intake was shortened.
export const BOOKING_CURRENT_SITE = [
  { value: "No website yet", hint: null },
  { value: "Yes, but it needs work", hint: "Slow, dated, or not bringing in leads" },
  { value: "Yes, and it works well", hint: "We want to add to it" },
] as const;

export const BOOKING_TIMELINES = [
  { value: "As soon as possible", hint: null },
  { value: "Within a month", hint: null },
  { value: "In 1-3 months", hint: null },
  { value: "Just exploring", hint: null },
] as const;

export const BOOKING_BUDGETS = [
  { value: "Under $300", hint: null },
  { value: "$300–$999", hint: "(Monthly plans start here)" },
  { value: "$1,000–$2,999", hint: null },
  { value: "$3,000–$9,999", hint: null },
  { value: "$10,000–$19,999", hint: null },
  { value: "$20,000 or more", hint: "(Enterprise)" },
  { value: "Not sure yet", hint: null },
] as const;

// The API records the exact SMS language shown at the time of opt-in.
export const CONTACT_SMS_CONSENT_TEXT =
  "I agree to receive text messages from ArkiTech Solutions at the number I provided about this request and, if I become a client, a follow-up review request about the service I received. Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to opt out. SMS consent is optional.";

// Keep the wording from older browser tabs so their inquiries can still be
// submitted and their consent covers only the scope they actually saw.
export const PREVIOUS_CONTACT_SMS_CONSENT_TEXT =
  "I agree to receive text messages from ArkiTech Solutions about this request at the number I provided. Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to opt out. SMS consent is optional.";

/**
 * Where people pick a time once they've answered: the 30-minute meeting on
 * the studio's Calendly (calendly.com/arkitechsolutions). Linking the event
 * rather than the profile opens straight on the date picker. If the event is
 * renamed in Calendly, its link changes here too. NEXT_PUBLIC_BOOKING_URL
 * overrides it.
 */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "https://calendly.com/arkitechsolutions/30min";

/**
 * The booking page as it goes in the iframe. Calendly takes the visitor's
 * name and email so they don't type them twice, and the embed flags that drop
 * its cookie banner and fit it to the frame. Google's appointment pages need
 * ?gv=true instead.
 */
export function bookingEmbedUrl(url: string, who?: { name?: string; email?: string }) {
  try {
    const u = new URL(url);
    if (u.hostname.endsWith("calendly.com")) {
      u.searchParams.set("embed_type", "Inline");
      u.searchParams.set("embed_domain", window.location.hostname);
      u.searchParams.set("hide_gdpr_banner", "1");
      if (who?.name) u.searchParams.set("name", who.name);
      if (who?.email) u.searchParams.set("email", who.email);
    }
    if (u.hostname === "calendar.google.com" && u.pathname.includes("/appointments/")) u.searchParams.set("gv", "true");
    return u.toString();
  } catch {
    return url;
  }
}
