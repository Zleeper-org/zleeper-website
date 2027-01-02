import React, { useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

// The privacy policy for zleeperglobal.com, the Zleeper CRS app, Zleepi and the
// reservation pages Zleeper runs for hotels. It describes what the system actually
// does (see the CRS and API repos): change it whenever a new kind of data, a new
// category of provider or a new tracking tool is added, and update both dates.
const EFFECTIVE_DATE = 'December 31, 2026';
const LAST_UPDATED = 'January 3, 2027';
const PRIVACY_EMAIL = 'privacy@zleeperglobal.com';
const SUPPORT_EMAIL = 'support@zleeperglobal.com';
// The business that runs Zleeper, bills Customers and owns the Stripe account.
const COMPANY = 'Zleeper Global';
const ABN = '61 643 159 884';
const ADDRESS = '1405 Botany Road, Botany NSW 2019, Australia';

const SECTIONS: { id: string; title: string }[] = [
  { id: 'who-we-are', title: 'Who we are and what this policy covers' },
  { id: 'roles', title: 'Our role: controller and processor' },
  { id: 'collect', title: 'Information we collect' },
  { id: 'use', title: 'How we use information and our legal bases' },
  { id: 'zleepi', title: 'Zleepi, our AI assistant' },
  { id: 'share', title: 'How we share information' },
  { id: 'cookies', title: 'Cookies and similar technologies' },
  { id: 'transfers', title: 'International data transfers' },
  { id: 'retention', title: 'How long we keep information' },
  { id: 'security', title: 'How we protect information' },
  { id: 'rights', title: 'Your privacy rights' },
  { id: 'regional', title: 'Additional information for certain regions' },
  { id: 'hotels', title: 'Responsibilities of hotels using Zleeper' },
  { id: 'third-party', title: 'Third-party websites and services' },
  { id: 'children', title: 'Children' },
  { id: 'liability', title: 'Limits of this policy' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us and complaints' },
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

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60">
    <h3 className="font-extrabold text-slate-900 mb-2">{title}</h3>
    <div className="text-sm text-slate-600 space-y-2">{children}</div>
  </div>
);

const List: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ul className="list-disc pl-5 space-y-1.5">{children}</ul>
);

const Mail: React.FC<{ to: string }> = ({ to }) => (
  <a href={`mailto:${to}`} className="text-[#0058bc] font-bold hover:underline">
    {to}
  </a>
);

const ExtLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#0058bc] font-bold hover:underline">
    {children}
  </a>
);

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBackToHome }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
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
              <li>
                Zleeper is software for hotels and other accommodation providers. We collect what we need to run your
                account, keep your channels in sync and bill for our services.
              </li>
              <li>
                Guest and reservation data belongs to the hotel. We process it only on the hotel&apos;s instructions, and
                the hotel decides what is collected from its guests and why.
              </li>
              <li>We do not sell personal information, and we never use guest data for our own advertising.</li>
              <li>
                Payment cards are handled by our PCI DSS certified payment processor. We do not store complete card
                numbers or security codes.
              </li>
              <li>
                Advertising cookies from Google and Meta are used only if you accept them in our cookie banner, and
                you can change your choice at any time.
              </li>
              <li>
                You can ask to see, correct, export or delete your information by writing to{' '}
                <Mail to={PRIVACY_EMAIL} />.
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              This summary is for convenience only. The full policy below is what applies.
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
            <p>
              This Privacy Policy explains how {COMPANY} (ABN {ABN}), of {ADDRESS} (&quot;Zleeper&quot;,
              &quot;we&quot;, &quot;us&quot; or &quot;our&quot;), collects, uses, shares and protects personal
              information. It applies to:
            </p>
            <List>
              <li>our website at zleeperglobal.com, including the sign-up, demo request and contact forms;</li>
              <li>
                the Zleeper CRS web application, including the channel manager, booking calendar, reservations, rates,
                billing, finance reports, guest messages and guest reviews (together, the &quot;Platform&quot;);
              </li>
              <li>Zleepi, the AI assistant in the Platform and, where offered, in messaging apps;</li>
              <li>reservation pages and booking engines we host for hotels, where guests reserve directly;</li>
              <li>our emails, support, sales and marketing communications.</li>
            </List>
            <p>
              In this policy, &quot;Customer&quot; or &quot;hotel&quot; means a business that uses the Platform, such as
              a hotel, villa, guesthouse or property manager. &quot;User&quot; means a person who logs in to the
              Platform for a Customer, such as an owner or a staff member. &quot;Guest&quot; means a person who reserves
              or stays at a Customer&apos;s property.
            </p>
            <p>
              Your use of the Platform is also governed by our{' '}
              <a href="/terms-of-service" className="text-[#0058bc] font-bold hover:underline">
                Terms of Service
              </a>{' '}
              or your agreement with us. If there is a
              conflict about how we process Guest data on a Customer&apos;s behalf, the agreement with that Customer
              (including any data processing terms) takes priority over this policy.
            </p>
          </Section>

          {/* 2 */}
          <Section n={2}>
            <Card title="When Zleeper is the controller">
              <p>
                We decide how and why personal information is used, and we are responsible for it, for: website
                visitors; people who sign up or request a demo; Users&apos; account and login information; billing and
                payment records for our subscriptions and Zleepi credits; support and sales conversations; marketing;
                and security and usage logs of the Platform.
              </p>
            </Card>
            <Card title="When Zleeper is a processor for the hotel">
              <p>
                Guest and reservation information in the Platform is processed on behalf of the hotel. This includes
                information received from booking channels, entered by the hotel or submitted through a hotel&apos;s
                booking engine, and guest messages and reviews. The hotel is the controller (in some laws called the
                &quot;personal data controller&quot; or the &quot;business&quot;) and decides what is collected and why.
                We act as its processor (or &quot;service provider&quot;), use this data only to provide the Platform to
                that hotel, and follow its documented instructions.
              </p>
              <p>
                <strong>If you are a Guest</strong>, the hotel you reserved with is responsible for your information and
                its own privacy notice applies. Please send requests about your reservation data to the hotel first. If
                you write to us, we will pass your request to the hotel and help it respond, as the law requires.
              </p>
            </Card>
          </Section>

          {/* 3 */}
          <Section n={3}>
            <Card title="A. Information you give us">
              <List>
                <li>
                  <strong>Sign-up and account:</strong> name, business email, phone number, password (stored only as a
                  one-way hash), property name, property type, location and number of rooms.
                </li>
                <li>
                  <strong>Users and team members:</strong> names, email addresses, phone numbers, roles and permissions
                  of the people a Customer invites to its account.
                </li>
                <li>
                  <strong>Property information:</strong> property address and contact details, room types, rates,
                  availability, photos, descriptions, policies, add-ons and the channel connections you set up.
                </li>
                <li>
                  <strong>Billing:</strong> billing contact, company and tax details, subscription plan, invoices,
                  payment status and payment method. Card details are entered directly into our payment
                  processor&apos;s secure form; we receive only a reference to the card, its brand, last four digits and
                  expiry date.
                </li>
                <li>
                  <strong>Finance records:</strong> revenue, expenses, payouts and other figures you enter or that the
                  Platform calculates from your reservations.
                </li>
                <li>
                  <strong>Communications:</strong> messages, emails, calls, chats and messaging-app conversations with
                  our team or with Zleepi, demo requests, feedback and survey answers.
                </li>
              </List>
            </Card>
            <Card title="B. Guest and reservation information (processed for hotels)">
              <List>
                <li>
                  Guest name, email, phone number, address, country, preferred language, number of guests, special
                  requests and notes.
                </li>
                <li>
                  Reservation details: dates, room, rate, price, taxes, fees, add-ons, booking channel, channel
                  reservation number, status, cancellations and payment status.
                </li>
                <li>
                  Messages between the hotel and its Guests sent through connected booking channels, and Guest reviews
                  published on those channels.
                </li>
                <li>
                  Payment card details that some booking channels send for the hotel to charge (including virtual
                  cards). These are made available to the hotel for that purpose only. They are removed from our logs,
                  and we do not store complete card numbers or security codes.
                </li>
              </List>
              <p>
                The Platform is not designed for sensitive information such as health data, religion, government
                identification numbers or biometric data. Hotels should not enter it in free-text fields unless the law
                allows it and they have any consent required.
              </p>
            </Card>
            <Card title="C. Information collected automatically">
              <List>
                <li>
                  <strong>Device and log data:</strong> IP address, browser and device type, operating system, language,
                  pages and screens viewed, actions taken, referring page, and date and time of access.
                </li>
                <li>
                  <strong>Security data:</strong> login times, session activity, failed login attempts and the
                  information needed to detect misuse.
                </li>
                <li>
                  <strong>Cookies and similar technologies:</strong> see section 7.
                </li>
              </List>
            </Card>
            <Card title="D. Information from other sources">
              <List>
                <li>
                  <strong>Booking channels and integration partners:</strong> reservations, messages, reviews and
                  connection status, when a hotel connects its channels to Zleeper.
                </li>
                <li>
                  <strong>Our payment processor:</strong> confirmation that a payment succeeded, failed or was refunded.
                </li>
                <li>
                  <strong>Advertising platforms:</strong> if you respond to one of our ads (for example a lead form on
                  Facebook or Instagram), the details you submit and which ad you responded to.
                </li>
                <li>
                  <strong>Your colleagues:</strong> when a Customer adds you as a User of its account.
                </li>
              </List>
            </Card>
          </Section>

          {/* 4 */}
          <Section n={4}>
            <p>
              We use personal information only for the purposes below, each with a legal basis where the law requires
              one:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th className="p-3 font-extrabold">Purpose</th>
                    <th className="p-3 font-extrabold">Legal basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-3">
                      Create and run your account; provide the channel manager, calendar, reservations, rates, booking
                      engine, finance and messaging features; sync data with the channels you connect
                    </td>
                    <td className="p-3">Performance of our contract with you; for Guest data, the hotel&apos;s instructions</td>
                  </tr>
                  <tr>
                    <td className="p-3">Bill subscriptions and Zleepi credits, collect payments and prevent payment fraud</td>
                    <td className="p-3">Performance of contract; legitimate interests; legal obligations</td>
                  </tr>
                  <tr>
                    <td className="p-3">
                      Send service messages: reservation alerts, security notices, invoices, payment reminders and
                      changes to the service or this policy
                    </td>
                    <td className="p-3">Performance of contract; legitimate interests</td>
                  </tr>
                  <tr>
                    <td className="p-3">Answer questions and provide support, onboarding and training</td>
                    <td className="p-3">Performance of contract; legitimate interests</td>
                  </tr>
                  <tr>
                    <td className="p-3">
                      Keep the Platform secure and reliable: authentication, detecting abuse and unauthorised access,
                      fixing errors, backups
                    </td>
                    <td className="p-3">Legitimate interests; legal obligations</td>
                  </tr>
                  <tr>
                    <td className="p-3">
                      Understand how the Platform is used and improve it, using aggregated or de-identified data where
                      possible
                    </td>
                    <td className="p-3">Legitimate interests</td>
                  </tr>
                  <tr>
                    <td className="p-3">Send marketing about Zleeper, and measure and improve our advertising</td>
                    <td className="p-3">
                      Consent where the law requires it; otherwise legitimate interests. You can opt out at any time.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3">
                      Comply with laws, tax and accounting rules and lawful requests from authorities; establish,
                      exercise or defend legal claims; enforce our terms
                    </td>
                    <td className="p-3">Legal obligations; legitimate interests</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              We do not use Guest data for our own marketing or advertising, and we do not combine it across hotels to
              build profiles of Guests. We do not make decisions that have legal or similarly significant effects on
              anyone based solely on automated processing.
            </p>
          </Section>

          {/* 5 */}
          <Section n={5}>
            <p>
              Zleepi helps Users set up their property, understand their figures, suggest rates and draft replies. When
              you use Zleepi, your questions and the property, reservation and message information needed to answer
              them are sent to the AI model providers we use to generate a response.
            </p>
            <List>
              <li>
                Our AI model providers process this information only to provide their service to us, under commercial
                terms that do not allow them to use it to train their models.
              </li>
              <li>We do not use Guest personal information to train AI models.</li>
              <li>
                We keep Zleepi conversations and the property notes Zleepi learns so that it can keep helping you. You
                can ask us to delete them.
              </li>
              <li>
                Zleepi&apos;s answers are generated automatically and may be incomplete or wrong. They are suggestions
                only. You are responsible for checking any rate, reply, setting or figure before you rely on it, apply it
                or send it to a Guest.
              </li>
              <li>Please do not share passwords, card numbers or sensitive personal information with Zleepi.</li>
            </List>
          </Section>

          {/* 6 */}
          <Section n={6}>
            <p className="font-semibold text-slate-800">
              We do not sell personal information for money, and we do not rent or trade lists of Guests or Users.
            </p>
            <p>We share personal information only with:</p>
            <List>
              <li>
                <strong>Booking channels and distribution partners</strong> (such as online travel agencies) that a hotel
                connects, so that rates, availability, reservations and messages stay in sync. This happens on the
                hotel&apos;s instructions. Once information is with a channel, the channel&apos;s own privacy policy
                applies to it.
              </li>
              <li>
                <strong>Service providers who work for us</strong>, under contracts that require them to protect the
                information and use it only to provide their services to us. These include providers of cloud hosting,
                databases and file storage; channel connectivity; payment processing; email and messaging delivery; AI
                models; security and error monitoring; and customer support tools.
              </li>
              <li>
                <strong>Advertising and measurement partners</strong> (Google and Meta) through the tools described in
                section 7, to measure and improve our own ads. When you sign up, request a demo or start a paid
                subscription, and you have accepted advertising cookies, we may send Meta your contact details in
                scrambled (hashed) form to match it to our ad. We never send them Guest data.
              </li>
              <li>
                <strong>Other Users of the same account</strong>, according to the roles and permissions the Customer
                sets.
              </li>
              <li>
                <strong>Our authorised staff</strong>, who may access an account when needed to provide support, fix a
                problem, or keep the Platform secure, under confidentiality obligations.
              </li>
              <li>
                <strong>Authorities and others where the law requires it</strong>, such as in response to a valid court
                order or a request from a regulator, or where needed to protect the rights, safety or property of
                Zleeper, our Customers, Guests or the public. Where allowed, we will tell the affected Customer first.
              </li>
              <li>
                <strong>A buyer or successor</strong>, if Zleeper is involved in a merger, acquisition, financing or sale
                of assets. The information would remain protected by this policy, and we will tell you before it becomes
                subject to a different privacy policy.
              </li>
              <li>
                <strong>Anyone else, with your consent</strong> or at your direction.
              </li>
            </List>
            <p>
              Customers can request a current list of the categories and locations of our service providers
              (sub-processors) at <Mail to={PRIVACY_EMAIL} />.
            </p>
          </Section>

          {/* 7 */}
          <Section n={7}>
            <p>
              Cookies are small files stored by your browser. We also use similar technologies such as local storage
              and tracking pixels (together, &quot;cookies&quot;).
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th className="p-3 font-extrabold">Type</th>
                    <th className="p-3 font-extrabold">What it does</th>
                    <th className="p-3 font-extrabold">Where</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-3 font-semibold text-slate-800">Strictly necessary</td>
                    <td className="p-3">
                      Keeps you logged in (an access cookie that lasts up to 12 hours and a refresh cookie that lasts up
                      to 30 days), logs you out after a period of inactivity, remembers your language and your cookie
                      choice (for 12 months), and saves screen settings in your browser. The Platform cannot work
                      without these.
                    </td>
                    <td className="p-3">Platform and website</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800">Advertising and measurement</td>
                    <td className="p-3">
                      Only if you accept them. The Google tag (Google Tag Manager and Google Ads) and the Meta Pixel tell
                      us which ads led people to sign up or subscribe, so we can measure and improve our campaigns.
                      Google and Meta may combine this with other information they hold, under their own privacy
                      policies. Our website also remembers in your browser, for up to 30 days, which ad, campaign or site
                      first brought you to us. If you then create an account, we save that with your account so we can see
                      which campaigns bring us customers. It is deleted from your browser if you reject advertising
                      cookies, and from our records when your account is deleted.
                    </td>
                    <td className="p-3">
                      Website; on the Platform, the Google tag, and the Meta Pixel on the page shown after subscribing
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-800">Usage statistics (no cookies)</td>
                    <td className="p-3">
                      Counts page visits so we can see which pages are used most. It sets no cookies, stores nothing on
                      your device and does not identify you: we only see totals, such as visits per page, country and
                      device type.
                    </td>
                    <td className="p-3">
                      Website (Vercel Web Analytics) and Platform (Cloudflare Web Analytics)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>Your choices.</strong> We ask for your consent before using advertising cookies, wherever you
              are. Until you accept, the Meta Pixel does not load and we send Meta nothing about your visit, and Google
              stores nothing on your device: Google&apos;s consent mode may still send it limited signals without
              cookies (for example that a page was viewed or a sign-up happened), which Google uses to estimate ad
              results without identifying you. You can change your choice at any time with the &quot;Cookie
              settings&quot; link at the bottom of our website; your choice applies to both the website and the
              Platform. You can also block or delete cookies in your browser and manage ad personalisation in{' '}
              <ExtLink href="https://myadcenter.google.com">Google&apos;s My Ad Center</ExtLink> and in your Facebook or
              Instagram ad preferences. Blocking strictly necessary cookies will stop you from logging in.
            </p>
          </Section>

          {/* 8 */}
          <Section n={8}>
            <p>
              Zleeper is based in Australia and serves hotels in many countries, including Indonesia, and our team and
              service providers are located in several countries. Your information may therefore be stored or
              processed outside the country where you live, including in Australia and in other countries whose data
              protection laws differ from yours.
            </p>
            <p>
              When we transfer personal information across borders, we take the steps the applicable law requires, such
              as using the European Commission&apos;s Standard Contractual Clauses (with the UK addendum), relying on
              adequacy decisions, or making sure the recipient protects the information to a standard comparable to the
              law where it was collected. For personal data collected in Indonesia, we transfer it outside Indonesia
              only as Law No. 27 of 2022 allows: to a country or recipient with an adequate or higher level of
              protection, with appropriate safeguards, or with consent. You can ask us for more information about these
              safeguards.
            </p>
          </Section>

          {/* 9 */}
          <Section n={9}>
            <p>We keep personal information only for as long as we need it for the purposes in this policy:</p>
            <List>
              <li>
                <strong>Account, property and Guest data:</strong> for as long as the Customer&apos;s account is active.
                After an account is closed, we delete or anonymise this data within 90 days, unless the Customer asks us
                to delete it sooner or the law requires us to keep part of it.
              </li>
              <li>
                <strong>Billing, invoices and payment records:</strong> for as long as tax and accounting laws require,
                generally between 5 and 10 years.
              </li>
              <li>
                <strong>Channel synchronisation logs:</strong> 30 days.
              </li>
              <li>
                <strong>Security and access logs:</strong> for a limited period, generally no longer than 12 months,
                unless needed to investigate an incident.
              </li>
              <li>
                <strong>Marketing and leads:</strong> until you unsubscribe or ask us to delete them, and no longer than
                24 months after our last contact with you.
              </li>
              <li>
                <strong>Backups:</strong> deleted data may remain in encrypted backups for a short time until they are
                overwritten in the normal cycle. It is not used for any other purpose.
              </li>
            </List>
            <p>
              We may keep information longer where needed to resolve a dispute, enforce our agreements or comply with a
              legal obligation. We may keep aggregated or anonymised information that no longer identifies anyone.
            </p>
          </Section>

          {/* 10 */}
          <Section n={10}>
            <p>We use technical and organisational measures designed to protect personal information, including:</p>
            <List>
              <li>encryption of data in transit (HTTPS/TLS) between your browser, the Platform and our providers;</li>
              <li>passwords stored only as salted one-way hashes, never in readable form;</li>
              <li>login sessions that expire, and automatic logout after a period of inactivity;</li>
              <li>roles and permissions, so each User sees only what the Customer allows;</li>
              <li>removal of passwords, tokens and card details from our logs;</li>
              <li>card payments handled by a PCI DSS Level 1 certified payment processor;</li>
              <li>staff access limited to those who need it, under confidentiality obligations.</li>
            </List>
            <p>
              No system is completely secure, and we cannot guarantee that information will never be accessed,
              disclosed or lost through an attack or failure beyond our reasonable control. Customers are responsible
              for keeping their own devices and login details secure, choosing strong passwords, and removing Users who
              no longer need access.
            </p>
            <p>
              <strong>If a breach happens</strong>, we will act quickly to contain it, and we will notify affected
              Customers, individuals and authorities without undue delay and within the time limits the applicable law
              sets. We will help Customers meet their own notification obligations for Guest data.
            </p>
          </Section>

          {/* 11 */}
          <Section n={11}>
            <p>Depending on where you live, you may have the right to:</p>
            <List>
              <li>know what personal information we hold about you and get a copy of it;</li>
              <li>correct information that is wrong or incomplete;</li>
              <li>ask us to delete your information;</li>
              <li>receive your information in a portable format, or have it sent to another service;</li>
              <li>object to, or ask us to restrict, certain processing, including direct marketing;</li>
              <li>withdraw consent at any time, without affecting processing that happened before;</li>
              <li>opt out of targeted advertising and of any &quot;sale&quot; or &quot;sharing&quot; of personal information;</li>
              <li>not be treated differently for using your rights;</li>
              <li>complain to a data protection authority.</li>
            </List>
            <p>
              To use your rights, write to <Mail to={PRIVACY_EMAIL} />. Users can also view and update much of their
              information directly in the Platform. We will confirm your identity before acting on a request (for
              example by asking you to reply from the email address on the account), and we will respond within the time
              the law requires, usually within 30 days. Where the law allows, you may use an authorised agent; we may ask
              for proof of their authority.
            </p>
            <p>
              Some rights have legal limits. For example, we may need to keep certain records for tax purposes, and we
              cannot act on a Guest&apos;s request about reservation data without involving the hotel that controls it.
              If we cannot fully meet a request, we will tell you why. Requests are free, but where the law allows we
              may refuse, or charge a reasonable fee for, requests that are clearly unfounded or excessive.
            </p>
            <p>
              You can unsubscribe from marketing emails at any time using the link in each email. You will still receive
              the service messages needed to run your account.
            </p>
          </Section>

          {/* 12 */}
          <Section n={12}>
            <Card title="European Economic Area, United Kingdom and Switzerland">
              <p>
                The legal bases in section 4 apply under the GDPR and UK GDPR. Where we rely on legitimate interests, you
                can ask us how we balanced them against your rights. You may complain to the supervisory authority in the
                country where you live or work, or where an alleged infringement took place.
              </p>
            </Card>
            <Card title="Indonesia">
              <p>
                We process personal data in line with Law No. 27 of 2022 on Personal Data Protection and its
                implementing regulations. You may exercise the rights of data subjects set out in that law. Where the law
                requires it, we will notify you and the authority in writing within 3 x 24 hours of becoming aware of a
                personal data protection failure.
              </p>
            </Card>
            <Card title="Australia">
              <p>
                We handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy
                Principles, including the Notifiable Data Breaches scheme. If you are not satisfied with our response to
                a complaint, you may contact the Office of the Australian Information Commissioner (oaic.gov.au).
              </p>
            </Card>
            <Card title="United States, including California">
              <p>
                In the last 12 months we collected the categories of information described in section 3: identifiers,
                commercial information, internet activity, approximate location derived from IP address, and
                professional information. We use and disclose them for the business purposes in sections 4 and 6. We do
                not sell personal information for money. Our use of advertising cookies on our website may be considered
                &quot;selling&quot; or &quot;sharing&quot; for cross-context behavioural advertising under some state
                laws; you can opt out by refusing or deleting those cookies or by writing to us. We do not knowingly sell
                or share the information of anyone under 16, and we do not use sensitive personal information for
                purposes that would give you a right to limit its use.
              </p>
            </Card>
            <Card title="Other countries in Asia-Pacific">
              <p>
                Where local laws apply, such as Singapore&apos;s PDPA, Thailand&apos;s PDPA, Vietnam&apos;s personal data
                protection rules, Japan&apos;s APPI, Korea&apos;s PIPA or China&apos;s PIPL, we handle personal
                information as those laws require, and you may exercise the rights they give you by contacting us. Where
                a law requires your separate consent for a transfer or a particular use, we will ask for it.
              </p>
            </Card>
          </Section>

          {/* 13 */}
          <Section n={13}>
            <p>
              Each Customer controls the Guest data it puts into, or receives through, the Platform. Each Customer is
              responsible for:
            </p>
            <List>
              <li>having a lawful basis to collect Guest data and to share it with us and with the channels it connects;</li>
              <li>giving Guests a privacy notice that explains how their data is used, including through Zleeper;</li>
              <li>getting any consent its local law requires, for example to send marketing to Guests;</li>
              <li>the accuracy and lawfulness of the information and content it enters, uploads or sends to Guests;</li>
              <li>the actions of its own Users, and keeping their login details secure;</li>
              <li>responding to Guests&apos; privacy requests, with our help where needed;</li>
              <li>complying with the guest registration, record-keeping and reporting laws that apply to it.</li>
            </List>
            <p>
              Customers who need a data processing agreement can request one at <Mail to={PRIVACY_EMAIL} />.
            </p>
          </Section>

          {/* 14 */}
          <Section n={14}>
            <p>
              The Platform connects to, and our website links to, services run by others, such as booking channels,
              payment pages, maps, messaging apps and social networks. Those services collect and use information under
              their own terms and privacy policies, which we do not control. We are not responsible for their content or
              privacy practices, and we encourage you to read their policies.
            </p>
          </Section>

          {/* 15 */}
          <Section n={15}>
            <p>
              Our website and the Platform are for businesses and are not directed to children. We do not knowingly
              collect personal information from anyone under 18 for our own purposes. Reservations managed by a hotel
              may include children travelling with adults; that information is controlled by the hotel. If you believe
              a child has given us personal information, contact us and we will delete it.
            </p>
          </Section>

          {/* 16 */}
          <Section n={16}>
            <p>
              This policy explains how we handle personal information. It does not create contractual rights or
              obligations beyond those required by law. Our liability to Customers for the Platform, including in
              relation to data, is set out in our{' '}
              <a href="/terms-of-service" className="text-[#0058bc] font-bold hover:underline">
                Terms of Service
              </a>{' '}
              or our agreement with the Customer.
            </p>
            <p>
              To the extent permitted by applicable law, Zleeper is not responsible for loss or damage caused by: the
              acts or omissions of Customers, their Users or Guests; information that a Customer or User chooses to
              share, publish or send; the practices of booking channels and other third-party services that a Customer
              connects or that we link to; unauthorised access resulting from a User&apos;s failure to keep login details
              secure; or events beyond our reasonable control.
            </p>
            <p>
              Nothing in this policy excludes or limits any right you have, or any liability we have, that cannot be
              excluded or limited under the law that applies to you, including consumer and data protection laws.
            </p>
            <p>
              This policy is governed by the laws of New South Wales, Australia. This does not take away the protection
              of the data protection laws of the country where you live, or your right to complain to its data
              protection authority.
            </p>
          </Section>

          {/* 17 */}
          <Section n={17}>
            <p>
              We may update this policy when our services, our providers or the law change. We will post the new version
              on this page and update the &quot;Last updated&quot; date. If a change materially affects how we use your
              personal information, we will tell Customers by email or in the Platform at least 14 days before it takes
              effect, unless the law requires the change sooner. Where the law requires your consent to a change, we will
              ask for it.
            </p>
            <p>
              This policy may be offered in other languages for convenience. If versions differ, the English version
              applies.
            </p>
          </Section>

          {/* 18 */}
          <Section n={18}>
            <p>For questions, requests or complaints about this policy or your personal information, contact us:</p>
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg space-y-2">
              <h3 className="font-extrabold text-lg text-[#00d2ff]">{COMPANY}</h3>
              <p className="text-sm text-slate-300">
                ABN {ABN}
                <br />
                {ADDRESS}
              </p>
              <p className="text-sm text-slate-300">
                <strong>Privacy requests and complaints:</strong>{' '}
                <a href={`mailto:${PRIVACY_EMAIL}`} className="text-white hover:underline font-semibold">
                  {PRIVACY_EMAIL}
                </a>
              </p>
              <p className="text-sm text-slate-300">
                <strong>Account and technical support:</strong>{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-white hover:underline font-semibold">
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <p className="text-sm text-slate-300">
                <strong>Website:</strong>{' '}
                <a
                  href="https://zleeperglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00d2ff] hover:underline font-semibold"
                >
                  zleeperglobal.com
                </a>
              </p>
            </div>
            <p>
              We will look into every complaint and reply in writing. If you are not satisfied with our answer, you may
              contact the data protection authority where you live.
            </p>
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
