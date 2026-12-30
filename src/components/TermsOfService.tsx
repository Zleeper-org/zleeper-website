import React, { useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface TermsOfServiceProps {
  onBackToHome: () => void;
  onOpenPrivacy: () => void;
}

// The Terms of Service for zleeperglobal.com, the Zleeper CRS app, Zleepi and the
// reservation pages Zleeper runs for hotels. Written to match how the system works
// (billing in the API's property_subscription service, Zleepi credits, channel sync,
// guest payment links on Zleeper's Stripe account). The Privacy Policy is the other
// half: keep the two consistent, and update both dates on any change.
const EFFECTIVE_DATE = 'December 31, 2026';
const LAST_UPDATED = 'December 31, 2026';
const COMPANY = 'Zleeper Global';
const ABN = '61 643 159 884';
const ADDRESS = '1405 Botany Road, Botany NSW 2019, Australia';
const LEGAL_EMAIL = 'legal@zleeperglobal.com';
const SUPPORT_EMAIL = 'support@zleeperglobal.com';

const SECTIONS: { id: string; title: string }[] = [
  { id: 'agreement', title: 'About these Terms' },
  { id: 'definitions', title: 'Definitions' },
  { id: 'accounts', title: 'Accounts and Users' },
  { id: 'services', title: 'The Services' },
  { id: 'trial', title: 'Free plan and free trials' },
  { id: 'fees', title: 'Subscriptions, fees and payment' },
  { id: 'cancel', title: 'Cancellation and refunds' },
  { id: 'zleepi', title: 'Zleepi, automations and credits' },
  { id: 'channels', title: 'Channel connections and third-party services' },
  { id: 'guest-payments', title: 'Guest payments collected through Zleeper' },
  { id: 'data', title: 'Your data and content' },
  { id: 'use', title: 'Acceptable use' },
  { id: 'availability', title: 'Availability, support and backups' },
  { id: 'ip', title: 'Intellectual property' },
  { id: 'confidentiality', title: 'Confidentiality' },
  { id: 'warranties', title: 'Warranties and the Australian Consumer Law' },
  { id: 'liability', title: 'Limitation of liability' },
  { id: 'indemnities', title: 'Indemnities' },
  { id: 'termination', title: 'Suspension and termination' },
  { id: 'changes', title: 'Changes to the Services and these Terms' },
  { id: 'disputes', title: 'Governing law and disputes' },
  { id: 'general', title: 'General' },
  { id: 'contact', title: 'Contact us' },
];

const Section: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => {
  const s = SECTIONS[n - 1];
  return (
    <section id={s.id} className="space-y-4 pt-6 border-t border-slate-100 scroll-mt-28">
      <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
        <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">
          {n}
        </span>
        {s.title}
      </h2>
      <div className="space-y-4 sm:pl-9">{children}</div>
    </section>
  );
};

/** Numbered clauses (5.1, 5.2 ...) so both sides can refer to them. */
const Clauses: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <ol className="space-y-3">
    {React.Children.toArray(children).map((child, i) => (
      <li key={i} className="flex gap-3">
        <span className="font-extrabold text-slate-400 shrink-0 tabular-nums">
          {n}.{i + 1}
        </span>
        <div className="space-y-2">{child}</div>
      </li>
    ))}
  </ol>
);

const List: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="list-disc pl-5 space-y-1.5">{children}</ul>
);

const Mail: React.FC<{ to: string }> = ({ to }) => (
  <a href={`mailto:${to}`} className="text-[#0058bc] font-bold hover:underline">
    {to}
  </a>
);

