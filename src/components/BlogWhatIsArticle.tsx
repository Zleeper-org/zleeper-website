import React, { useState, useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface BlogWhatIsArticleProps {
  onBackToHome: () => void;
  onBackToBlog?: () => void;
  onOpenSignUp: () => void;
  onOpenDemo: () => void;
  onOpenOtherArticle?: (slug?: string) => void;
}

export const BlogWhatIsArticle: React.FC<BlogWhatIsArticleProps> = ({
  onBackToHome,
  onBackToBlog,
  onOpenSignUp,
  onOpenDemo,
  onOpenOtherArticle,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeSyncStep, setActiveSyncStep] = useState<number>(0);
  const [activeTechTab, setActiveTechTab] = useState<'pms' | 'channel' | 'engine'>('channel');

  const articleUrl = 'https://zleeperglobal.com/blog/what-is-a-hotel-channel-manager/';
  const articleTitle = 'What Is a Hotel Channel Manager? Complete Guide for Hotels in 2026';
  const metaDescription =
    'What is a hotel channel manager and how does it work? Learn how channel managers sync OTAs, manage hotel inventory, reduce overbookings and save time.';

  // Update dynamic SEO Meta Tags and Schema.org JSON-LD
  useEffect(() => {
    document.title = 'What Is a Hotel Channel Manager? Complete Guide | Zleeper';

    // Update meta description
    let metaDescTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.name = 'description';
      document.head.appendChild(metaDescTag);
    }
    const prevDesc = metaDescTag.content;
    metaDescTag.content = metaDescription;

    // Update canonical link
    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = articleUrl;

    // Schema.org Structured Data (Article + FAQPage + BreadcrumbList)
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'zleeper-what-is-schema';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${articleUrl}#article`,
          isPartOf: {
            '@type': 'WebSite',
            '@id': 'https://zleeperglobal.com/#website',
            name: 'Zleeper Hospitality OS',
            url: 'https://zleeperglobal.com',
          },
          headline: articleTitle,
          description: metaDescription,
          url: articleUrl,
          mainEntityOfPage: articleUrl,
          datePublished: '2026-02-10T08:00:00+08:00',
          dateModified: '2026-08-21T08:00:00+08:00',
          author: {
            '@type': 'Organization',
            name: 'Zleeper Hospitality Insights Team',
            url: 'https://zleeperglobal.com',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Zleeper',
            url: 'https://zleeperglobal.com',
            logo: {
              '@type': 'ImageObject',
              url: 'https://zleeperglobal.com/favicon.svg',
            },
          },
          keywords: [
            'hotel channel manager',
            'hotel channel manager software',
            'what is a channel manager',
            'hotel channel management',
            'OTA channel manager',
            'hotel booking channel manager',
            'channel manager for hotels',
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
              name: 'Blog & Guides',
              item: 'https://zleeperglobal.com/blog/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'What Is a Hotel Channel Manager?',
              item: articleUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is a hotel channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A hotel channel manager is software that helps hotels manage and synchronise room availability, rates and reservations across multiple online booking channels from one central platform.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is an OTA channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'An OTA channel manager is a system that connects a hotel with multiple online travel agencies (like Booking.com, Agoda, Expedia, Airbnb, Traveloka) and helps synchronise information between the hotel and those booking platforms.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does a channel manager prevent overbooking?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A channel manager can significantly reduce the risk of overbooking by synchronising inventory across connected channels. However, real-world connectivity, configuration and channel response times affect synchronisation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is a channel manager the same as a PMS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. A PMS primarily manages hotel operations and reservations, while a channel manager focuses on distributing room inventory and rates across external booking channels.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is a channel manager the same as a booking engine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. A booking engine allows guests to book directly through your website, while a channel manager helps distribute your inventory across multiple booking channels.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do small hotels need a channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Small hotels can benefit from channel management, particularly when they sell rooms through multiple OTAs or spend significant time manually updating rates and availability.',
              },
            },
            {
              '@type': 'Question',
              name: 'How many OTAs can a hotel use with a channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The number depends on the channel manager and its available integrations. Hotels should focus on whether the platform connects to the OTAs and distribution channels that are relevant to their target guests.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can a channel manager connect to a PMS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Many channel managers are designed to integrate with PMS platforms, allowing rates, availability and reservation information to move smoothly between systems.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Zleeper support hotels in Australia?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Zleeper has market presence in Australia and provides local support for hotels and accommodation businesses operating in the Australian market.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Zleeper support hotels in Southeast Asia?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Zleeper has market presence across Southeast Asia and provides regional support for accommodation businesses in Indonesia, Singapore, Thailand, Malaysia, Vietnam, and the Philippines.',
              },
            },
          ],
        },
      ],
    });
    document.head.appendChild(schemaScript);

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    return () => {
      document.title = 'Zleeper | All-in-One Channel Manager & Front Office';
      if (metaDescTag) metaDescTag.content = prevDesc;
      const existingScript = document.getElementById('zleeper-what-is-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const handleCopyLink = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(articleUrl).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      });
    } else {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const syncSteps = [
    {
      step: '01',
      title: 'Hotel Updates Rates / Availability',
      desc: 'The hotel updates room availability, rates or minimum stay restrictions in its central PMS or front desk system.',
      icon: 'edit_calendar',
      badge: 'Input Phase',
    },
    {
      step: '02',
      title: 'Channel Manager Distributes Updates',
      desc: 'The channel manager pushes the updated rates and room calendar to all connected OTAs (Booking.com, Agoda, Expedia, Airbnb, Traveloka) simultaneously.',
      icon: 'outbox',
      badge: 'Push Phase',
    },
    {
      step: '03',
      title: 'Guest Makes a Reservation Online',
      desc: 'A traveler books a room on Agoda or Booking.com based on the synchronized live pricing.',
      icon: 'travel_explore',
      badge: 'Guest Booking',
    },
    {
      step: '04',
      title: 'Booking Ingested in Real-Time',
      desc: 'The channel manager immediately captures guest details, arrival dates, and payment metadata from the OTA.',
      icon: 'move_to_inbox',
      badge: 'Ingest Phase',
    },
    {
      step: '05',
      title: 'All Channels Automatically Updated',
      desc: 'Inventory decreases across all other connected channels in seconds, eliminating double booking risk.',
      icon: 'verified_user',
      badge: 'Protected Inventory',
    },
  ];

  const managementAreas = [
    {
      title: 'Room Availability',
      icon: 'event_available',
      color: 'from-blue-600 to-indigo-600',
      description: 'Distribute live inventory across all connected channels. When reservations change, availability adjusts everywhere instantly.',
    },
    {
      title: 'Dynamic Room Rates',
      icon: 'payments',
      color: 'from-emerald-600 to-teal-600',
      description: 'Manage pricing centrally and push updates across channels based on occupancy, weekend demand, seasons, events, and promotions.',
    },
    {
      title: 'Live Reservations',
      icon: 'fact_check',
      color: 'from-purple-600 to-indigo-600',
      description: 'Bookings made on any OTA are transferred directly into your central front desk, eliminating manual re-entry errors.',
    },
    {
      title: 'Cancellations & Modifications',
      icon: 'update',
      color: 'from-amber-500 to-orange-600',
      description: 'Cancelled rooms are reopened automatically across all channels within seconds to maximize RevPAR and occupancy.',
    },
    {
      title: 'Booking Restrictions',
      icon: 'tune',
      color: 'from-cyan-600 to-blue-600',
      description: 'Set Minimum Length of Stay (MLOS), Closed to Arrival (CTA), Closed to Departure (CTD), and Stop-Sell rules with 1 click.',
    },
    {
      title: 'Multi-Currency & Parity',
      icon: 'currency_exchange',
      color: 'from-rose-500 to-pink-600',
      description: 'Maintain rate consistency and parity across international and regional OTAs in AUD, IDR, SGD, THB, USD, and more.',
    },
  ];

  const benefits = [
    {
      num: '01',
      title: 'Reduce Manual OTA Updates',
      desc: 'Eliminate logging into multiple separate extranets. Manage all rates, calendars, and restrictions from a single screen.',
      icon: 'sync_saved_locally',
    },
    {
      num: '02',
      title: 'Reduce Overbooking Risks',
      desc: 'Automatic 2-way synchronization closes booked rooms on all other platforms instantly, preventing costly double bookings.',
      icon: 'shield_locked',
    },
    {
      num: '03',
      title: 'Save Your Team 10+ Hours/Week',
      desc: 'Free front-desk and reservation staff from repetitive data entry so they can focus on guest experience and upsells.',
      icon: 'schedule',
    },
    {
      num: '04',
      title: 'Manage More Booking Channels',
      desc: 'Expand from 2 OTAs to 10+ channels (including regional favorites like Traveloka) without increasing operational workload.',
      icon: 'hub',
    },
    {
      num: '05',
      title: 'Keep Rates and Availability Consistent',
      desc: 'Maintain pricing parity across your entire distribution network and adjust rates dynamically during peak demand.',
      icon: 'balance',
    },
    {
      num: '06',
      title: 'Improve Distribution Efficiency',
      desc: 'Attract international travelers through global OTAs while capturing local market share on regional booking engines.',
      icon: 'trending_up',
    },
  ];

  const accommodationTypes = [
    {
      type: 'Independent Hotels',
      desc: 'Save staff hours and compete effectively with larger chains without needing a dedicated IT department.',
      icon: 'apartment',
    },
    {
      type: 'Boutique Hotels & Resorts',
      desc: 'Showcase unique room tiers and dynamic holiday package rates across global platforms smoothly.',
      icon: 'villa',
    },
    {
      type: 'Motels & Roadhouses',
      desc: 'Centralize last-minute walk-ins, phone bookings, and online reservations without double-booking rooms.',
      icon: 'hotel',
    },
    {
      type: 'Serviced Apartments',
      desc: 'Manage variable minimum stay restrictions and extended-stay bookings across OTAs and Airbnb.',
      icon: 'domain',
    },
    {
      type: 'Multi-Property Operators',
      desc: 'Control inventory, unified group reporting, and rate strategies across multiple properties from one login.',
      icon: 'corporate_fare',
    },
  ];

  const featuresToCheck = [
    { title: 'Reliable 2-Way Synchronisation', desc: 'Sends rate/inventory updates and automatically pulls new bookings and modifications back in.' },
    { title: 'Broad Relevant OTA Connectivity', desc: 'Connects to both global OTAs (Booking, Agoda, Airbnb, Expedia) and regional leaders (Traveloka).' },
    { title: 'Direct PMS & Front Desk Integration', desc: 'Seamlessly works alongside your property management system and master room calendar.' },
    { title: 'Intuitive Room & Rate Mapping', desc: 'Easy visual mapping between room categories, meal plans, and OTA rate structures.' },
    { title: 'Instant Error Alerts & Audit Logs', desc: 'Transparent logs showing exact sync timestamps and instant connectivity status.' },
    { title: 'Clean, Modern User Interface', desc: 'Fast, responsive interface that your front desk staff can master in minutes.' },
    { title: 'Dedicated Regional Support', desc: 'Local time-zone assistance in Australia and Southeast Asia with responsive onboarding experts.' },
    { title: 'Transparent Pricing', desc: 'Hotel / Resort: $20/month for 1–4 rooms (+$5 per extra room) · Villa: $14/month for 1–2 rooms (+$7 per extra room). No hidden commissions or long-term contracts.' },
  ];

  const faqs = [
    {
      q: 'What is a hotel channel manager?',
      a: 'A hotel channel manager is software that helps hotels manage and synchronise room availability, rates and reservations across multiple online booking channels from one central platform.',
    },
    {
      q: 'What is an OTA channel manager?',
      a: 'An OTA channel manager is a system that connects a hotel with multiple online travel agencies (such as Booking.com, Agoda, Expedia, Airbnb, Traveloka) and synchronises inventory and bookings between the hotel and those platforms.',
    },
    {
      q: 'Does a channel manager prevent overbooking?',
      a: 'A channel manager can significantly reduce the risk of overbooking by synchronising inventory in real-time across connected channels. When a room is booked on one OTA, availability is automatically reduced on all others.',
    },
    {
      q: 'Is a channel manager the same as a PMS?',
      a: 'No. A PMS (Property Management System) primarily manages internal hotel operations (check-in, housekeeping, guest profiles, room assignments), whereas a channel manager focuses on external distribution across online booking channels.',
    },
    {
      q: 'Is a channel manager the same as a booking engine?',
      a: 'No. A booking engine allows guests to book directly on your hotel website commission-free. A channel manager distributes your inventory across third-party OTAs. Using both together gives you maximum online reach and high direct bookings.',
    },
    {
      q: 'Do small hotels need a channel manager?',
      a: 'Yes. Small hotels, motels, and boutique properties benefit greatly because even managing 2 to 4 OTAs manually consumes valuable staff hours and introduces human error and double-booking risks.',
    },
    {
      q: 'How many OTAs can a hotel use with a channel manager?',
      a: 'With Zleeper, hotels can connect to 300+ global and regional OTAs. Hoteliers should focus on connecting to the platforms that attract their highest-value target guests.',
    },
    {
      q: 'Can a channel manager connect to a PMS?',
      a: 'Yes. Zleeper includes both an integrated Front Office PMS and channel manager in one platform, and can also integrate with external PMS systems to synchronize rates, reservations, and inventory.',
    },
    {
      q: 'Does Zleeper support hotels in Australia?',
      a: 'Yes. Zleeper has an established market presence in Australia, offering AUD billing, local time zone support, and full compliance with Australian hospitality standards.',
    },
    {
      q: 'Does Zleeper support hotels in Southeast Asia?',
      a: 'Yes. Zleeper has dedicated presence across Indonesia, Singapore, Thailand, Malaysia, Vietnam, and the Philippines, with multi-currency support and direct integration with regional favorites like Traveloka and Agoda.',
    },
  ];

  return (
    <article className="min-h-screen bg-[#f6fafd] text-[#0f172a] pt-24 pb-20">
      {/* Top Breadcrumb & Share Bar */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-sm">
          {/* Breadcrumbs */}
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
              What Is a Hotel Channel Manager?
            </span>
          </nav>

          {/* Social Share & Copy Link */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              title="Copy article link"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">
                {copiedLink ? 'check_circle' : 'link'}
              </span>
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                `${articleTitle} - ${articleUrl}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-xl transition-colors"
              title="Share on WhatsApp"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
            </a>

            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                articleUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-[#0077b5]/10 hover:bg-[#0077b5]/20 text-[#0077b5] rounded-xl transition-colors"
              title="Share on LinkedIn"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Article Content */}
          <div className="lg:col-span-8 space-y-10">
            {/* Article Header Card */}
            <header className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-[0_12px_40px_rgba(0,88,188,0.06)] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-100/60 via-cyan-50/40 to-transparent rounded-bl-full pointer-events-none" />

              {/* Tag & Reading Time */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 bg-[#0058bc]/10 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0058bc] animate-pulse" />
                  Hotel Distribution Guide 2026
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">timer</span>
                  7 Min Read
                </span>
                <span className="px-3 py-1 bg-emerald-100/80 text-emerald-900 text-xs font-semibold rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  Complete 2026 Standard
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-[1.25]">
                What Is a Hotel Channel Manager? Complete Guide for Hotels in 2026
              </h1>

              {/* Author & Publication meta */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0058bc] flex items-center justify-center text-white font-bold shadow-md">
                    <ZleeperLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#0f172a]">
                      Zleeper Hospitality Insights Team
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Hotel Channel Management & Distribution
                    </div>
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-400">
                  Published for 2026 Hospitality Standards
                </div>
              </div>
            </header>

            {/* Core Definition Highlight Box */}
            <section className="bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 rounded-3xl p-6 sm:p-8 border border-blue-100 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-[#0058bc] text-white flex items-center justify-center text-sm font-bold shadow-xs">
                  💡
                </span>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0058bc]">
                  Definition at a Glance
                </h3>
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                <strong>A hotel channel manager</strong> is a software solution that helps hotels manage their room rates, availability and bookings across multiple online booking channels from one central platform.
              </p>
              <blockquote className="p-4 bg-white/80 backdrop-blur-sm rounded-2xl border-l-4 border-[#0058bc] text-slate-700 text-sm sm:text-base font-medium italic">
                “In simple terms: A hotel channel manager helps you sell your rooms across multiple channels without having to manage each channel manually.”
              </blockquote>
            </section>

            {/* VISUAL DIAGRAM 1: How a Channel Manager Works (Interactive 2-Way Sync) */}
            <section className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#0058bc]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-4">
                <div>
                  <span className="text-[11px] font-extrabold text-[#00d2ff] uppercase tracking-widest flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">sync_alt</span>
                    Interactive Distribution Engine
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                    How Two-Way Synchronisation Works in Real Time
                  </h3>
                </div>
                <span className="text-xs text-slate-300 bg-white/10 px-3 py-1 rounded-full self-start sm:self-auto">
                  Click steps below to explore
                </span>
              </div>

              {/* Step Navigation Bar */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {syncSteps.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSyncStep(idx)}
                    className={`p-2 sm:p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col items-center sm:items-start gap-1 ${
                      activeSyncStep === idx
                        ? 'bg-[#0058bc] border-blue-400 shadow-lg text-white'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold opacity-75">{s.step}</span>
                    <span className="material-symbols-outlined text-sm sm:text-base">{s.icon}</span>
                    <span className="text-[10px] font-bold hidden sm:block truncate max-w-full">
                      {s.badge}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Step Showcase Card */}
              <div className="p-5 sm:p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-[#00d2ff] text-[#0f172a] font-extrabold flex items-center justify-center text-sm shadow-md">
                      {syncSteps[activeSyncStep].step}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-white">
                      {syncSteps[activeSyncStep].title}
                    </h4>
                  </div>
                  <span className="px-2.5 py-0.5 bg-[#00d2ff]/20 text-[#00d2ff] text-[11px] font-bold rounded-full border border-[#00d2ff]/40">
                    {syncSteps[activeSyncStep].badge}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {syncSteps[activeSyncStep].desc}
                </p>
              </div>

              {/* Central Connection Flow Schema */}
              <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-700/80 text-center space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Data Architecture
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-xs font-bold">
                  <div className="px-4 py-2 bg-blue-900/60 border border-blue-500/50 rounded-xl text-blue-200">
                    🏢 Hotel PMS / Master System
                  </div>
                  <span className="material-symbols-outlined text-[#00d2ff] rotate-90 sm:rotate-0">
                    sync_alt
                  </span>
                  <div className="px-4 py-2 bg-[#0058bc] border border-blue-400 rounded-xl text-white shadow-md flex items-center gap-2">
                    <ZleeperLogo className="w-4 h-4" />
                    <span>Zleeper Channel Manager</span>
                  </div>
                  <span className="material-symbols-outlined text-[#00d2ff] rotate-90 sm:rotate-0">
                    sync_alt
                  </span>
                  <div className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-xl text-slate-200">
                    🌐 Booking.com • Agoda • Expedia • Airbnb • Traveloka
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Why Do Hotels Need a Channel Manager? */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#0058bc]/10 text-[#0058bc] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">explore</span>
                </span>
                Why Do Hotels Need a Channel Manager?
              </h2>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The way travellers book accommodation has changed significantly. Guests no longer rely only on a hotel's website or phone number. They discover and book properties across a multitude of channels:
              </p>

              {/* Channels Grid with Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { name: 'Booking.com', type: 'Global OTA', icon: 'hotel' },
                  { name: 'Agoda', type: 'Asia-Pacific Leader', icon: 'bed' },
                  { name: 'Expedia Group', type: 'Global Network', icon: 'flight' },
                  { name: 'Airbnb & Vrbo', type: 'Vacation Rentals', icon: 'villa' },
                  { name: 'Traveloka', type: 'Southeast Asia Hub', icon: 'travel_explore' },
                  { name: 'Metasearch', type: 'Google Hotels & Trivago', icon: 'search' },
                  { name: 'Direct Website', type: '0% Commission Engine', icon: 'language' },
                  { name: 'Corporate Partners', type: 'Consortia & Wholesalers', icon: 'handshake' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-start gap-1"
                  >
                    <div className="flex items-center gap-1.5 text-[#0058bc]">
                      <span className="material-symbols-outlined text-base">{item.icon}</span>
                      <span className="text-xs font-bold text-slate-900">{item.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">{item.type}</span>
                  </div>
                ))}
              </div>

              {/* Real World Scenario */}
              <div className="p-5 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-3">
                <h4 className="text-sm font-extrabold text-amber-950 flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-600">report_problem</span>
                  The Manual Management Challenge (20 Rooms Across 5 Channels)
                </h4>
                <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                  Imagine a hotel has <strong>20 rooms</strong> and sells them through five different channels:
                </p>
                <ul className="text-xs sm:text-sm text-amber-900 space-y-1.5 list-disc list-inside">
                  <li>If one room is booked, available inventory must be updated across all 4 other extranets.</li>
                  <li>If weekend rates change, prices must be updated manually in 5 different dashboards.</li>
                  <li>If a guest cancels, the room must be reopened immediately before it goes unsold.</li>
                </ul>
                <p className="text-xs text-amber-950 font-bold">
                  Doing this manually is stressful, error-prone, and leads to costly double bookings. A channel manager automates this entire cycle.
                </p>
              </div>
            </section>

            {/* Section 3: What Does a Channel Manager Manage? */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-[#0058bc]/10 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full">
                  Inventory & Control Areas
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  What Does a Hotel Channel Manager Manage?
                </h2>
                <p className="text-slate-600 text-sm">
                  A modern channel manager synchronizes all vital distribution parameters in one central master calendar:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {managementAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/80 transition-colors space-y-2"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${area.color} text-white flex items-center justify-center shadow-sm`}
                      >
                        <span className="material-symbols-outlined text-lg">{area.icon}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{area.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{area.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* VISUAL COMPARISON: PMS vs Channel Manager vs Booking Engine */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-900 text-xs font-extrabold uppercase tracking-wider rounded-full">
                  Technology Stack Clarity
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  Hotel Tech Ecosystem: PMS vs Channel Manager vs Booking Engine
                </h2>
                <p className="text-slate-600 text-sm">
                  One of the most common questions: <em>"If I already have a PMS, do I need a channel manager?"</em>
                </p>
              </div>

              {/* Interactive 3-Tab Selector */}
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-2xl">
                {[
                  { key: 'pms', label: '1. PMS (Operations)', icon: 'hotel' },
                  { key: 'channel', label: '2. Channel Manager (Distribution)', icon: 'hub' },
                  { key: 'engine', label: '3. Booking Engine (Direct Web)', icon: 'shopping_cart' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTechTab(tab.key as any)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      activeTechTab === tab.key
                        ? 'bg-white text-[#0058bc] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">{tab.icon}</span>
                    <span className="text-center truncate">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Details */}
              {activeTechTab === 'pms' && (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-blue-100 text-[#0058bc] text-xs font-bold rounded-md">
                      Property Management System
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">PMS = Manage Your Property</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Designed for on-property daily operations: guest check-ins/check-outs, room keycards, housekeeping room statuses, folio billing, night audits, and staff management.
                  </p>
                </div>
              )}

              {activeTechTab === 'channel' && (
                <div className="p-6 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#0058bc] text-white text-xs font-bold rounded-md">
                      Distribution Engine
                    </span>
                    <h3 className="text-base font-extrabold text-blue-950">Channel Manager = Manage Your Distribution</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-blue-900 leading-relaxed">
                    Connects your hotel inventory to 300+ external online booking channels (Booking.com, Agoda, Expedia, Airbnb, Traveloka). Automatically synchronises live room availability and dynamic rate plans across all OTAs simultaneously.
                  </p>
                </div>
              )}

              {activeTechTab === 'engine' && (
                <div className="p-6 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-emerald-600 text-white text-xs font-bold rounded-md">
                      Direct Bookings
                    </span>
                    <h3 className="text-base font-extrabold text-emerald-950">Booking Engine = Direct Web Bookings</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                    Embedded directly on your hotel website so guests can book directly with 0% OTA commission. Syncs live room rates directly from your channel manager and PMS.
                  </p>
                </div>
              )}

              {/* All-in-One Trio Summary */}
              <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#00d2ff]">The Complete 2026 Hospitality Stack</div>
                  <p className="text-xs text-slate-300">
                    PMS + Channel Manager + Booking Engine = Maximum Reach, High Direct Margins, Zero Double Bookings.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0058bc] rounded-xl text-xs font-bold text-white shrink-0">
                  <ZleeperLogo className="w-5 h-5" />
                  <span>All-in-One in Zleeper</span>
                </div>
              </div>
            </section>

            {/* Section 4: Benefits of Using a Hotel Channel Manager */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider rounded-full">
                  Tangible Outcomes
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  6 Core Benefits of Using a Hotel Channel Manager
                </h2>
              </div>

              <div className="space-y-4">
                {benefits.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-slate-50 hover:bg-white rounded-2xl border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-[#0058bc]/10 text-[#0058bc] font-extrabold flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">{b.icon}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#0058bc]">{b.num}.</span>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{b.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Who Should Use & When to Adopt */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Target Properties
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  Who Should Use a Hotel Channel Manager?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {accommodationTypes.map((acc, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3"
                  >
                    <span className="material-symbols-outlined text-[#0058bc] text-2xl mt-0.5">
                      {acc.icon}
                    </span>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">{acc.type}</h3>
                      <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-0.5">
                        {acc.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Diagnostic Checklist */}
              <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 space-y-3">
                <h4 className="text-sm font-extrabold text-blue-950 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#0058bc]">checklist</span>
                  When Does a Hotel Need a Channel Manager?
                </h4>
                <p className="text-xs sm:text-sm text-blue-900">
                  You should adopt a channel manager immediately if:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-blue-900 font-medium">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> You sell rooms on 2 or more OTAs
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> Staff spend 1+ hour daily updating extranets
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> You have experienced overbooking anxiety
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> You frequently adjust weekend or seasonal rates
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> You manage multiple rental units or boutique rooms
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> You want to add more regional channels like Traveloka
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: What Features to Look For */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider rounded-full">
                  Buyer's Checklist
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  8 Features to Look For in a Hotel Channel Manager
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  When comparing providers, make sure your software passes these 8 essential criteria:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featuresToCheck.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">{f.title}</h3>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-600 pl-7 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Regional Focus: Australia & Southeast Asia */}
            <section className="bg-gradient-to-br from-[#0058bc] to-[#003c80] rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-6 relative overflow-hidden">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
                  Regional Hospitality Advantage
                </span>
                <h2 className="text-xl sm:text-3xl font-extrabold leading-tight">
                  Why Local Support Matters in Australia & Southeast Asia
                </h2>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  Hotel technology is about people and responsive service. When your room inventory and rates are live across multiple channels, you need fast, local time-zone support.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                  <div className="text-lg">🇦🇺 Australia Presence</div>
                  <p className="text-xs text-white/80">Local onboarding, AUD pricing, and synchronization with top Australian OTAs.</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                  <div className="text-lg">🇸🇬 🇮🇩 🇹🇭 🇲🇾 🇻🇳 🇵🇭 Southeast Asia</div>
                  <p className="text-xs text-white/80">Direct connectivity with Traveloka, Agoda, and multi-currency support.</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                  <div className="text-lg">⚡ Instant Onboarding</div>
                  <p className="text-xs text-white/80">Guided room mapping and live channel verification within 24 hours.</p>
                </div>
              </div>
            </section>

            {/* Cross-Link Card to Related Articles */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl border border-blue-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0058bc]">
                  Related Guides & Tutorials
                </span>
                {onBackToBlog && (
                  <button
                    onClick={onBackToBlog}
                    className="text-xs font-bold text-[#0058bc] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>All Articles</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/how-does-a-hotel-channel-manager-work/')}
                  className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
                >
                  <span className="text-[10px] font-bold text-[#0058bc] uppercase">Step-by-Step Guide</span>
                  <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors mt-1">
                    How Does a Hotel Channel Manager Work?
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    Discover the technical lifecycle: PMS triggers, OTA API webhooks, sync delay benchmarks.
                  </p>
                </div>

                <div
                  onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/why-use-hotel-channel-manager/')}
                  className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
                >
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">Commercial Analysis</span>
                  <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors mt-1">
                    Why Hotels Should Use a Channel Manager: 10 Reasons
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    10 proven drivers for boutique hotels, pricing from $20/month for hotels & resorts (1–4 rooms) and $14/month for villas (1–2 rooms), and operational ROI.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive FAQ Section */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Frequently Asked Questions
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">
                  Frequently Asked Questions About Hotel Channel Managers
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Quick answers for hotel owners, general managers, and front desk operators.
                </p>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-2xl overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <span className="material-symbols-outlined text-slate-400 transition-transform">
                          {isOpen ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom Conversion Card */}
            <div className="bg-gradient-to-br from-[#0f172a] via-[#0058bc] to-[#00d2ff] rounded-3xl p-8 sm:p-12 text-white shadow-2xl text-center space-y-6 relative overflow-hidden">
              <div className="space-y-3 max-w-xl mx-auto">
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
                  14-Day Free Trial • Zero Setup Fees
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Ready to Simplify Your Hotel Distribution?
                </h2>
                <p className="text-white/80 text-sm sm:text-base">
                  Spend less time managing channel extranets. Spend more time delighting your guests with Zleeper.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={onOpenSignUp}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#0058bc] font-extrabold text-sm sm:text-base rounded-2xl shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Start 14-Day Free Trial</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button
                  onClick={onOpenDemo}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-base rounded-2xl transition-all cursor-pointer"
                >
                  Book a Live Demo
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Quick Summary Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="material-symbols-outlined text-[#0058bc] text-xl">menu_book</span>
                <h3 className="text-sm font-extrabold text-[#0f172a]">Article Overview</h3>
              </div>

              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">1.</span> What is a Channel Manager?
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">2.</span> Why Hotels Need It in 2026
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">3.</span> How 2-Way Synchronisation Works
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">4.</span> PMS vs Channel Manager vs Booking Engine
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">5.</span> 6 Core Operational Benefits
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">6.</span> 8-Point Buyer's Feature Checklist
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">7.</span> Local Australia & SEA Support
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#0058bc] font-bold">8.</span> Frequently Asked Questions
                </li>
              </ul>
            </div>

            {/* Quick CTA Box */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/80 rounded-3xl p-6 border border-blue-100 space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#0058bc] text-white flex items-center justify-center mx-auto shadow-md">
                <span className="material-symbols-outlined text-2xl">rocket_launch</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-[#0f172a]">Try Zleeper Free</h4>
                <p className="text-xs text-slate-600">
                  Full access to channel sync, front office PMS, and analytics for 14 days.
                </p>
              </div>
              <button
                onClick={onOpenSignUp}
                className="w-full py-3 bg-[#0058bc] text-white text-xs font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Start Free Trial</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Support Hub Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0058bc] text-xl">support_agent</span>
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                  Speak with an Expert
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Have questions about connecting your property or mapping rates? Our team is available across Australia & Southeast Asia.
              </p>
              <button
                onClick={onOpenDemo}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Request Live Walkthrough
              </button>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
