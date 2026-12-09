import React, { useState, useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface BlogHowItWorksArticleProps {
  onBackToHome: () => void;
  onBackToBlog?: () => void;
  onOpenSignUp: () => void;
  onOpenDemo: () => void;
  onOpenOtherArticle?: (slug: string) => void;
}

export const BlogHowItWorksArticle: React.FC<BlogHowItWorksArticleProps> = ({
  onBackToHome,
  onBackToBlog,
  onOpenSignUp,
  onOpenDemo,
  onOpenOtherArticle,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [interactiveSyncStep, setInteractiveSyncStep] = useState<number>(1);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeComparisonTab, setActiveComparisonTab] = useState<'workflow' | 'rates' | 'mapping'>('workflow');

  // Dynamic simulation timer
  useEffect(() => {
    let timer: any;
    if (isSimulating) {
      timer = setInterval(() => {
        setInteractiveSyncStep((prev) => (prev >= 6 ? 1 : prev + 1));
      }, 3200);
    }
    return () => clearInterval(timer);
  }, [isSimulating]);

  // SEO: Update Meta, Title, Canonical and JSON-LD structured data
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'How Does a Hotel Channel Manager Work? | Zleeper';

    let metaDescTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.name = 'description';
      document.head.appendChild(metaDescTag);
    }
    const prevDesc = metaDescTag.content;
    metaDescTag.content =
      'Learn how a hotel channel manager works, how it connects PMS and OTAs, synchronises rates and availability, reduces overbookings and saves hotel staff time.';

    // Keywords meta tag
    let metaKeywordsTag = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!metaKeywordsTag) {
      metaKeywordsTag = document.createElement('meta');
      metaKeywordsTag.name = 'keywords';
      document.head.appendChild(metaKeywordsTag);
    }
    metaKeywordsTag.content =
      'how does a hotel channel manager work, hotel channel manager, how channel manager works, hotel channel management system, OTA channel manager, hotel booking system, hotel PMS integration, hotel channel manager Australia, hotel channel manager Southeast Asia';

    // Canonical link
    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = 'https://zleeperglobal.com/blog/how-does-a-hotel-channel-manager-work/';

    // Inject SEO Schema.org JSON-LD (Article + BreadcrumbList + FAQPage)
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'zleeper-how-it-works-schema';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'How Does a Hotel Channel Manager Work? A Complete Guide for Hotels',
          description:
            'Learn how a hotel channel manager works, how it connects PMS and OTAs, synchronises rates and availability, reduces overbookings and saves hotel staff time.',
          image: 'https://zleeperglobal.com/favicon.svg',
          author: {
            '@type': 'Organization',
            name: 'Zleeper Hospitality Insights Team',
            url: 'https://zleeperglobal.com',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Zleeper',
            logo: {
              '@type': 'ImageObject',
              url: 'https://zleeperglobal.com/favicon.svg',
            },
          },
          datePublished: '2026-02-21T08:00:00+08:00',
          dateModified: '2026-02-21T08:00:00+08:00',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': 'https://zleeperglobal.com/blog/how-does-a-hotel-channel-manager-work/',
          },
          keywords: [
            'how does a hotel channel manager work',
            'hotel channel manager',
            'how channel manager works',
            'hotel channel management system',
            'OTA channel manager',
            'hotel booking system',
            'hotel PMS integration',
            'hotel channel manager Australia',
            'hotel channel manager Southeast Asia',
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://zleeperglobal.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Blog & Insights',
              item: 'https://zleeperglobal.com/blog/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'How Does a Hotel Channel Manager Work?',
              item: 'https://zleeperglobal.com/blog/how-does-a-hotel-channel-manager-work/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Is a hotel channel manager a booking system?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Not exactly. A channel manager focuses on distributing hotel inventory across multiple booking channels. It can connect with a PMS and other hotel systems that manage reservations and operations.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does a channel manager replace a PMS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Usually, no. A PMS and channel manager have different functions and are often used together.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does a channel manager replace a booking engine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. A booking engine is designed to accept direct bookings through a hotel's website. A channel manager focuses on external distribution.",
              },
            },
            {
              '@type': 'Question',
              name: 'How quickly does a channel manager update availability?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The timing depends on the channel manager, OTA and integration. Many modern channel managers are designed for real-time or near-real-time synchronisation, but hotels should confirm the exact connectivity and update behaviour for each channel.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can a channel manager reduce hotel overbookings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Synchronised inventory can significantly reduce the risk of overbookings caused by outdated availability across booking channels. However, it cannot guarantee that overbookings will never occur.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can small hotels use a channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Small hotels can benefit from a channel manager if they sell rooms through multiple online booking channels or want to reduce manual distribution work.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Zleeper provide local support?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Zleeper has market presence in Australia and Southeast Asia and provides local support to hospitality businesses in these markets.',
              },
            },
          ],
        },
      ],
    });
    document.head.appendChild(schemaScript);

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    return () => {
      document.title = originalTitle;
      if (metaDescTag) metaDescTag.content = prevDesc;
      const existing = document.getElementById('zleeper-how-it-works-schema');
      if (existing) existing.remove();
    };
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const stepsData = [
    {
      step: 1,
      title: 'Room Inventory & Mapping Setup',
      icon: 'inventory_2',
      badge: 'Step 1: Onboarding',
      desc: "Connect your hotel's room types and rate plans to the channel manager. For example: Standard (10 rooms), Deluxe (6 rooms), Family (4 rooms). Match your PMS room codes with OTA codes.",
      channels: { pms: 'Standard: 10', bcom: 'Mapped', agoda: 'Mapped', expedia: 'Mapped' },
    },
    {
      step: 2,
      title: 'Connecting Booking Channels',
      icon: 'sync_alt',
      badge: 'Step 2: API Handshake',
      desc: 'Establish secure 2-way API connections with Booking.com, Agoda, Expedia, Airbnb, Traveloka, and regional OTAs so you never manage them as isolated silos.',
      channels: { pms: 'Ready', bcom: 'Connected', agoda: 'Connected', expedia: 'Connected' },
    },
    {
      step: 3,
      title: 'Initial Availability Broadcast',
      icon: 'podcasts',
      badge: 'Step 3: Distribution',
      desc: 'All 10 available Standard rooms are pushed simultaneously to every connected channel without dividing or sequestering inventory.',
      channels: { pms: '10 Avail', bcom: '10 Avail', agoda: '10 Avail', expedia: '10 Avail' },
    },
    {
      step: 4,
      title: 'Guest Books 1 Room on Agoda',
      icon: 'shopping_bag',
      badge: 'Step 4: Reservation Event',
      desc: 'A traveler reserves 1 Standard Room on Agoda. The OTA instantly fires a webhook reservation payload into the Zleeper channel manager.',
      channels: { pms: 'Syncing...', bcom: '10 Avail', agoda: '9 Avail (-1)', expedia: '10 Avail' },
    },
    {
      step: 5,
      title: 'Real-Time Synchronisation Across Channels',
      icon: 'bolt',
      badge: 'Step 5: Instant Adjustment',
      desc: 'Zleeper updates inventory across Booking.com and Expedia from 10 to 9 in seconds, preventing conflicting bookings from duplicate travelers.',
      channels: { pms: '9 Avail', bcom: '9 Avail', agoda: '9 Avail', expedia: '9 Avail' },
    },
    {
      step: 6,
      title: 'Automated PMS Insertion & Front Desk Alert',
      icon: 'receipt_long',
      badge: 'Step 6: Operational Sync',
      desc: 'Guest details, check-in dates, rate plan, and payment method flow directly into the hotel PMS calendar without manual data entry.',
      channels: { pms: 'Confirmed & Folio Created', bcom: 'Aligned', agoda: 'Aligned', expedia: 'Aligned' },
    },
  ];

  const faqs = [
    {
      q: 'Is a hotel channel manager a booking system?',
      a: 'Not exactly. A channel manager focuses on distributing hotel inventory across multiple external booking channels (OTAs). It connects with a Property Management System (PMS) and booking engine to orchestrate live rates and reservations across all sales touchpoints.',
    },
    {
      q: 'Does a channel manager replace a PMS?',
      a: "Usually, no. A PMS manages internal hotel day-to-day operations—such as guest check-in/out, room keys, housekeeping assignments, folio invoicing, and night audits. A channel manager focuses specifically on external OTA distribution and rate synchronisation. They work best as an integrated stack.",
    },
    {
      q: 'Does a channel manager replace a booking engine?',
      a: "No. A booking engine is designed to accept commission-free direct bookings on your hotel's official website. A channel manager focuses on external distribution to third-party OTAs like Booking.com, Agoda, and Expedia.",
    },
    {
      q: 'How quickly does a channel manager update availability?',
      a: 'Modern channel managers like Zleeper utilize real-time 2-way XML and API push/pull webhooks that update connected OTA extranets within 3 to 15 seconds after a reservation, cancellation, or rate adjustment occurs.',
    },
    {
      q: 'Can a channel manager reduce hotel overbookings?',
      a: 'Yes. Synchronised inventory significantly reduces the risk of overbookings caused by outdated availability across booking channels by immediately closing inventory on all other OTAs once a room is sold.',
    },
    {
      q: 'Can small hotels use a channel manager?',
      a: "Yes! Small hotels, motels, bed & breakfasts, and boutique resorts benefit tremendously from a channel manager. If a 15-room property sells across 4 OTAs, manual extranet updates can consume 10+ hours a week. A channel manager eliminates that administrative burden.",
    },
    {
      q: 'Does Zleeper provide local support for hotels in Australia and Southeast Asia?',
      a: 'Yes. Zleeper has dedicated market presence and local customer support teams across Australia (Sydney, Melbourne, Brisbane, Perth) and Southeast Asia (Indonesia, Thailand, Malaysia, Singapore, Philippines, Vietnam).',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6fafd] text-[#0f172a] pt-24 pb-20 selection:bg-[#0058bc] selection:text-white">
      {/* Top Breadcrumb Header */}
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-xs">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              onClick={onBackToHome}
              className="hover:text-[#0058bc] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">home</span>
              <span>Home</span>
            </button>
            <span>/</span>
            <button
              onClick={onBackToBlog || onBackToHome}
              className="hover:text-[#0058bc] font-semibold text-slate-600 transition-colors cursor-pointer flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">auto_stories</span>
              <span>Blog & Insights</span>
            </button>
            <span>/</span>
            <span className="text-[#0058bc] font-bold truncate max-w-[200px] sm:max-w-xs">
              How Does a Channel Manager Work?
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              title="Copy article link"
            >
              <span className="material-symbols-outlined text-[14px]">
                {copiedLink ? 'check' : 'share'}
              </span>
              <span>{copiedLink ? 'Copied URL!' : 'Share Guide'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Article Container */}
      <article className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Article Hero Banner */}
        <header className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0058bc] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d2ff]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-[#00d2ff] text-xs font-extrabold uppercase tracking-widest rounded-full border border-white/15">
                Comprehensive Technical Guide
              </span>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-200 text-xs font-semibold rounded-full">
                Hotel Distribution Architecture
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              How Does a Hotel Channel Manager Work? A Complete Guide for Hotels
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              Learn how a hotel channel manager works, how it connects PMS and OTAs, synchronises rates and availability, reduces overbookings, and saves hotel staff hours of manual administrative work.
            </p>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0058bc] flex items-center justify-center text-white font-bold text-sm shadow-md">
                  <ZleeperLogo className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Zleeper Hospitality Insights Team</div>
                  <div className="text-slate-400">Distribution Architecture & Systems Engineering</div>
                </div>
              </div>

              <div className="flex items-center gap-4 font-medium text-slate-300">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">calendar_today</span>
                  Published Feb 21, 2026
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">schedule</span>
                  8 Min Read
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Executive Summary Callout Box */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-[0_10px_40px_rgba(0,88,188,0.06)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
            <span className="material-symbols-outlined text-[20px]">lightbulb</span>
            <span>Key Takeaway: The Core Purpose</span>
          </div>

          <blockquote className="border-l-4 border-[#0058bc] pl-4 py-1 text-slate-800 text-lg font-bold italic leading-snug">
            &ldquo;A hotel channel manager acts as a central connection between your hotel&apos;s systems and your online booking channels. It synchronises room availability, rates, restrictions and reservations in real time across all connected platforms from one single hub.&rdquo;
          </blockquote>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Managing a hotel across multiple online booking platforms can quickly become overwhelming. When selling rooms across Booking.com, Agoda, Expedia, Airbnb, Traveloka, and your own website, every reservation, cancellation, or rate change must be updated everywhere immediately. Without automation, staff spend hours manually copying numbers between extranets, leading to costly double bookings.
          </p>
        </section>

        {/* Section: What Is a Hotel Channel Manager */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            What Is a Hotel Channel Manager?
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A <strong>hotel channel manager</strong> is specialized software that connects your hotel to multiple online distribution channels and keeps your room inventory and rates synchronised automatically.
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Instead of logging into five or ten separate OTA extranets each morning, the hotel team manages everything through one central dashboard. A typical hotel distribution architecture looks like this:
          </p>

          {/* Visual Architecture Hierarchy Diagram */}
          <div className="p-6 bg-[#0f172a] rounded-2xl text-white space-y-6 my-6 shadow-inner">
            <div className="text-center text-xs font-extrabold uppercase tracking-widest text-[#00d2ff]">
              Modern 2-Way Hotel Distribution Architecture
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
              {/* Hotel PMS */}
              <div className="w-full md:w-1/3 bg-slate-800/90 border border-slate-700 rounded-xl p-4 space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-blue-500/20 text-[#00d2ff] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[20px]">room_preferences</span>
                </div>
                <div className="font-extrabold text-sm text-white">Hotel PMS / Front Office</div>
                <p className="text-[11px] text-slate-400">Front desk reservations, check-ins, guest folios & room calendar.</p>
              </div>

              {/* 2-Way Arrow */}
              <div className="flex flex-col items-center justify-center text-[#00d2ff]">
                <span className="material-symbols-outlined text-2xl hidden md:block">swap_horiz</span>
                <span className="material-symbols-outlined text-2xl md:hidden">swap_vert</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">2-Way API</span>
              </div>

              {/* Channel Manager */}
              <div className="w-full md:w-1/3 bg-[#0058bc] border border-blue-400 rounded-xl p-4 space-y-2 shadow-lg scale-105">
                <div className="w-10 h-10 mx-auto rounded-full bg-white text-[#0058bc] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[20px]">hub</span>
                </div>
                <div className="font-extrabold text-sm text-white">Zleeper Channel Manager</div>
                <p className="text-[11px] text-blue-100">Live rate parity, pooled inventory, room & rate plan mapping engine.</p>
              </div>

              {/* 2-Way Arrow */}
              <div className="flex flex-col items-center justify-center text-[#00d2ff]">
                <span className="material-symbols-outlined text-2xl hidden md:block">swap_horiz</span>
                <span className="material-symbols-outlined text-2xl md:hidden">swap_vert</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Instant Webhooks</span>
              </div>

              {/* Connected OTAs */}
              <div className="w-full md:w-1/3 bg-slate-800/90 border border-slate-700 rounded-xl p-4 space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[20px]">travel_explore</span>
                </div>
                <div className="font-extrabold text-sm text-white">300+ Connected OTAs</div>
                <p className="text-[11px] text-slate-400">Booking.com, Agoda, Expedia, Airbnb, Traveloka, Web Direct.</p>
              </div>
            </div>

            <div className="text-center text-xs text-slate-400 italic">
              When room availability, rates, or restrictions change in one node, the channel manager synchronises the entire network in seconds.
            </div>
          </div>
        </section>

        {/* Step-by-Step Interactive Workflow Simulator */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full">
                Interactive Operational Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-2">
                How Does a Channel Manager Work Step by Step?
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Walk through the step-by-step lifecycle of room inventory, OTA bookings, and instant multi-channel sync.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSimulating(!isSimulating)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  isSimulating
                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                    : 'bg-[#0058bc] text-white hover:bg-blue-700'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isSimulating ? 'pause_circle' : 'play_circle'}
                </span>
                <span>{isSimulating ? 'Pause Auto-Simulation' : 'Play Live Simulation'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Step Navigator */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {stepsData.map((item) => (
              <button
                key={item.step}
                onClick={() => {
                  setInteractiveSyncStep(item.step);
                  setIsSimulating(false);
                }}
                className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                  interactiveSyncStep === item.step
                    ? 'bg-blue-50/80 border-[#0058bc] text-[#0058bc] shadow-sm scale-102 font-bold'
                    : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-extrabold">Step {item.step}</span>
                  <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                </div>
                <div className="text-[11px] font-semibold line-clamp-1">{item.title}</div>
              </button>
            ))}
          </div>

          {/* Active Step Showcase Card */}
          {(() => {
            const currentStepObj = stepsData.find((s) => s.step === interactiveSyncStep) || stepsData[0];
            return (
              <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-[#0058bc] rounded-3xl p-6 sm:p-8 text-white space-y-6 shadow-xl relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#00d2ff] text-slate-900 font-extrabold flex items-center justify-center text-xs">
                      {currentStepObj.step}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#00d2ff]">
                      {currentStepObj.badge}
                    </span>
                  </div>
                  <span className="text-xs text-slate-300 font-medium">Step {currentStepObj.step} of 6</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#00d2ff]">{currentStepObj.icon}</span>
                    <span>{currentStepObj.title}</span>
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                    {currentStepObj.desc}
                  </p>
                </div>

                {/* Simulated Channel Inventory Grid */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                    <span>Live Channel Status Tracker (Standard Room - 10 Rooms Total)</span>
                    <span className="text-[#00d2ff] flex items-center gap-1 font-mono text-[11px]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Live Sync Engine
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="bg-slate-800/90 rounded-xl p-3 border border-slate-700">
                      <div className="text-[11px] text-slate-400 font-bold uppercase">Hotel PMS</div>
                      <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                        {currentStepObj.channels.pms}
                      </div>
                    </div>
                    <div className="bg-slate-800/90 rounded-xl p-3 border border-slate-700">
                      <div className="text-[11px] text-blue-400 font-bold uppercase">Booking.com</div>
                      <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                        {currentStepObj.channels.bcom}
                      </div>
                    </div>
                    <div className="bg-slate-800/90 rounded-xl p-3 border border-slate-700">
                      <div className="text-[11px] text-emerald-400 font-bold uppercase">Agoda</div>
                      <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                        {currentStepObj.channels.agoda}
                      </div>
                    </div>
                    <div className="bg-slate-800/90 rounded-xl p-3 border border-slate-700">
                      <div className="text-[11px] text-amber-400 font-bold uppercase">Expedia</div>
                      <div className="text-sm sm:text-base font-extrabold text-white mt-1">
                        {currentStepObj.channels.expedia}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setInteractiveSyncStep((p) => (p <= 1 ? 6 : p - 1))}
                    className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                    Previous Step
                  </button>
                  <button
                    onClick={() => setInteractiveSyncStep((p) => (p >= 6 ? 1 : p + 1))}
                    className="px-4 py-2 bg-[#00d2ff] hover:bg-cyan-300 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-md"
                  >
                    Next Step
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </section>

        {/* Detailed Breakdown of Steps 1 to 7 */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Detailed 7-Step Channel Management Lifecycle
          </h2>

          <div className="space-y-8 divide-y divide-slate-100">
            {/* Step 1 */}
            <div className="pt-6 first:pt-0 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-extrabold">1</span>
                <span>Step 1: Your Hotel Sets Up Its Room Inventory & Mapping</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Configuring Room Inventory and Room Mapping</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The initial step is connecting your hotel&apos;s room types and rate plans to the channel manager. For example, a 20-room property might configure 10 Standard Rooms, 6 Deluxe Rooms, and 4 Family Suites.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2">
                <div className="text-xs font-bold text-slate-700">Sample Property Room Inventory:</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs font-semibold">
                  <div className="p-2 bg-white rounded-xl border border-slate-200">Standard Room: 10 Inventory</div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">Deluxe Room: 6 Inventory</div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">Family Suite: 4 Inventory</div>
                </div>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                The channel manager matches each room type to its corresponding listing on every OTA (e.g. matching &ldquo;Standard King&rdquo; in your PMS to &ldquo;Deluxe Double&rdquo; on Agoda). Correct mapping is critical to avoid booking mismatch errors.
              </p>
            </div>

            {/* Step 2 */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-extrabold">2</span>
                <span>Step 2: Connect Your Selected Booking Channels</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Direct API & XML Channel Integrations</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The hotel connects to chosen OTAs (Booking.com, Agoda, Expedia, Airbnb, Traveloka, Trip.com, direct web booking engine). Once connected, the channel manager establishes an authenticated 2-way pipeline so platforms share live data rather than operating as isolated silos.
              </p>
            </div>

            {/* Step 3 */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-extrabold">3</span>
                <span>Step 3: Centralised Pooled Room Availability</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Pooled Inventory Distribution</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                If your hotel has 10 Standard Rooms, all 10 are made available on Booking.com, 10 on Agoda, and 10 on Expedia. This does <strong>not</strong> mean you have 30 rooms for sale; all channels draw from the same central pool of 10 rooms.
              </p>
            </div>

            {/* Step 4 & 5 */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-extrabold">4 & 5</span>
                <span>Steps 4 & 5: A Guest Books a Room & Instant Sync Fires</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Real-Time Inventory Synchronisation</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                When a guest reserves 1 Standard Room on Agoda, the channel manager immediately receives the reservation payload, drops available inventory from 10 to 9, and pushes the updated 9-room count to Booking.com, Expedia, and all other channels in seconds.
              </p>
            </div>

            {/* Step 6 & 7 */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-extrabold">6 & 7</span>
                <span>Steps 6 & 7: PMS Ingestion, Cancellations & Modifications</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Automated Folios & Re-opened Inventory on Cancellations</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The reservation flows straight into the hotel PMS calendar, populating guest names, check-in dates, and rate plans. If a guest subsequently cancels, the channel manager detects the cancellation, re-opens the room from 9 back to 10, and redistributes availability to all OTAs instantly.
              </p>
            </div>
          </div>
        </section>

        {/* Rates & Rate Plans Tabbed Comparison Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full">
                Revenue & Pricing Controls
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-2">
                How Does a Channel Manager Handle Hotel Rates?
              </h2>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveComparisonTab('workflow')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeComparisonTab === 'workflow'
                    ? 'bg-white text-[#0058bc] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dynamic Pricing
              </button>
              <button
                onClick={() => setActiveComparisonTab('rates')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeComparisonTab === 'rates'
                    ? 'bg-white text-[#0058bc] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Rate Plans
              </button>
              <button
                onClick={() => setActiveComparisonTab('mapping')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeComparisonTab === 'mapping'
                    ? 'bg-white text-[#0058bc] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Room Mapping
              </button>
            </div>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Channel managers aren&apos;t only about room availability. They also distribute dynamic room rates, derived rate plans, and booking restrictions (such as Minimum Length of Stay, Closed to Arrival, and Stop-Sells).
          </p>

          {activeComparisonTab === 'workflow' && (
            <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0058bc]">trending_up</span>
                <span>Centralised Rate Distribution Example (AUD Pricing)</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Suppose your Standard Room rate for Saturday is AUD $180. During high demand, you increase it centrally to AUD $210. Zleeper distributes the new rate to Booking.com, Agoda, and Expedia in one click.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-400 font-bold">Standard Saturday Rate</div>
                  <div className="text-lg font-black text-slate-800 mt-1">AUD $180</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-blue-200 bg-blue-50/50">
                  <div className="text-xs text-[#0058bc] font-bold">Dynamic Occupancy Adjustment</div>
                  <div className="text-lg font-black text-[#0058bc] mt-1">+ AUD $30 Demand Bump</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-200 bg-emerald-50/50">
                  <div className="text-xs text-emerald-700 font-bold">Pushed to All OTAs</div>
                  <div className="text-lg font-black text-emerald-800 mt-1">AUD $210 (Synced)</div>
                </div>
              </div>
            </div>
          )}

          {activeComparisonTab === 'rates' && (
            <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0058bc]">layers</span>
                <span>Multi-Rate Plan Distribution Matrix</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Hotels sell the same room type under distinct rate packages with different policies and inclusions:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div>Standard Flexible</div>
                  <div className="text-base font-black text-slate-900 mt-1">AUD $200</div>
                  <span className="text-[10px] text-slate-400 font-normal">Free Cancellation</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div>Non-Refundable</div>
                  <div className="text-base font-black text-emerald-700 mt-1">AUD $180</div>
                  <span className="text-[10px] text-slate-400 font-normal">10% Early Bird Discount</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div>Breakfast Included</div>
                  <div className="text-base font-black text-blue-700 mt-1">AUD $220</div>
                  <span className="text-[10px] text-slate-400 font-normal">Meal Package Added</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div>Long-Stay Rate</div>
                  <div className="text-base font-black text-purple-700 mt-1">AUD $170</div>
                  <span className="text-[10px] text-slate-400 font-normal">Min 3 Nights Required</span>
                </div>
              </div>
            </div>
          )}

          {activeComparisonTab === 'mapping' && (
            <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0058bc]">device_hub</span>
                <span>Room & Rate Mapping Across Channels</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Different OTAs use different naming conventions for the identical physical room. Room mapping bridges these differences:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div className="text-slate-400 font-normal">Hotel PMS Nomenclature</div>
                  <div className="text-sm font-black text-slate-900 mt-1">&ldquo;Deluxe King&rdquo;</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div className="text-blue-500 font-normal">Booking.com Extranet</div>
                  <div className="text-sm font-black text-blue-700 mt-1">&ldquo;Deluxe Double Room&rdquo;</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 font-bold">
                  <div className="text-emerald-500 font-normal">Agoda Extranet</div>
                  <div className="text-sm font-black text-emerald-700 mt-1">&ldquo;Deluxe King Room&rdquo;</div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Manual vs Channel Manager Comparison Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Why Is a Channel Manager Better Than Manual Updates?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Manual OTA Management */}
            <div className="p-6 bg-red-50/50 border border-red-200 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 text-red-700 font-extrabold text-sm uppercase tracking-wide">
                <span className="material-symbols-outlined text-[20px]">cancel</span>
                <span>Manual Extranet Management</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>10+ Hours/Week Lost:</strong> Staff log into 5-10 extranets individually to update prices.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>High Overbooking Risk:</strong> Delayed inventory closure causes multiple guests to reserve the last room.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Rate Disparity Penalties:</strong> OTAs demote your search ranking when rates don&apos;t match.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Typo & Human Errors:</strong> Accidentally entering $20 instead of $200 costs thousands in lost revenue.</span>
                </li>
              </ul>
            </div>

            {/* Centralised Channel Manager */}
            <div className="p-6 bg-emerald-50/50 border border-emerald-200 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm uppercase tracking-wide">
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                <span>With Zleeper Channel Manager</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>One-Click Broadcast:</strong> Update rates and availability once; push to 300+ OTAs instantly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Instant 2-Way Sync:</strong> Reduces overbooking risk by closing sold rooms in seconds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Automated PMS Ingestion:</strong> Reservation guest details flow directly into front desk calendars.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>Staff Focus on Hospitality:</strong> More time for guest welcomes, upsells, and on-site service.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Who Needs a Channel Manager? & Checklist */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Who Needs a Hotel Channel Manager?
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A channel manager isn&apos;t just for 500-room luxury chains. The key operational question isn&apos;t <em>&ldquo;How many rooms do I have?&rdquo;</em> but rather <em>&ldquo;How many channels do I need to manage?&rdquo;</em>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
              <span className="material-symbols-outlined text-[#0058bc] text-3xl">apartment</span>
              <div className="font-bold text-xs text-slate-900">Boutique Hotels</div>
              <p className="text-[11px] text-slate-500">10-60 rooms</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
              <span className="material-symbols-outlined text-[#0058bc] text-3xl">holiday_village</span>
              <div className="font-bold text-xs text-slate-900">Regional Motels & Lodges</div>
              <p className="text-[11px] text-slate-500">Highway & tourist drive</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
              <span className="material-symbols-outlined text-[#0058bc] text-3xl">villa</span>
              <div className="font-bold text-xs text-slate-900">Resorts & Villas</div>
              <p className="text-[11px] text-slate-500">Island & destination stays</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1">
              <span className="material-symbols-outlined text-[#0058bc] text-3xl">domain_add</span>
              <div className="font-bold text-xs text-slate-900">Serviced Apartments</div>
              <p className="text-[11px] text-slate-500">Multi-unit residential</p>
            </div>
          </div>
        </section>

        {/* Australia & Southeast Asia Regional Focus */}
        <section className="bg-gradient-to-br from-slate-900 via-[#1e293b] to-[#0058bc] rounded-3xl p-6 sm:p-10 text-white space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00d2ff]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <span className="px-3 py-1 bg-white/10 text-[#00d2ff] text-xs font-extrabold uppercase tracking-widest rounded-full border border-white/15">
              Regional Market Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hotel Channel Manager for Australia & Southeast Asia
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
              Distribution dynamics vary dramatically between global markets. Australian accommodation providers in Sydney, Melbourne, Brisbane, Perth, and regional towns require seamless connections with Booking.com, Expedia, and local tourism portals. In Southeast Asia (Indonesia, Thailand, Vietnam, Philippines, Malaysia), properties rely heavily on Agoda, Traveloka, Trip.com, and local payment methods.
            </p>
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 text-xs text-blue-100 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00d2ff]">verified_user</span>
              <span><strong>Zleeper Local Support:</strong> Our support teams are based in your time zones to help with onboarding, PMS mapping, and live OTA troubleshooting.</span>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Common Questions About How Channel Managers Work
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#0058bc] transition-colors cursor-pointer bg-slate-50/50"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <span className="material-symbols-outlined text-slate-400 text-xl transition-transform">
                    {activeFaq === index ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="p-4 sm:p-5 bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Link Related Articles */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-[#0f172a]">Related Hospitality Guides</h3>
            {onBackToBlog && (
              <button
                onClick={onBackToBlog}
                className="text-xs font-bold text-[#0058bc] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>View All Articles</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Guide 1 */}
            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/what-is-a-hotel-channel-manager/')}
              className="p-5 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer bg-slate-50/50 group"
            >
              <div className="flex items-center gap-2 text-[11px] font-bold text-[#0058bc] uppercase mb-1">
                <span>Distribution & Tech</span>
                <span>•</span>
                <span>7 Min Read</span>
              </div>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors leading-snug">
                What Is a Hotel Channel Manager? Complete Guide for Hotels in 2026
              </h4>
              <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                Discover how 2-way synchronisation connects your PMS with OTAs and explore the differences between PMS, Channel Manager, and Booking Engine.
              </p>
            </div>

            {/* Guide 2 */}
            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/why-use-hotel-channel-manager/')}
              className="p-5 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer bg-slate-50/50 group"
            >
              <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-700 uppercase mb-1">
                <span>Revenue & Operations</span>
                <span>•</span>
                <span>6 Min Read</span>
              </div>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors leading-snug">
                Why Hotels Should Use a Channel Manager: 10 Reasons to Choose Zleeper
              </h4>
              <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                Explore 10 proven commercial reasons why independent hotels and multi-unit operators adopt Zleeper, with pricing from $20/month for hotels & resorts (1–4 rooms) and $14/month for villas (1–2 rooms).
              </p>
            </div>
          </div>
        </section>

        {/* Free Trial & Demo Callout Banner */}
        <section className="bg-gradient-to-r from-blue-900 via-[#0058bc] to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-3 text-center md:text-left">
            <span className="px-3 py-1 bg-white/15 text-[#00d2ff] text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
              14-Day Free Trial Available
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Simplify Your Hotel Distribution?
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
              Connect to 300+ OTAs, eliminate overbookings, and automate your front desk operations with Zleeper. Pricing from $20/month for hotels & resorts (1–4 rooms) and $14/month for villas (1–2 rooms), with no setup fees.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={onOpenSignUp}
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-[#0058bc] hover:bg-blue-50 text-sm font-extrabold rounded-xl shadow-lg transition-all text-center cursor-pointer"
            >
              Start 14-Day Free Trial
            </button>
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold rounded-xl transition-all text-center cursor-pointer"
            >
              Book Live Demo
            </button>
          </div>
        </section>
      </article>
    </div>
  );
};