export const TermsOfService: React.FC<TermsOfServiceProps> = ({ onBackToHome, onOpenPrivacy }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const PrivacyLink = () => (
    <a
      href="/privacy-policy"
      onClick={(e) => {
        e.preventDefault();
        onOpenPrivacy();
      }}
      className="text-[#0058bc] font-bold hover:underline"
    >
      Privacy Policy
    </a>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-12">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-2xl text-xs font-bold transition-all hover:-translate-x-1"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to Home
          </button>
          <div className="flex items-center gap-2.5">
            <ZleeperLogo className="w-8 h-8" />
            <span className="font-extrabold text-slate-900 text-lg">Zleeper Legal</span>
          </div>
        </div>

        {/* Title */}
        <div className="mt-8 mb-8">
          <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold rounded-full border border-blue-200 inline-block mb-3">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Terms of Service</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 mt-3">
            <span>
              Effective date: <strong>{EFFECTIVE_DATE}</strong>
            </span>
            <span className="hidden sm:inline">•</span>
            <span>
              Last updated: <strong>{LAST_UPDATED}</strong>
            </span>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
          {/* Summary */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200/60 space-y-3">
            <h2 className="font-extrabold text-slate-900 text-lg">The short version</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
              <li>Zleeper is business software for hotels and other accommodation providers.</li>
              <li>
                The CRS is free to use. The channel manager and some other features are paid monthly, in US dollars,
                and you can cancel at any time. There are no lock-in contracts.
              </li>
              <li>
                Your property, reservation and guest data stays yours. You can export it, and we delete it after you
                leave, as our Privacy Policy explains.
              </li>
              <li>
                Booking channels and other services are run by others. Please check your reservations and keep your
                rates and availability correct; we can&apos;t control what other services do.
              </li>
              <li>
                Zleepi&apos;s suggestions and automations act on the limits you set. Review them, as you would a
                colleague&apos;s work.
              </li>
              <li>
                Our liability is limited, for both sides, to the extent the law allows, and nothing here removes your
                rights under the Australian Consumer Law.
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              This summary is for convenience only. The full Terms below are what apply.
            </p>
          </div>

          {/* Contents */}
          <nav aria-label="Contents" className="p-5 rounded-2xl border border-slate-200/60">
            <h2 className="font-extrabold text-slate-900 mb-3">Contents</h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal pl-5">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[#0058bc] hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* 1 */}
          <Section n={1}>
            <Clauses n={1}>
              <p>
                These Terms of Service (&quot;Terms&quot;) are an agreement between {COMPANY} (ABN {ABN}), of {ADDRESS}{' '}
                (&quot;Zleeper&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;), and the business that
                creates or uses a Zleeper account (&quot;Customer&quot; or &quot;you&quot;).
              </p>
              <p>
                You accept these Terms when you create an account, tick a box or click a button that refers to them, or
                use the Services. If you accept them for a business, you confirm that you are authorised to bind it.
              </p>
              <p>
                The Services are for business use by accommodation providers and their staff. You confirm that you use
                them for business purposes and that you are at least 18 years old.
              </p>
              <p>
                Our <PrivacyLink /> explains how we handle personal information and forms part of these Terms. If you
                have a separate written agreement with us, it takes priority over these Terms where they conflict.
              </p>
            </Clauses>
          </Section>

          {/* 2 */}
          <Section n={2}>
            <List>
              <li>
                <strong>Services</strong>: our website at zleeperglobal.com, the Zleeper CRS web application (including
                the channel manager, booking calendar, reservations, rates, finance, billing, guest messages and guest
                reviews), Zleepi, booking engines and reservation pages we host for Customers, and related support.
              </li>
              <li>
                <strong>Platform</strong>: the Zleeper CRS web application.
              </li>
              <li>
                <strong>User</strong>: a person who uses the Platform under your account, such as an owner or staff
                member.
              </li>
              <li>
                <strong>Guest</strong>: a person who reserves or stays at your property.
              </li>
              <li>
                <strong>Channel</strong>: an online travel agency, metasearch site, wholesaler, global distribution
                system or other third-party sales channel that you connect to the Platform.
              </li>
              <li>
                <strong>Customer Data</strong>: the data and content you or your Users enter, upload or receive through
                the Services, including property information, rates, reservations and Guest data.
              </li>
              <li>
                <strong>Fees</strong>: the amounts payable for paid Services, including subscriptions and Zleepi credits.
              </li>
            </List>
          </Section>

          {/* 3 */}
          <Section n={3}>
            <Clauses n={3}>
              <p>
                You must give accurate account, property and billing information and keep it up to date. One account
                may manage one or more properties.
              </p>
              <p>
                You decide who your Users are and what they can access, using the roles and permissions in the
                Platform. You are responsible for your Users&apos; actions in the Services as if they were your own, and
                for removing access when a User leaves.
              </p>
              <p>
                Keep login details confidential, use strong passwords, and tell us promptly at{' '}
                <Mail to={SUPPORT_EMAIL} /> if you suspect unauthorised access. We are not responsible for loss caused
                by a User sharing their login details or failing to keep them secure.
              </p>
              <p>
                Our authorised staff may access your account where needed to provide support, investigate a problem,
                protect the Services or comply with law. They are bound by confidentiality.
              </p>
            </Clauses>
          </Section>

          {/* 4 */}
          <Section n={4}>
            <Clauses n={4}>
              <p>
                We grant you a non-exclusive, non-transferable right to use the Services for your own accommodation
                business during the term of your account, in line with these Terms.
              </p>
              <p>
                The features included in each plan are described on our website and in the Platform. Some features are
                free and some are paid (for example the channel manager and Zleepi credits).
              </p>
              <p>
                We improve the Services continually and may add, change or remove features. If we remove or materially
                reduce a paid feature you are using, we will give you at least 30 days&apos; notice, and you may cancel
                and receive a refund of any Fees you prepaid for the period after the change.
              </p>
              <p>
                Some features are labelled as beta, preview or early access. They are offered to try out, may change or
                stop, and are provided without the commitments in section 13.
              </p>
            </Clauses>
          </Section>

          {/* 5 */}
          <Section n={5}>
            <Clauses n={5}>
              <p>
                The free features of the Platform can be used without charge for as long as we offer them. We may set
                reasonable usage limits on free features, and we will tell you before we start charging for a feature
                you use for free; you are never charged for it without agreeing.
              </p>
              <p>
                Paid features may come with a free trial. The trial length is shown when it starts. Unless you cancel
                before the trial ends, the paid subscription starts after it, at the price shown to you, using the
                payment method you have added.
              </p>
            </Clauses>
          </Section>

          {/* 6 */}
          <Section n={6}>
            <Clauses n={6}>
              <p>
                Subscription prices are shown on our website and in the Platform. Unless agreed otherwise in writing,
                prices are per property per month, are based on the number of rooms or units in the property on the
                date each invoice is issued, and are charged in US dollars.
              </p>
              <p>
                Prices exclude taxes. Where the law requires it (for example Australian GST), we add the applicable tax
                to your invoice. You are responsible for any taxes, withholding or bank charges in your own country; if
                the law requires you to withhold tax, you must increase the payment so we receive the full amount
                invoiced.
              </p>
              <p>
                <strong>Card payments.</strong> If you pay by card, you authorise us and our payment processor to charge
                your saved card for each invoice when it is due, and for other Fees you order. If a charge fails, we may
                retry it, including on later days, and we will tell you so you can update your card.
              </p>
              <p>
                <strong>Bank transfer.</strong> If we agree that you pay by bank transfer, you must pay each invoice in
                full by its due date.
              </p>
              <p>
                <strong>Late payment.</strong> If an invoice is overdue, we will remind you. If it remains unpaid, we may,
                after giving you at least 7 days&apos; notice, suspend the paid Services for that property. If it is
                still unpaid 30 days after it first became overdue, we may stop the channel manager for that property;
                before we do, we will try to close the property on the connected Channels so they stop selling it. Free
                features and your access to your data continue while you settle the invoice.
              </p>
              <p>
                <strong>Price changes.</strong> We may change our prices by giving you at least 30 days&apos; notice by
                email or in the Platform. The new price applies from your first invoice after the notice period. If you
                do not agree, you may cancel before it takes effect.
              </p>
              <p>
                <strong>Invoice questions.</strong> If you believe an invoice is wrong, tell us within 60 days of its
                date. We will look into it in good faith and correct any error. You may withhold only the amount in
                genuine dispute while we do.
              </p>
            </Clauses>
          </Section>

          {/* 7 */}
          <Section n={7}>
            <Clauses n={7}>
              <p>
                You can cancel a paid subscription at any time in the Platform or by writing to{' '}
                <Mail to={SUPPORT_EMAIL} />. Cancellation takes effect at the end of the current billing period, and you
                keep the paid features until then. Any invoice for a period that has already started remains payable.
              </p>
              <p>
                Fees are not refundable for partly used billing periods, except where these Terms say otherwise or the
                law requires a refund.
              </p>
              <p>
                If we end the Services for convenience, or under section 4.3 or 20.2, we refund the Fees you prepaid for
                the period after the end date.
              </p>
            </Clauses>
          </Section>

          {/* 8 */}
          <Section n={8}>
            <Clauses n={8}>
              <p>
                Zleepi is an AI assistant that answers questions, suggests rates and replies, and can carry out tasks
                and automations (such as Autopilot and smart pricing) that you switch on.
              </p>
              <p>
                Zleepi&apos;s answers and actions are generated automatically and may be incomplete or wrong. You are
                responsible for: checking its suggestions before you rely on them; the settings and limits you give it
                (such as lowest and highest prices); the automations you switch on; and the replies you send to Guests.
                You can switch automations off at any time. When you switch an automation on, its actions within your
                settings are treated as actions taken on your instructions.
              </p>
              <p>
                <strong>Allowance and credits.</strong> Your plan may include a Zleepi allowance that renews each week.
                You can buy prepaid credits for use beyond the allowance. Credits are priced in US dollars, are used up
                as Zleepi works at the rates shown in the Platform, can be used only for Zleepi, have no cash value and
                cannot be transferred. When credit runs out, Zleepi and its automations pause until you top up.
              </p>
              <p>
                Credits do not expire while your account is open. Purchased credits are not refundable, except that we
                refund unused purchased credits if we close your account for convenience, stop offering Zleepi, or the
                law requires it. We will give at least 30 days&apos; notice before increasing the rates at which credits
                are used.
              </p>
            </Clauses>
          </Section>

          {/* 9 */}
          <Section n={9}>
            <Clauses n={9}>
              <p>
                The channel manager sends your rates, availability and restrictions to the Channels you connect and
                receives reservations, changes, cancellations, messages and reviews from them. It relies on the Channels
                and on the connectivity providers we use, which we do not control.
              </p>
              <p>
                Your contract with each Channel is between you and that Channel. You are responsible for complying with
                its terms, for the commissions and fees it charges you, and for the content, prices and policies you
                publish on it.
              </p>
              <p>
                Updates between the Platform and Channels are not always instant, and a Channel may reject, delay or
                change an update, go offline, or send incorrect or duplicate data. You are responsible for: setting up
                and mapping your rooms and rates correctly; keeping your inventory, rates and restrictions accurate;
                checking new reservations and any sync errors the Platform shows; and dealing with any overbooking,
                including relocating or compensating Guests.
              </p>
              <p>
                Other third-party services you use with the Services, such as payment processors, messaging apps and
                maps, are governed by their own terms. We are not responsible for them, for their availability, or for
                changes they make that affect the Services, but we will make reasonable efforts to keep our
                integrations working.
              </p>
            </Clauses>
          </Section>

          {/* 10 */}
          <Section n={10}>
            <Clauses n={10}>
              <p>
                Where you use the Services to collect payments from Guests (for example through a reservation payment
                link or your booking engine), you appoint us as your limited agent to receive those payments on your
                behalf through our payment processor. A Guest&apos;s payment to us is treated as payment to you, and the
                Guest&apos;s obligation to you is settled to that extent.
              </p>
              <p>
                You remain the seller of the stay. You are responsible for your prices, taxes, cancellation and refund
                policies, receipts and invoices to Guests, and for refunds, disputes and chargebacks.
              </p>
              <p>
                We pay the amounts we collect for you to the bank account you nominate, on the payout schedule shown in
                the Platform or agreed with you, less: payment processing fees; refunds you approve; chargebacks and
                related fees; and any overdue Fees you owe us, of which we will tell you.
              </p>
              <p>
                We may delay a payout, for as long as reasonably necessary, where we reasonably suspect fraud, where a
                payment is disputed, or where the law requires it. We will tell you why, unless the law prevents us.
              </p>
              <p>
                You must give correct bank details and tell us of changes. We are not responsible for a payout sent to
                the account details you gave us.
              </p>
            </Clauses>
          </Section>

          {/* 11 */}
          <Section n={11}>
            <Clauses n={11}>
              <p>
                You own your Customer Data. You grant us a non-exclusive, worldwide licence to host, copy, process,
                transmit and display it only as needed to provide, secure and support the Services for you, including
                sending it to the Channels and providers you connect, and as required by law.
              </p>
              <p>
                For Guest data, you are the controller and we are your processor, as described in our <PrivacyLink />.
                You are responsible for having a lawful basis to collect Guest data and share it with us and your
                Channels, for giving Guests your own privacy notice, and for getting any consent the law requires. We can
                provide a data processing agreement on request.
              </p>
              <p>
                You are responsible for the accuracy, quality and lawfulness of your Customer Data, including property
                descriptions, photos, prices and messages to Guests, and for having the rights to the photos and content
                you upload.
              </p>
              <p>
                We may create aggregated and de-identified data from use of the Services, which does not identify you,
                your property, your Users or any Guest, and use it to operate, analyse and improve the Services.
              </p>
              <p>
                If you send us suggestions or feedback, we may use them without any obligation to you.
              </p>
            </Clauses>
          </Section>

          {/* 12 */}
          <Section n={12}>
            <p>You must not, and must not allow anyone else to:</p>
            <List>
              <li>use the Services for anything unlawful, fraudulent, misleading or harmful;</li>
              <li>
                publish false or misleading property listings, prices or reviews, or discriminate against Guests in
                breach of law;
              </li>
              <li>send spam or unlawful marketing to Guests or others through the Services;</li>
              <li>
                upload malware, attempt to access accounts or data that are not yours, or test, probe or attack the
                security of the Services without our written permission;
              </li>
              <li>
                copy, scrape, resell, sublicense or provide the Services to third parties, except to manage properties
                you operate or manage, or as we agree in writing;
              </li>
              <li>
                reverse engineer or attempt to extract the source code of the Services, except to the extent the law
                allows despite this restriction;
              </li>
              <li>overload the Services or use them in a way that interferes with other Customers;</li>
              <li>use the Services to build a competing product, or to train AI models.</li>
            </List>
          </Section>

          {/* 13 */}
          <Section n={13}>
            <Clauses n={13}>
              <p>
                We use reasonable care and skill to keep the Services available, secure and working as described.
                Unless we agree a service level in writing, we do not promise that the Services will be uninterrupted or
                error-free.
              </p>
              <p>
                We may carry out maintenance, and will try to do so at quiet times and give notice of planned work that
                is likely to cause significant interruption.
              </p>
              <p>
                Support is available by email at <Mail to={SUPPORT_EMAIL} /> and through the channels shown on our
                website, during our normal business hours.
              </p>
              <p>
                We back up the Services regularly. You should also keep your own records of important information, such
                as reservations for upcoming stays, using the exports and reports in the Platform.
              </p>
            </Clauses>
          </Section>

          {/* 14 */}
          <Section n={14}>
            <Clauses n={14}>
              <p>
                We and our licensors own the Services, including the software, designs, Zleepi, documentation and the
                Zleeper name and logos. Except for the rights granted in these Terms, no rights are transferred to you.
              </p>
              <p>
                You may refer to Zleeper as your channel manager or software provider. You may not use our logos in a
                way that suggests endorsement without our permission.
              </p>
            </Clauses>
          </Section>

          {/* 15 */}
          <Section n={15}>
            <Clauses n={15}>
              <p>
                Each party will keep the other&apos;s confidential information confidential, use it only for the
                purposes of these Terms, and protect it with at least reasonable care. Confidential information includes
                Customer Data, non-public pricing and the non-public parts of the Services.
              </p>
              <p>
                This does not apply to information that is or becomes public through no fault of the receiving party,
                was already lawfully known to it, is independently developed, or must be disclosed by law (with notice
                to the other party where allowed).
              </p>
            </Clauses>
          </Section>

          {/* 16 */}
          <Section n={16}>
            <Clauses n={16}>
              <p>
                Our services come with guarantees that cannot be excluded under the Australian Consumer Law and similar
                laws in other countries. Nothing in these Terms excludes, restricts or modifies any right, remedy,
                guarantee or liability that cannot lawfully be excluded, restricted or modified.
              </p>
              <p>
                Where the law allows us to limit our liability for a failure to comply with such a guarantee, and the
                Services are not of a kind ordinarily acquired for personal, domestic or household use, our liability is
                limited, at our option, to supplying the Services again or paying the cost of having them supplied again.
              </p>
              <p>
                Apart from those guarantees and the commitments in these Terms, and to the extent permitted by law, the
                Services are provided &quot;as is&quot;, and we give no other warranty, express or implied, including
                any warranty that the Services will meet all of your requirements or that Zleepi&apos;s output, Channel
                data or reports will always be accurate.
              </p>
            </Clauses>
          </Section>

          {/* 17 */}
          <Section n={17}>
            <Clauses n={17}>
              <p>
                To the extent permitted by law, neither party is liable to the other for any indirect or consequential
                loss, or for loss of profits, revenue, reservations, business or goodwill, or the cost of relocating or
                compensating Guests, however caused, even if it was foreseeable.
              </p>
              <p>
                To the extent permitted by law, each party&apos;s total liability to the other arising out of or in
                connection with these Terms and the Services, in contract, tort (including negligence), under statute or
                otherwise, is limited to the greater of: (a) the Fees you paid us for the Services in the 12 months
                before the event giving rise to the liability; and (b) US$100.
              </p>
              <p>
                To the extent permitted by law, we are not liable for loss to the extent it is caused by: a Channel or
                other third-party service; incorrect Customer Data, mapping or settings; actions taken by you, your
                Users or Zleepi automations you switched on, within your settings; a User&apos;s failure to keep login
                details secure; your breach of these Terms; or events beyond our reasonable control.
              </p>
              <p>
                The limits in sections 17.1 and 17.2 do not apply to: your obligation to pay Fees; a party&apos;s
                liability under section 18; liability for fraud or wilful misconduct; or liability that cannot be
                limited by law.
              </p>
              <p>
                Each party&apos;s liability is reduced to the extent the other party, or its Users, caused or
                contributed to the loss, and each party must take reasonable steps to reduce its loss.
              </p>
            </Clauses>
          </Section>

          {/* 18 */}
          <Section n={18}>
            <Clauses n={18}>
              <p>
                You will defend and indemnify us against claims by third parties (including Guests, Channels and
                regulators) and resulting losses, to the extent they arise from: your Customer Data; your collection or
                use of Guest data in breach of law; your breach of a Channel&apos;s terms; or your or your Users&apos;
                breach of section 12.
              </p>
              <p>
                We will defend and indemnify you against claims by third parties that your use of the Services, in line
                with these Terms, infringes their intellectual property rights, and resulting losses. If such a claim is
                made, we may change the Services so they no longer infringe, get you the right to keep using them, or
                end the affected Services and refund prepaid Fees for them.
              </p>
              <p>
                The party seeking an indemnity must tell the other promptly about the claim, let it control the defence
                and settlement (but no settlement may admit fault for the indemnified party without its consent), and
                give reasonable help, at the indemnifying party&apos;s cost.
              </p>
            </Clauses>
          </Section>

          {/* 19 */}
          <Section n={19}>
            <Clauses n={19}>
              <p>
                You may stop using the Services and close your account at any time, subject to section 7.
              </p>
              <p>
                We may close your account for convenience by giving at least 30 days&apos; notice, with a refund under
                section 7.3.
              </p>
              <p>
                Either party may end these Terms by notice if the other materially breaches them and does not fix the
                breach within 14 days of being told about it.
              </p>
              <p>
                We may suspend access immediately, in whole or in part, where reasonably necessary to: prevent a serious
                security risk or harm to the Services, other Customers or Guests; stop serious misuse under section 12;
                or comply with law or a request from an authority. We will limit the suspension to what is necessary,
                tell you why (unless the law prevents us), and restore access once the reason is resolved.
              </p>
              <p>
                When your account closes, you can export your data for 30 days, and we then delete or anonymise it as
                described in our <PrivacyLink />. Fees owed up to the end date remain payable. Sections that by their
                nature should survive (including 6, 7, 10.3, 11, 15, 16, 17, 18, 21 and 22) survive.
              </p>
            </Clauses>
          </Section>

          {/* 20 */}
          <Section n={20}>
            <Clauses n={20}>
              <p>
                We may update these Terms from time to time. We will post the new version on this page and update the
                &quot;Last updated&quot; date.
              </p>
              <p>
                If a change materially reduces your rights or increases your obligations, we will tell you by email or
                in the Platform at least 30 days before it takes effect, unless the change is required sooner by law.
                If you do not agree, you may cancel before the change takes effect and receive a refund of Fees prepaid
                for the period after it. If you keep using the Services after the change takes effect, the new Terms
                apply.
              </p>
            </Clauses>
          </Section>

          {/* 21 */}
          <Section n={21}>
            <Clauses n={21}>
              <p>These Terms are governed by the laws of New South Wales, Australia.</p>
              <p>
                If a dispute arises, either party may give the other written notice of it. Senior representatives of
                both parties will then try in good faith to resolve it within 30 days.
              </p>
              <p>
                A dispute not resolved within that time will be finally resolved by arbitration administered by the
                Australian Centre for International Commercial Arbitration (ACICA) under its rules in force at the time,
                using its expedited procedure where it applies. There will be one arbitrator, the seat will be Sydney,
                Australia, the language will be English, and hearings may be held online. An arbitral award can be
                enforced in Australia, Indonesia and the other countries that are party to the New York Convention.
              </p>
              <p>
                Nothing in this section stops either party from seeking urgent injunctive relief from a court, bringing
                a claim in a small claims court or tribunal where it is eligible, or making a complaint to a regulator,
                and it does not limit any right you have under law that cannot be excluded.
              </p>
            </Clauses>
          </Section>

          {/* 22 */}
          <Section n={22}>
            <Clauses n={22}>
              <p>
                These Terms, the Privacy Policy and any order or plan details you accept form the entire agreement
                between us about the Services and replace any earlier understanding about them.
              </p>
              <p>
                You may not assign or transfer these Terms without our written consent, which we will not unreasonably
                withhold. We may assign them to an affiliate or to a successor in a merger, acquisition or sale of our
                business, and will tell you if we do.
              </p>
              <p>
                Neither party is liable for delay or failure caused by events beyond its reasonable control, such as
                natural disasters, outages of internet or cloud providers, Channel outages, or government action. The
                affected party will tell the other and take reasonable steps to resume performance.
              </p>
              <p>
                We send notices to the email address on your account or in the Platform. You send notices to{' '}
                <Mail to={LEGAL_EMAIL} />. A notice by email is received when it is sent, unless the sender receives a
                message that it was not delivered.
              </p>
              <p>
                If any part of these Terms is unenforceable, it is limited or removed to the minimum extent necessary,
                and the rest stays in force. A failure to enforce a right is not a waiver of it.
              </p>
              <p>
                The parties are independent contractors. Except under section 10, these Terms do not create a
                partnership, employment or agency relationship.
              </p>
              <p>
                These Terms may be offered in other languages for convenience. If versions differ, the English version
                applies, except where the law requires otherwise.
              </p>
            </Clauses>
          </Section>

          {/* 23 */}
          <Section n={23}>
            <p>For questions about these Terms, contact us:</p>
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg space-y-2">
              <h3 className="font-extrabold text-lg text-[#00d2ff]">{COMPANY}</h3>
              <p className="text-sm text-slate-300">
                ABN {ABN}
                <br />
                {ADDRESS}
              </p>
              <p className="text-sm text-slate-300">
                <strong>Legal notices:</strong>{' '}
                <a href={`mailto:${LEGAL_EMAIL}`} className="text-white hover:underline font-semibold">
                  {LEGAL_EMAIL}
                </a>
              </p>
              <p className="text-sm text-slate-300">
                <strong>Account and technical support:</strong>{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-white hover:underline font-semibold">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          </Section>
        </div>

        {/* Actions on the left: the chat button floats bottom right */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center gap-4">
          <button
            onClick={onBackToHome}
            className="px-6 py-2.5 bg-[#0058bc] hover:bg-[#004493] text-white text-xs font-extrabold rounded-xl transition-all shadow-md glow-primary flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Back to Home Page
          </button>
          <p className="text-xs text-slate-400">&copy; 2026 Zleeper. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};
