import { Bullet, Bullets, Callout, InlineLink, P, StudioEmail, Section, Subhead } from "@/components/marketing/legal/prose";
import { SITE } from "@/lib/marketing/site";
import { SMS_CONSENT, SMS_PROGRAM, SMS_SENDER } from "@/lib/sms-program";

const strong = "font-semibold text-[var(--fg)]";

function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="mt-4 border-l-2 border-[var(--accent)] bg-[var(--bg-2)] px-5 py-4 text-[0.98rem] leading-relaxed text-[var(--fg)]">
      {children}
    </blockquote>
  );
}

export function SmsTerms() {
  return (
    <Section id="sms-terms" title="SMS Terms">
      <P>
        These SMS Terms describe internal lead alerts and customer texts from {SMS_SENDER}{" "}(&ldquo;ArkiTech,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;). Our <InlineLink href="/legal/privacy">Privacy Policy</InlineLink> also applies.
      </P>

      <Subhead>Internal Lead Alerts</Subhead>
      <Bullets>
        <Bullet>
          <strong className={strong}>Sender:</strong> {SMS_SENDER}.
        </Bullet>
        <Bullet>
          <strong className={strong}>Program:</strong> {SMS_PROGRAM}.
        </Bullet>
        <Bullet>
          <strong className={strong}>Who receives messages:</strong> ArkiTech team members who opt in.
        </Bullet>
        <Bullet>
          <strong className={strong}>Message types:</strong> internal alerts when someone submits a contact form on the ArkiTech website.
        </Bullet>
      </Bullets>

      <Subhead>How to Opt In</Subhead>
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

      <Subhead>Message Frequency and Rates</Subhead>
      <P>
        Internal alert frequency varies as leads arrive. Customer message frequency varies with your inquiry and whether you receive services.
      </P>
      <P>
        Message and data rates may apply according to your mobile carrier&rsquo;s plan. ArkiTech does not charge for text messages. Carriers are not
        liable for delayed or undelivered messages, and delivery depends on your carrier and device.
      </P>

      <Subhead>Opt-Out and Help</Subhead>
      <P>
        Reply <strong className={strong}>STOP</strong> to opt out at any time, or <strong className={strong}>HELP</strong> for help. Staff can also
        opt out in <InlineLink href="https://www.arkitech.dev/account">Account and Security</InlineLink> by unchecking SMS alerts and saving the
        preference.
      </P>

      <Subhead>Privacy</Subhead>
      <Callout>
        No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
      </Callout>
      <P>
        We use mobile numbers and SMS opt-in status solely to send the messages you requested and honor opt-out requests. We share information
        with support-service subcontractors such as Twilio solely as necessary for message delivery and opt-in/opt-out compliance. SMS opt-in data
        and consent are excluded from all other third-party sharing. See our <InlineLink href="/legal/privacy">Privacy Policy</InlineLink> for details.
      </P>

      <Subhead>Customers and Website Visitors</Subhead>
      <P>
        When you send an inquiry on our website, you can opt in to texts about your inquiry and, if you become a client, a follow-up request to review
        the service you received. Only clients who received services and agreed to review requests are eligible for those messages. SMS consent is
        optional. Message frequency varies. Message and data rates may apply. Reply <strong className={strong}>HELP</strong> for help or{" "}
        <strong className={strong}>STOP</strong> to opt out.
      </P>

      <Subhead>Support and Contact</Subhead>
      <P>
        For help with messages you have received, reply <strong className={strong}>HELP</strong> to any message, call{" "}
        <a href={SITE.phoneHref} className="text-link text-[var(--fg)]">
          {SITE.phone}
        </a>
        , or email <StudioEmail />.
      </P>
    </Section>
  );
}
