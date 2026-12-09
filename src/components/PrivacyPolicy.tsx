import React, { useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBackToHome }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pt-24 pb-20 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-12">
        {/* Navigation / Header bar */}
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

        {/* Hero title */}
        <div className="mt-8 mb-10">
          <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold rounded-full border border-blue-200 inline-block mb-3">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 mt-3">
            <span>Effective Date: <strong>August 9, 2026</strong></span>
            <span className="hidden sm:inline">•</span>
            <span>Last Updated: <strong>August 9, 2026</strong></span>
          </div>
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
          <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-200/60">
            At Zleeper (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we are committed to protecting your privacy and ensuring the security of the personal information handled through our Channel Management and Front Office Software System (the &quot;Platform&quot;).
          </p>

          <p>
            This Privacy Policy describes how we collect, use, store, and share information when you visit our website, register for an account, interact with our marketing (including Meta Lead Ads), or use our SaaS platform services.
          </p>

          {/* Section 1 */}
          <section className="space-y-4 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">1</span>
              Information We Collect
            </h2>

            <div className="space-y-4 pl-2 sm:pl-9">
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60">
                <h3 className="font-extrabold text-slate-900 mb-1">
                  A. Information You Provide Directly to Us (B2B Leads &amp; Customers)
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm">
                  <li><strong>Account &amp; Contact Data:</strong> Name, business email address, phone number, company/property name, property count, address, and job title.</li>
                  <li><strong>Payment &amp; Billing Data:</strong> Credit card details, billing address, and transaction records (processed securely via third-party payment gateways).</li>
                  <li><strong>Communications:</strong> Inquiries, feedback, support tickets, and chat interactions with our sales or customer support teams.</li>
                </ul>
              </div>

              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60">
                <h3 className="font-extrabold text-slate-900 mb-1">
                  B. Information Processed via Our Platform (Guest &amp; Reservation Data)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-2">
                  As a Channel Manager and Front Office PMS, Zleeper processes information on behalf of property managers and accommodation hosts (&quot;Clients&quot;). This includes guest names, contact info, booking dates, channel source (e.g., Airbnb, Booking.com), and room assignments.
                </p>
                <div className="p-3 bg-blue-50/60 border border-blue-200/60 rounded-xl text-xs text-[#0058bc] font-semibold">
                  Note: In this context, Zleeper acts primarily as a Data Processor operating under the instructions of our Clients (the Data Controllers).
                </div>
              </div>

              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60">
                <h3 className="font-extrabold text-slate-900 mb-1">
                  C. Automatically Collected Data &amp; Ad Tracking
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm">
                  <li><strong>Usage &amp; Technical Data:</strong> IP address, browser type, operating system, pages visited, and timestamps.</li>
                  <li><strong>Cookies &amp; Tracking Technologies:</strong> We use cookies, web beacons, the Meta Pixel, and the Meta Conversions API (CAPI) to gather data on how visitors interact with our website and ads.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">2</span>
              How We Use Your Information
            </h2>
            <p className="text-slate-600">We use the collected information for the following business purposes:</p>
            <ul className="list-disc pl-5 sm:pl-9 space-y-2 text-slate-700">
              <li><strong>To Provide Our Platform:</strong> Delivering channel management, sync features, direct booking engine services, and PMS tools.</li>
              <li><strong>Account Management &amp; Support:</strong> Managing subscriptions, onboarding, processing payments, and responding to helpdesk requests.</li>
              <li><strong>Marketing &amp; Sales:</strong> Reaching out to leads who express interest via website forms or Meta Lead Ads, sending platform updates, and running promotional campaigns.</li>
              <li><strong>Targeted Advertising &amp; Optimization:</strong> Utilizing Meta Ads, Google Ads, and retargeting scripts to show relevant ad campaigns and measure ad conversions.</li>
              <li><strong>Platform Improvement &amp; Security:</strong> Auditing system safety, performance analysis, and preventing fraudulent use.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">3</span>
              Third-Party Sharing &amp; Data Transfers
            </h2>
            <p className="text-slate-600">
              We do not sell your personal data. We share information only with authorized third-party service providers bound by strict data processing agreements:
            </p>
            <ul className="list-disc pl-5 sm:pl-9 space-y-2 text-slate-700">
              <li><strong>Advertising &amp; Marketing Partners:</strong> We explicitly share website interaction data and lead submission data with Meta (Facebook/Instagram) to run custom ad audiences, conversion tracking, and Meta Lead campaigns.</li>
              <li><strong>Channel Integrations &amp; OTAs:</strong> Information is transferred to third-party distribution channels (e.g., Airbnb, Booking.com, VRBO) solely to sync reservations as directed by our Clients.</li>
              <li><strong>SaaS Service Providers:</strong> Cloud hosting services (e.g., AWS/Google Cloud), email delivery tools (e.g., SendGrid/Klaviyo), CRM platforms, and payment processors.</li>
              <li><strong>Legal Compliance:</strong> When required by law, court order, or to protect the safety and rights of Zleeper, our Clients, or third parties.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">4</span>
              Cookies, Tracking Tools, and Meta Advertising Disclosures
            </h2>
            <p className="text-slate-600">
              Our website uses cookies and pixel technologies to analyze traffic and optimize ad performance.
            </p>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2 text-sm">
              <p>
                <strong>Meta Pixel &amp; Lead Ads Notice:</strong> We utilize the Meta Pixel and Meta Lead Forms. These tools allow Meta to collect or receive data from our website and elsewhere to provide measurement services and targeted ads.
              </p>
              <p>
                <strong>Opting Out:</strong> You can control cookie preferences through your browser settings. To opt out of interest-based advertising, visit the Digital Advertising Alliance or adjust your ad preferences directly inside your Meta / Facebook account settings.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">5</span>
              Data Retention &amp; Security
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We retain personal data only for as long as necessary to fulfill the purposes outlined in this policy, manage customer subscriptions, or comply with statutory retention requirements. We employ industry-standard technical and organizational safeguards—such as SSL encryption, access restrictions, and secure API connections—to prevent unauthorized access or disclosure.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">6</span>
              Your Data Rights
            </h2>
            <p className="text-slate-600">
              Depending on your jurisdiction (e.g., GDPR, CCPA), you may have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-5 sm:pl-9 space-y-1.5 text-slate-700">
              <li>The right to access, correct, or request deletion of your data.</li>
              <li>The right to opt out of marketing emails at any time (via the &quot;Unsubscribe&quot; link).</li>
              <li>The right to restrict or object to certain data processing activities.</li>
            </ul>
            <p className="text-sm font-medium text-slate-800 pt-1">
              To exercise any of these rights, please contact us at{' '}
              <a href="mailto:privacy@zleeperglobal.com" className="text-[#0058bc] font-bold hover:underline">
                privacy@zleeperglobal.com
              </a>.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">7</span>
              Children’s Privacy
            </h2>
            <p className="text-slate-600 leading-relaxed">
              The Zleeper platform is designed strictly for commercial entities and business users. We do not knowingly collect personal information from individuals under the age of 16.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">8</span>
              Updates to This Policy
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We may update this Privacy Policy periodically to reflect changes in our platform practices or relevant privacy laws. Updates will be posted on this page with an updated &quot;Last Updated&quot; date.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-xs font-extrabold shrink-0">9</span>
              Contact Us
            </h2>
            <p className="text-slate-600">
              If you have questions, concerns, or requests regarding this Privacy Policy, please contact us at:
            </p>

            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg space-y-2 mt-2">
              <h3 className="font-extrabold text-lg text-[#00d2ff]">Zleeper Global</h3>
              <p className="text-xs text-slate-300">
                <strong>Email:</strong>{' '}
                <a href="mailto:privacy@zleeperglobal.com" className="text-white hover:underline font-semibold">
                  privacy@zleeperglobal.com
                </a>
              </p>
              <p className="text-xs text-slate-300">
                <strong>Website:</strong>{' '}
                <a href="https://zleeperglobal.com" target="_blank" rel="noopener noreferrer" className="text-[#00d2ff] hover:underline font-semibold">
                  zleeperglobal.com
                </a>
              </p>
            </div>
          </section>
        </div>

        {/* Bottom Back Action */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
          <p className="text-xs text-slate-400">
            &copy; 2026 Zleeper. All rights reserved.
          </p>

          <button
            onClick={onBackToHome}
            className="px-6 py-2.5 bg-[#0058bc] hover:bg-[#004493] text-white text-xs font-extrabold rounded-xl transition-all shadow-md glow-primary flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Back to Home Page
          </button>
        </div>
      </div>
    </div>
  );
};
