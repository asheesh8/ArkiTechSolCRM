import { Bullet, Bullets, Callout, ContactBlock, DocHeader, InlineLink, P, StudioEmail, Section, Subhead } from "@/components/marketing/legal/prose";
import { pageMetadata } from "@/lib/marketing/seo";
import { SITE } from "@/lib/marketing/site";
import { SMS_CONSENT, SMS_PROGRAM, SMS_SENDER } from "@/lib/sms-program";

export const metadata = pageMetadata({
  title: "SMS Terms | ArkiTech Solutions",
  description:
    "SMS terms for ArkiTech Portal staff alerts, website inquiries, and client review requests. Consent, frequency, support, and privacy.",
  path: "/legal/sms",
});

const strong = "font-semibold text-[var(--fg)]";

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="mt-4 border-l-2 border-[var(--accent)] bg-[var(--bg-2)] px-5 py-4 text-[0.98rem] leading-relaxed text-[var(--fg)]">
      {children}
    </blockquote>
  );
}

export default function SmsTermsPage() {
  return (
    <article>
      <DocHeader title="SMS Terms" updated="December 7, 2026" active="sms" />

      <P>
        These SMS Terms describe internal lead alerts and customer texts from {SMS_SENDER}{" "}(&ldquo;ArkiTech,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;). They explain who receives these messages, how to opt in, and how to stop them. They supplement our{" "}
        <InlineLink href="/legal/privacy">Privacy Policy</InlineLink> and <InlineLink href="/legal/terms">Terms of Service</InlineLink>.
      </P>

      <Section id="program" title="1. Internal Lead Alerts">
        <Bullets>
          <Bullet>
            <strong className={strong}>Sender:</strong> {SMS_SENDER}.
          </Bullet>
          <Bullet>
            <strong className={strong}>Program:</strong> {SMS_PROGRAM}.
          </Bullet>
          <Bullet>
            <strong className={strong}>Who receives messages:</strong> ArkiTech team members who opt in. Customers, prospects, and website visitors are not
            enrolled in this program.
          </Bullet>
          <Bullet>
            <strong className={strong}>Message types:</strong> internal alerts when someone submits a contact form on the ArkiTech website.
          </Bullet>
        </Bullets>
      </Section>

      <Section id="consent" title="2. How to Opt In">
        <P>
          Staff can use the Portal without enrolling. To opt in, sign in and open{" "}
          <InlineLink href="https://www.arkitech.dev/account">Account and Security</InlineLink>. Under SMS alerts, enter your mobile number, check the
          box next to the following statement, and select Save preference.
        </P>
        <Quote>{SMS_CONSENT}</Quote>
        <P>
          The checkbox is unchecked by default. We record the account, the mobile number, and the time of opt-in. The Portal confirms on screen when
          it saves the preference, with an &ldquo;SMS opt-in confirmed&rdquo; popup.
        </P>
      </Section>

      <Section id="frequency" title="3. Message Frequency and Rates">
        <P>
          Internal alert frequency varies as leads arrive. Customer message frequency varies with your inquiry and whether you receive services.
        </P>
        <P>
          Message and data rates may apply according to your mobile carrier&rsquo;s plan. ArkiTech does not charge for text messages. Carriers are not
          liable for delayed or undelivered messages, and delivery depends on your carrier and device.
        </P>
      </Section>

      <Section id="keywords" title="4. Opt-Out and Help">
        <P>
          Reply <strong className={strong}>STOP</strong> to opt out at any time, or <strong className={strong}>HELP</strong> for help. Staff can also
          opt out in <InlineLink href="https://www.arkitech.dev/account">Account and Security</InlineLink> by unchecking SMS alerts and saving the
          preference.
        </P>
      </Section>

      <Section id="privacy" title="5. Privacy">
        <Callout>
          No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
        </Callout>
        <P>
          We use mobile numbers and SMS opt-in status solely to send the messages you requested and honor opt-out requests. We share information
          with support-service subcontractors such as Twilio solely as necessary for message delivery and opt-in/opt-out compliance. SMS opt-in data
          and consent are excluded from all other third-party sharing. See our <InlineLink href="/legal/privacy">Privacy Policy</InlineLink> for details.
        </P>
      </Section>

      <Section id="customers" title="6. Customers and Website Visitors">
        <P>
          When you send an inquiry on our website, you can opt in to texts about your inquiry and, if you become a client, a follow-up request to review
          the service you received. Only clients who received services and agreed to review requests are eligible for those messages. SMS consent is
          optional. Message frequency varies. Message and data rates may apply. Reply <strong className={strong}>HELP</strong> for help or{" "}
          <strong className={strong}>STOP</strong> to opt out.
        </P>
      </Section>

      <Section id="contact" title="7. Support and Contact">
        <P>
          For help with messages you have received, reply <strong className={strong}>HELP</strong> to any message, call{" "}
          <a href={SITE.phoneHref} className="text-link text-[var(--fg)]">
            {SITE.phone}
          </a>
          , or email <StudioEmail />.
        </P>
        <Subhead>Contact</Subhead>
        <ContactBlock />
      </Section>
    </article>
  );
}
