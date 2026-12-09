import React, { useState, useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';
import { getPricingDetails } from './SignUpPage';

interface BlogBenefitsArticleProps {
  onBackToHome: () => void;
  onBackToBlog?: () => void;
  onOpenSignUp: () => void;
  onOpenDemo: () => void;
  onOpenOtherArticle?: (slug?: string) => void;
}

export const BlogBenefitsArticle: React.FC<BlogBenefitsArticleProps> = ({
  onBackToHome,
  onBackToBlog,
  onOpenSignUp,
  onOpenDemo,
  onOpenOtherArticle,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedBenefitCategory, setSelectedBenefitCategory] = useState<'all' | 'operations' | 'revenue' | 'distribution'>('all');
  
  // Interactive ROI & Time Saved Calculator
  const [roomCount, setRoomCount] = useState<number>(30);
  const [connectedOtas, setConnectedOtas] = useState<number>(5);

  // Calculate estimated weekly and monthly time saved and overbooking risk reduction
  const weeklyHoursSaved = Math.round((connectedOtas * 1.8 + roomCount * 0.1) * 10) / 10;
  const monthlyHoursSaved = Math.round(weeklyHoursSaved * 4.3);
  const monthlyAdminCostSaved = Math.round(monthlyHoursSaved * 28); // assuming ~$28/hr front desk labor

  // SEO: Update Meta, Title, Canonical and JSON-LD structured data
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Benefits of Using a Hotel Channel Manager | Zleeper';

    let metaDescTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.name = 'description';
      document.head.appendChild(metaDescTag);
    }
    const prevDesc = metaDescTag.content;
    metaDescTag.content =
      'Discover the benefits of using a hotel channel manager, from reducing overbookings and saving time to managing OTAs, improving distribution and increasing hotel revenue.';

    let metaKeywordsTag = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!metaKeywordsTag) {
      metaKeywordsTag = document.createElement('meta');
      metaKeywordsTag.name = 'keywords';
      document.head.appendChild(metaKeywordsTag);
    }
    metaKeywordsTag.content =
      'benefits of hotel channel manager, hotel channel manager benefits, benefits of using a channel manager, hotel channel management software, hotel OTA management, hotel distribution management, OTA channel manager, hotel booking management, reduce hotel overbooking, hotel revenue management, hotel automation, channel manager Australia, channel manager Southeast Asia';

    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = 'https://zleeperglobal.com/blog/benefits-of-hotel-channel-manager/';

    // Inject SEO Schema.org JSON-LD (Article + BreadcrumbList + FAQPage)
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'zleeper-benefits-schema';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'Benefits of Using a Hotel Channel Manager: How It Can Improve Hotel Operations and Revenue',
          description:
            'Discover the benefits of using a hotel channel manager, from reducing overbookings and saving time to managing OTAs, improving distribution and increasing hotel revenue.',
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
          datePublished: '2026-02-22T08:00:00+08:00',
          dateModified: '2026-02-22T08:00:00+08:00',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': 'https://zleeperglobal.com/blog/benefits-of-hotel-channel-manager/',
          },
          keywords: [
            'benefits of hotel channel manager',
            'hotel channel manager benefits',
            'benefits of using a channel manager',
            'hotel channel management software',
            'hotel OTA management',
            'hotel distribution management',
            'reduce hotel overbooking',
            'hotel revenue management',
            'channel manager Australia',
            'channel manager Southeast Asia',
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
              name: 'Benefits of Using a Hotel Channel Manager',
              item: 'https://zleeperglobal.com/blog/benefits-of-hotel-channel-manager/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What are the main benefits of a hotel channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The main benefits include reducing manual OTA management, improving inventory control, reducing the risk of overbookings, managing rates more efficiently, expanding online distribution and saving hotel staff time.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can a channel manager increase hotel bookings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A channel manager does not guarantee more bookings. However, it makes it easier for hotels to distribute rooms across multiple relevant booking channels, creating more opportunities for potential guests to discover and book the property.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does a channel manager reduce overbooking?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. By synchronising room availability across connected channels in real time, a channel manager significantly reduces conflicting inventory and double bookings.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is a channel manager useful for small hotels?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Small hotels, motels, and boutique resorts benefit significantly if they sell through multiple OTAs or spend time manually updating individual extranets.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can a channel manager manage hotel rates?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Many channel managers support dynamic rate distribution, derived rate plans, and booking restrictions across all connected booking channels.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does a channel manager replace a PMS?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. A PMS primarily manages hotel operations, guest folios, and internal front desk workflows, while a channel manager focuses on online distribution.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between an OTA and a channel manager?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'An OTA (like Booking.com or Agoda) is a consumer booking platform where travelers reserve rooms. A channel manager is the backend software that synchronises inventory and rates across those OTAs.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does Zleeper support hotels in Australia and Southeast Asia?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Zleeper has dedicated market presence in Australia and Southeast Asia with localized customer support teams.',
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
      const existing = document.getElementById('zleeper-benefits-schema');
      if (existing) existing.remove();
    };
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const benefitsList = [
    {
      num: 1,
      category: 'operations',
      title: 'Spend Less Time Managing Multiple OTAs',
      subtitle: 'Eliminate repetitive manual extranet logins',
      desc: 'Without a channel manager, staff must log into 5 to 10 separate OTA extranets to update inventory, rates, and restrictions. A channel manager centralises all distribution in one intuitive dashboard.',
      stat: '10+ hrs/wk saved',
      icon: 'schedule',
    },
    {
      num: 2,
      category: 'operations',
      title: 'Reduce the Risk of Hotel Overbookings',
      subtitle: 'Instant inventory closure across all OTAs',
      desc: 'When a room is booked on Agoda, availability updates immediately on Booking.com and Expedia, preventing two guests from booking the same last remaining room.',
      stat: '99% double-booking risk drop',
      icon: 'shield_locked',
    },
    {
      num: 3,
      category: 'distribution',
      title: 'Keep Hotel Availability Constantly Synchronised',
      subtitle: 'Dynamic pooled room counts 24/7',
      desc: 'Whether handling 10 morning bookings, 2 cancellations, or 5 last-minute walk-ins, real-time 2-way sync keeps online inventory accurately mirrored across every sales touchpoint.',
      stat: 'Real-time 2-Way Sync',
      icon: 'sync',
    },
    {
      num: 4,
      category: 'revenue',
      title: 'Manage Hotel Rates & Dynamic Pricing Efficiently',
      subtitle: 'Instant price changes across all channels',
      desc: 'Adjust room rates for high-demand weekends, public holidays, or local events from a single screen. Rates push to connected OTAs in seconds without manual entry errors.',
      stat: 'Instant bulk rate pushes',
      icon: 'trending_up',
    },
    {
      num: 5,
      category: 'distribution',
      title: "Expand Your Hotel's Online Distribution Reach",
      subtitle: 'Connect to regional & global travel markets',
      desc: 'Tap into global OTAs (Booking.com, Expedia) as well as regional powerhouses across Australia and Southeast Asia (Agoda, Traveloka, Trip.com) without multiplying staff workload.',
      stat: '300+ Connected Channels',
      icon: 'public',
    },
    {
      num: 6,
      category: 'revenue',
      title: 'Increase Opportunities to Generate Bookings',
      subtitle: 'Maximum visibility to diverse traveler segments',
      desc: 'Put your room inventory in front of international travelers, regional corporate guests, and weekend getaway seekers simultaneously through a diversified distribution mix.',
      stat: 'Wider guest discovery',
      icon: 'travel_explore',
    },
    {
      num: 7,
      category: 'operations',
      title: 'Reduce Costly Human Errors & Rate Typos',
      subtitle: 'Automated data flows between systems',
      desc: 'Eliminate typos such as entering $20 instead of $200, missing cancellations, or forgetting to apply a stop-sell restriction on blackout dates.',
      stat: 'Zero manual typo risk',
      icon: 'verified_user',
    },
    {
      num: 8,
      category: 'operations',
      title: 'Give Your Hotel Team More Time for Guests',
      subtitle: 'Redirect 60 hours/month to guest experience',
      desc: 'Automating administrative extranet updates gives front desk and reservations staff more time to provide exceptional guest service, handle special requests, and drive positive reviews.',
      stat: '60 hrs/mo redirected',
      icon: 'groups',
    },
    {
      num: 9,
      category: 'distribution',
      title: 'Make Hotel Distribution Seamlessly Scalable',
      subtitle: 'Add new OTAs and room types effortlessly',
      desc: 'Scale from 2 OTAs to 8 OTAs, or add extra units and properties, without increasing front office administrative headcount.',
      stat: 'Infinite scalability',
      icon: 'auto_graph',
    },
    {
      num: 10,
      category: 'revenue',
      title: 'Improve Centralised Inventory Control',
      subtitle: 'Never leave sellable rooms stranded',
      desc: 'A unified inventory pool ensures that every empty room is visible across all channels until the moment it sells, eliminating empty unsold room waste.',
      stat: 'Maximized occupancy',
      icon: 'inventory_2',
    },
    {
      num: 11,
      category: 'revenue',
      title: 'Manage Rate Plans, Minimum Stays & Restrictions',
      subtitle: 'Deep control over booking conditions',
      desc: 'Distribute non-refundable rates, breakfast packages, minimum length of stay (MLOS), closed-to-arrival (CTA), and stop-sells with granular precision.',
      stat: 'Granular restrictions',
      icon: 'tune',
    },
    {
      num: 12,
      category: 'operations',
      title: 'Improve Online Rate & Policy Consistency',
      subtitle: 'Eliminate guest confusion and rate parity disputes',
      desc: 'Ensure that the pricing, cancellation policies, and room photos shown on OTAs align with hotel standards, maintaining high brand credibility and guest trust.',
      stat: 'Consistent brand parity',
      icon: 'fact_check',
    },
    {
      num: 13,
      category: 'revenue',
      title: 'Support an Agile Hotel Revenue Management Strategy',
      subtitle: 'Rapid reaction to market demand shifts',
      desc: 'Quickly launch flash promotions or implement surge pricing during peak demand periods to maximize Average Daily Rate (ADR) and RevPAR.',
      stat: 'Higher ADR & RevPAR',
      icon: 'payments',
    },
    {
      num: 14,
      category: 'distribution',
      title: 'Combine Direct Bookings & OTA Reach in Harmony',
      subtitle: 'A balanced, profitable distribution mix',
      desc: 'Use OTAs as a billboard for initial guest discovery while driving repeat guests to your official booking engine with synchronized room availability.',
      stat: 'Balanced distribution',
      icon: 'alt_route',
    },
    {
      num: 15,
      category: 'operations',
      title: 'Simplify Multi-Channel Hotel Operations',
      subtitle: 'One central hub for all reservations & folios',
      desc: 'Reservations, cancellations, and guest notes from all OTAs automatically feed into your PMS calendar, creating a unified operational workflow.',
      stat: 'Single source of truth',
      icon: 'hub',
    },
    {
      num: 16,
      category: 'operations',
      title: 'Local Support & Regional Expertise in APAC',
      subtitle: 'Support teams who understand your timezone & market',
      desc: 'Access responsive local support across Australia and Southeast Asia for fast onboarding, mapping assistance, and real-time troubleshooting.',
      stat: 'Dedicated APAC support',
      icon: 'support_agent',
    },
  ];

  const filteredBenefits = selectedBenefitCategory === 'all'
    ? benefitsList
    : benefitsList.filter((b) => b.category === selectedBenefitCategory);

  const faqs = [
    {
      q: 'What are the main benefits of a hotel channel manager?',
      a: 'The main benefits include reducing manual OTA management, improving inventory control, reducing the risk of overbookings, managing rates dynamically, expanding online distribution to 300+ channels, and saving hotel staff up to 60 hours per month.',
    },
    {
      q: 'Can a channel manager increase hotel bookings?',
      a: 'A channel manager does not magically generate bookings on its own, but it allows your property to be listed across more high-traffic OTAs and regional platforms without extra manual labor, substantially increasing your property’s discovery and booking opportunities.',
    },
    {
      q: 'Does a channel manager reduce overbooking?',
      a: 'Yes. By synchronising room availability in real-time across all connected channels (Booking.com, Agoda, Expedia, Airbnb, etc.), a channel manager closes inventory immediately after a reservation occurs, drastically minimizing conflicting bookings.',
    },
    {
      q: 'Is a channel manager useful for small hotels?',
      a: 'Absolutely. Independent hotels, motels, and boutique resorts often have lean teams. A channel manager frees up front desk staff from hours of repetitive extranet updates, allowing them to focus on guest service.',
    },
    {
      q: 'Can a channel manager manage hotel rates and restrictions?',
      a: 'Yes. Modern channel managers like Zleeper allow you to push rate changes, multiple rate plans (flexible, non-refundable, breakfast included), and restrictions (Min Stay, Closed to Arrival, Stop-Sell) across all channels simultaneously.',
    },
    {
      q: 'Does a channel manager replace a PMS?',
      a: 'No. A Property Management System (PMS) manages internal operations such as front desk check-in, room keys, housekeeping, and billing folios. A channel manager handles external distribution to OTAs. They work hand-in-hand.',
    },
    {
      q: 'What is the difference between an OTA and a channel manager?',
      a: 'An OTA (like Booking.com, Agoda, Expedia) is an online travel agency where guests search and book rooms. A channel manager is the central software that connects your hotel to all these OTAs and keeps your availability and pricing synchronized.',
    },
    {
      q: 'Does Zleeper provide local support for hotels in Australia and Southeast Asia?',
      a: 'Yes. Zleeper has regional market presence and local customer support teams across Australia (Sydney, Melbourne, Brisbane, Perth) and Southeast Asia (Indonesia, Thailand, Malaysia, Singapore, Philippines, Vietnam).',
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
              Benefits of Hotel Channel Manager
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
                Strategic Operations & Revenue Guide
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                16 Key Operational Benefits
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Benefits of Using a Hotel Channel Manager: How It Can Improve Hotel Operations and Revenue
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              Discover the comprehensive benefits of using a hotel channel manager—from eliminating overbookings and saving 60+ staff hours a month, to managing 300+ OTAs, maximizing RevPAR, and expanding your global market reach.
            </p>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0058bc] flex items-center justify-center text-white font-bold text-sm shadow-md">
                  <ZleeperLogo className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Zleeper Hospitality Insights Team</div>
                  <div className="text-slate-400">Revenue Management & Front Desk Operations</div>
                </div>
              </div>

              <div className="flex items-center gap-4 font-medium text-slate-300">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">calendar_today</span>
                  Published Feb 22, 2026
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#00d2ff]">schedule</span>
                  9 Min Read
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Executive Summary Callout Box */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-[0_10px_40px_rgba(0,88,188,0.06)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0058bc] uppercase tracking-wider">
            <span className="material-symbols-outlined text-[20px]">lightbulb</span>
            <span>Executive Overview: The True Value of a Channel Manager</span>
          </div>

          <blockquote className="border-l-4 border-[#0058bc] pl-4 py-1 text-slate-800 text-lg font-bold italic leading-snug">
            &ldquo;Running a hotel is no longer just about filling rooms—it is about managing complex multi-channel distribution. A channel manager transforms isolated OTA extranets into one synchronized ecosystem, giving hotel teams back their most valuable asset: time.&rdquo;
          </blockquote>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Today&apos;s travelers discover accommodation across dozens of platforms: Booking.com, Agoda, Expedia, Airbnb, Traveloka, and direct hotel websites. Without automated channel management, keeping availability, rates, and restrictions updated manually is an unsustainable operational burden that leads to double bookings and lost revenue.
          </p>
        </section>

        {/* Interactive ROI & Time Saved Calculator */}
        <section className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0058bc] rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00d2ff]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-2">
            <span className="px-3 py-1 bg-white/10 text-[#00d2ff] text-xs font-extrabold uppercase tracking-wider rounded-full border border-white/15">
              Interactive Hotel Operational ROI Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Calculate Your Property&apos;s Time & Labor Savings
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              See how much administrative time and labor cost your front desk and reservations team can save each month by adopting automated 2-way channel management.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Input Sliders */}
            <div className="lg:col-span-6 space-y-6 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span>Number of Total Hotel Rooms:</span>
                  <span className="text-[#00d2ff] font-mono text-sm">{roomCount} Rooms</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={200}
                  step={5}
                  value={roomCount}
                  onChange={(e) => setRoomCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#00d2ff]"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>5 Rooms (Boutique)</span>
                  <span>100 Rooms</span>
                  <span>200+ Rooms</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-200">
                  <span>Connected OTA & Booking Channels:</span>
                  <span className="text-[#00d2ff] font-mono text-sm">{connectedOtas} Channels</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={connectedOtas}
                  onChange={(e) => setConnectedOtas(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#00d2ff]"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>2 Channels</span>
                  <span>6 Channels</span>
                  <span>12 Channels</span>
                </div>
              </div>
            </div>

            {/* Calculated Output Metric Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center space-y-1">
                <div className="text-[11px] font-bold text-slate-300 uppercase">Monthly Time Saved</div>
                <div className="text-3xl sm:text-4xl font-black text-[#00d2ff]">{monthlyHoursSaved} hrs</div>
                <div className="text-[11px] text-slate-300">~{weeklyHoursSaved} hours / week</div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center space-y-1">
                <div className="text-[11px] font-bold text-slate-300 uppercase">Monthly Admin Value</div>
                <div className="text-3xl sm:text-4xl font-black text-emerald-400">${monthlyAdminCostSaved}</div>
                <div className="text-[11px] text-slate-300">Est. labor productivity</div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center space-y-1">
                <div className="text-[11px] font-bold text-slate-300 uppercase">Overbooking Risk</div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">Reduced 99%</div>
                <div className="text-[11px] text-slate-300">Real-time inventory lock</div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center space-y-1">
                <div className="text-[11px] font-bold text-slate-300 uppercase">Zleeper Monthly Price</div>
                <div className="text-2xl sm:text-3xl font-black text-white">${getPricingDetails('hotel', roomCount).monthlyTotal}/mo</div>
                <div className="text-[11px] text-[#00d2ff]">Hotel / Resort: $20 for 1–4 rooms + $5/extra room</div>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable 16 Core Benefits Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full">
                Comprehensive Breakdown
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-2">
                16 Proven Benefits of a Hotel Channel Manager
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Explore how channel management enhances front desk operations, revenue management, and global distribution.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {(['all', 'operations', 'revenue', 'distribution'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedBenefitCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                    selectedBenefitCategory === cat
                      ? 'bg-[#0058bc] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat === 'all' ? 'All 16 Benefits' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Benefits Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBenefits.map((b) => (
              <div
                key={b.num}
                className="p-6 rounded-2xl bg-[#f8fbff] border border-blue-100/90 hover:border-blue-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#0058bc] text-white text-xs font-black flex items-center justify-center">
                        {b.num}
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0058bc] bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {b.category}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">bolt</span>
                      {b.stat}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0f172a] leading-snug">
                    {b.title}
                  </h3>

                  <div className="text-xs font-bold text-slate-500">{b.subtitle}</div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 flex items-center gap-2 text-slate-400 text-xs">
                  <span className="material-symbols-outlined text-[16px] text-[#0058bc]">{b.icon}</span>
                  <span className="font-semibold text-slate-600">Verified Operational Driver</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Dive Section: Why Time is the Most Valuable Asset */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            The Hidden Cost of Manual OTA Management
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The true ROI of hotel technology isn&apos;t just what the software does—it is what your front desk team <strong>no longer has to do manually</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div className="p-6 bg-red-50/60 border border-red-200 rounded-2xl space-y-3">
              <div className="text-red-700 font-extrabold text-sm uppercase flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[20px]">timer_off</span>
                <span>Without a Channel Manager (60 hrs/mo lost)</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Logging in and out of 6 different extranets each morning.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Manually adjusting room availability every time a walk-in or direct booking arrives.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Typing guest names, addresses, and payment details manually into the PMS.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Stressful overbooking relocations and negative OTA guest reviews.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-3">
              <div className="text-emerald-800 font-extrabold text-sm uppercase flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[20px]">sentiment_very_satisfied</span>
                <span>With Zleeper Channel Manager (Time Reclaimed)</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>One single screen to adjust rates across 300+ OTAs instantly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Real-time pooled inventory synchronisation stops overbookings automatically.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>OTA bookings flow directly into your PMS calendar with zero data entry.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Staff focus 100% on guest satisfaction, concierge services, and upsells.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Accommodation Property Types Matrix */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            What Types of Properties Benefit Most?
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A channel manager is not just for 500-room luxury hotel chains. The key question is not <em>&ldquo;How many rooms do I have?&rdquo;</em> but rather <strong><em>&ldquo;How many booking channels do I need to manage?&rdquo;</em></strong>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Independent Hotels</div>
              <p className="text-slate-600">Lean teams save 10+ hours a week from manual data updates.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Boutique Resorts</div>
              <p className="text-slate-600">Distribute unique room categories and experience packages seamlessly.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Motels & Motor Inns</div>
              <p className="text-slate-600">Automate last-minute drive-by and roadside bookings 24/7.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Serviced Apartments</div>
              <p className="text-slate-600">Manage minimum stay rules and corporate extended-stay rates.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Holiday Parks & Cabins</div>
              <p className="text-slate-600">Handle seasonal demand spikes and holiday blackout periods easily.</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-1.5">
              <div className="font-bold text-sm text-[#0058bc]">Multi-Property Groups</div>
              <p className="text-slate-600">Manage multiple properties and clusters from one unified account.</p>
            </div>
          </div>
        </section>

        {/* Australia & Southeast Asia Regional Focus */}
        <section className="bg-gradient-to-r from-blue-900 via-[#0058bc] to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="px-3 py-1 bg-white/15 text-[#00d2ff] text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
              Regional Market Presence
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Built for Hotels in Australia & Southeast Asia
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
              Hospitality in Australia (Sydney, Melbourne, Brisbane, Perth, Gold Coast) and Southeast Asia (Indonesia, Thailand, Malaysia, Singapore, Philippines, Vietnam) requires connectivity with both global OTAs and high-volume regional channels. Zleeper pairs robust cloud distribution technology with local on-the-ground support in your timezone.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-4 bg-white/10 rounded-2xl border border-white/15 text-center">
              <div className="text-lg font-black text-[#00d2ff]">Australia</div>
              <div className="text-[11px] text-slate-200 mt-0.5">Local Sydney/Melbourne Support</div>
            </div>
            <div className="p-4 bg-white/10 rounded-2xl border border-white/15 text-center">
              <div className="text-lg font-black text-[#00d2ff]">Southeast Asia</div>
              <div className="text-[11px] text-slate-200 mt-0.5">Bali, Bangkok, KL, Singapore</div>
            </div>
            <div className="p-4 bg-white/10 rounded-2xl border border-white/15 text-center">
              <div className="text-lg font-black text-[#00d2ff]">Hotels $20 · Villas $14</div>
              <div className="text-[11px] text-slate-200 mt-0.5">Transparent Monthly Pricing</div>
            </div>
            <div className="p-4 bg-white/10 rounded-2xl border border-white/15 text-center">
              <div className="text-lg font-black text-[#00d2ff]">300+ OTAs</div>
              <div className="text-[11px] text-slate-200 mt-0.5">Global & Regional Channels</div>
            </div>
          </div>
        </section>

        {/* Related Guides & Cross-Link Hub */}
        <section className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl border border-blue-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0058bc]">
              Related Hospitality Guides & Tutorials
            </span>
            {onBackToBlog && (
              <button
                onClick={onBackToBlog}
                className="text-xs font-bold text-[#0058bc] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All Guides</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/how-does-a-hotel-channel-manager-work/')}
              className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
            >
              <span className="text-[10px] font-bold text-[#0058bc] uppercase">Step-by-Step Guide</span>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors mt-1">
                How Does a Hotel Channel Manager Work?
              </h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Understand 2-way sync mechanics, PMS webhooks, and room inventory lifecycle.
              </p>
            </div>

            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/what-is-a-hotel-channel-manager/')}
              className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
            >
              <span className="text-[10px] font-bold text-slate-700 uppercase">Architecture Guide</span>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors mt-1">
                What Is a Hotel Channel Manager?
              </h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Compare PMS vs Channel Manager vs Booking Engine and buyer checklists.
              </p>
            </div>

            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/why-use-hotel-channel-manager/')}
              className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
            >
              <span className="text-[10px] font-bold text-indigo-600 uppercase">Commercial Analysis</span>
              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0058bc] transition-colors mt-1">
                10 Reasons Hotels Choose Zleeper
              </h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                Explore the top 10 reasons boutique resorts switch to Zleeper, from $20/month for hotels & resorts (1–4 rooms) and $14/month for villas (1–2 rooms).
              </p>
            </div>
          </div>
        </section>

        {/* Interactive FAQ Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
          <div className="space-y-2">
            <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-extrabold uppercase tracking-wider rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Frequently Asked Questions About Channel Manager Benefits
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-4 sm:p-5 text-left bg-slate-50/50 hover:bg-slate-100/60 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="material-symbols-outlined text-[#0058bc] transition-transform duration-200 shrink-0">
                    {activeFaq === index ? 'remove_circle' : 'add_circle'}
                  </span>
                </button>

                {activeFaq === index && (
                  <div className="p-4 sm:p-5 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Call to Action Card */}
        <section className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0058bc] rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="px-3 py-1 bg-white/10 text-[#00d2ff] text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
              Transform Your Hotel Distribution
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Save Time, Eliminate Overbookings, and Grow Revenue?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Experience the full power of Zleeper Channel Manager & Front Office. 14-day free trial, transparent pricing (Hotel / Resort: $20/month for 1–4 rooms (+$5 per extra room) · Villa: $14/month for 1–2 rooms (+$7 per extra room)), and dedicated local support across Australia and Southeast Asia.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={onOpenSignUp}
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#0058bc] hover:bg-blue-50 text-sm font-extrabold rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Start 14-Day Free Trial
              </button>
              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold rounded-xl transition-all cursor-pointer"
              >
                Book a Live Demo
              </button>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
