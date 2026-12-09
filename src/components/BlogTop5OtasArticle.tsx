import React, { useState, useEffect } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

interface BlogTop5OtasArticleProps {
  onBackToHome: () => void;
  onBackToBlog?: () => void;
  onOpenSignUp: () => void;
  onOpenDemo: () => void;
  onOpenOtherArticle?: (slug?: string) => void;
}

interface OtaPlatform {
  id: string;
  name: string;
  badge: string;
  category: string;
  targetAudience: string;
  bookingLeadTime: string;
  primaryRegion: string;
  keyStrength: string;
  marketMetric: string;
  commissionRange: string;
  signUpUrl: string;
  portalName: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  bestFor: string;
  whyStartHere: string;
  requirements: string[];
  tips: string;
}

const OTA_DATA: OtaPlatform[] = [
  {
    id: 'booking',
    name: 'Booking.com',
    badge: 'Global Volume Engine',
    category: 'Global & Western Long-Haul',
    targetAudience: 'Western / International, Corporate & Couples',
    bookingLeadTime: 'Long (30–90 days)',
    primaryRegion: 'Australia, Europe, North America & SEA',
    keyStrength: 'Highest brand recognition in Australia & Western corridors; flexible booking policies.',
    marketMetric: '54%+ of accommodation search traffic in Australia',
    commissionRange: '15% – 18%',
    signUpUrl: 'https://join.booking.com',
    portalName: 'join.booking.com',
    icon: 'travel_explore',
    color: '#003580',
    bgColor: 'bg-blue-900/10',
    borderColor: 'border-blue-500/30',
    bestFor: 'High booking volume, international Western visibility, corporate travel, and multi-night hotel stays.',
    whyStartHere: 'Booking.com is the primary platform Australian tourists use when planning holidays abroad. Its transparent review system and flexible cancellation policies establish instant trust with long-haul travelers visiting Southeast Asia.',
    requirements: ['Valid property address & registration', 'High-res photos of each room category', 'Bank account details for payout processing', 'Initial rate plans & cancellation policies'],
    tips: 'Opt into the Genius loyalty program and mobile rates to capture up to 30% higher visibility in search rankings.'
  },
  {
    id: 'agoda',
    name: 'Agoda',
    badge: 'Asia-Pacific Powerhouse',
    category: 'APAC Regional & Mobile-First',
    targetAudience: 'APAC Regional, Mobile Bookers & Millennial Travelers',
    bookingLeadTime: 'Short (1–14 days)',
    primaryRegion: 'Southeast Asia, East Asia & Australia',
    keyStrength: 'Exceptional mobile penetration and unbeatable conversion rates across Southeast Asia.',
    marketMetric: '20%+ of total APAC online hotel distribution',
    commissionRange: '15% – 20%',
    signUpUrl: 'https://ycs.agoda.com',
    portalName: 'ycs.agoda.com (Agoda YCS Portal)',
    icon: 'devices',
    color: '#009a7b',
    bgColor: 'bg-emerald-900/10',
    borderColor: 'border-emerald-500/30',
    bestFor: 'Asia-Pacific dominance, price-conscious and impulse travelers, mobile app deals, and short lead-time stays.',
    whyStartHere: 'Headquartered in Singapore, Agoda dominates mobile booking app installs throughout Thailand, Vietnam, Malaysia, Indonesia, and the Philippines. If you want high-density occupancy from regional APAC flyers, Agoda is non-negotiable.',
    requirements: ['Property contact info & tax number (if applicable)', 'Room descriptions, bed configurations & amenities', 'Government ID of property owner/manager', 'High-quality interior & exterior photographs'],
    tips: 'Activate Agoda Growth Express and Mobile Rates to rank at the top of smartphone app search results where 70%+ of Agoda bookings happen.'
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    badge: 'Vacation & Boutique Specialist',
    category: 'Villas, Homestays & Boutique Stays',
    targetAudience: 'Families, Digital Nomads, Groups & Leisure Stays',
    bookingLeadTime: 'Medium (14–45 days)',
    primaryRegion: 'Australia, SEA (Bali, Phuket) & Global',
    keyStrength: 'High average booking value, long stays, and guest-host direct messaging trust.',
    marketMetric: '$36+ Billion in total economic impact across APAC',
    commissionRange: '3% (host-only) to 15% (split-fee)',
    signUpUrl: 'https://airbnb.com/host',
    portalName: 'airbnb.com/host',
    icon: 'cottage',
    color: '#FF5A5F',
    bgColor: 'bg-rose-900/10',
    borderColor: 'border-rose-500/30',
    bestFor: 'Vacation rentals, private luxury villas, boutique guesthouses, unique homestays, and weekly/monthly digital nomad stays.',
    whyStartHere: 'Australian hosts rely heavily on Airbnb for coastal holiday homes and city apartments, while Southeast Asian villa owners in Bali, Lombok, and Koh Samui generate premium night rates from Australian and European travelers seeking spacious private sanctuaries.',
    requirements: ['Clear house rules & check-in guidelines', 'Minimum 10 high-resolution photos with captions', 'Verified host identity & profile bio', 'Local government short-term rental permits (where mandated)'],
    tips: 'Aim for Superhost status by keeping response rates above 90% and cancellation rates below 1%. Superhosts enjoy a 20%+ occupancy boost.'
  },
  {
    id: 'traveloka',
    name: 'Traveloka',
    badge: 'Southeast Asia Super-App',
    category: 'Flight + Hotel Packages & Lifestyle',
    targetAudience: 'Southeast Asian Families, Mid-Range Travelers & Flight Bundlers',
    bookingLeadTime: 'Medium (15–30 days)',
    primaryRegion: 'Indonesia, Thailand, Vietnam, Malaysia, Singapore & Australia',
    keyStrength: 'Unique flight-plus-hotel cross-selling engine that bundles international flights directly with property stays.',
    marketMetric: '50M+ Monthly Active Users & ~140M App Downloads',
    commissionRange: '15% – 18%',
    signUpUrl: 'https://tera.traveloka.com',
    portalName: 'tera.traveloka.com (Traveloka TERA)',
    icon: 'flight_takeoff',
    color: '#0194f3',
    bgColor: 'bg-sky-900/10',
    borderColor: 'border-sky-500/30',
    bestFor: 'Southeast Asian cross-border traffic, flight-plus-hotel package deals, and regional corporate/leisure travelers.',
    whyStartHere: 'When an Australian traveler books a flight from Perth or Melbourne to Bali or Bangkok on Traveloka, your property can be offered as a bundle deal with their flight tickets, capturing high-intent bookings before competitors are even searched.',
    requirements: ['Business registration / Property operational permit', 'Bank account with SWIFT code for cross-border payouts', 'Complete room category descriptions', 'High-res photos of rooms and facilities'],
    tips: 'Enable Traveloka TERA Promotion Campaigns during regional holiday spikes (e.g., Lebaran, Songkran, Lunar New Year, and Australian school breaks).'
  },
  {
    id: 'tiket',
    name: 'Tiket.com',
    badge: 'Indonesian Domestic Safety Net',
    category: 'Indonesian Domestic & ASEAN Stays',
    targetAudience: 'Indonesian Domestic Travelers, ASEAN Staycationers & Weekend Getaways',
    bookingLeadTime: 'Short (1–7 days)',
    primaryRegion: 'Indonesia (Jakarta, Bali, Bandung, Surabaya, Lombok) & ASEAN',
    keyStrength: 'High loyalty from Indonesia’s fast-expanding middle class and local payment gateway integration (GoPay, OVO, QRIS, BCA).',
    marketMetric: '8M+ regular monthly site & app visits',
    commissionRange: '12% – 16%',
    signUpUrl: 'https://tiket.com/partner',
    portalName: 'tiket.com/partner',
    icon: 'loyalty',
    color: '#0064d2',
    bgColor: 'bg-indigo-900/10',
    borderColor: 'border-indigo-500/30',
    bestFor: 'Domestic tourists, staycations, weekend filling, and capturing Indonesia’s massive local travel economy.',
    whyStartHere: 'International travel can fluctuate with seasonal airline pricing, but domestic Indonesian travel delivers consistent baseline revenue 365 days a year. Listing on Tiket.com captures high weekend occupancy that Western OTAs miss entirely.',
    requirements: ['Property owner/manager Indonesian KTP or Passport', 'Property location & room details', 'Local Indonesian or international bank account details', 'Facility checklist & photos'],
    tips: 'Join Tiket.com OTW (Online Tiket Week) flash sale programs to gain massive front-page app banner exposure during peak Indonesian holiday quarters.'
  }
];

export const BlogTop5OtasArticle: React.FC<BlogTop5OtasArticleProps> = ({
  onBackToHome,
  onBackToBlog,
  onOpenSignUp,
  onOpenDemo,
  onOpenOtherArticle,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'western' | 'apac' | 'domestic'>('all');
  const [activeOtaTab, setActiveOtaTab] = useState<string>('booking');

  // Interactive 2-Way Sync Simulator State
  const [simulatedOta, setSimulatedOta] = useState<'Booking.com' | 'Agoda' | 'Airbnb' | 'Traveloka' | 'Tiket.com'>('Traveloka');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('synced');
  const [simulatedRoom, setSimulatedRoom] = useState<string>('Deluxe Ocean Suite #204');
  const [simulatedDates, setSimulatedDates] = useState<string>('Oct 12 – Oct 15');

  // SEO: Meta Tags, Title, Canonical and JSON-LD Structured Data
  useEffect(() => {
    const originalTitle = document.title;
    document.title = "How to Sign Up for Top 5 OTAs: Ultimate Guide for Hosts in SEA & Australia | Zleeper";

    let metaDescTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.name = 'description';
      document.head.appendChild(metaDescTag);
    }
    metaDescTag.content =
      "Learn where and how to list your property on Booking.com, Agoda, Airbnb, Traveloka, and Tiket. Discover sign-up links, market data, and automation tips.";

    let metaKeywordsTag = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!metaKeywordsTag) {
      metaKeywordsTag = document.createElement('meta');
      metaKeywordsTag.name = 'keywords';
      document.head.appendChild(metaKeywordsTag);
    }
    metaKeywordsTag.content =
      "how to sign up for online travel agents, top OTAs southeast asia and australia, list property on OTAs, how to list hotel on booking.com, join agoda ycs, airbnb host guide, traveloka tera sign up, tiket.com partner, hotel channel manager, prevent double bookings";

    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = 'https://zleeperglobal.com/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/';

    // Inject SEO Schema.org JSON-LD (Article + BreadcrumbList + FAQPage + ItemList)
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'zleeper-top-5-otas-schema';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'Where to List Your Property: How to Sign Up for the Top 5 OTAs in Southeast Asia & Australia',
          alternativeHeadline: 'How to Sign Up for Top 5 OTAs: Ultimate Guide for Hosts in SEA & Australia',
          description:
            'Learn where and how to list your property on Booking.com, Agoda, Airbnb, Traveloka, and Tiket. Discover sign-up links, market data, and automation tips.',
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
          datePublished: '2026-02-26T08:00:00+08:00',
          dateModified: '2026-02-26T08:00:00+08:00',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': 'https://zleeperglobal.com/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/',
          },
          keywords: [
            'how to sign up for online travel agents',
            'top OTAs southeast asia and australia',
            'list property on OTAs',
            'Booking.com host sign up',
            'Agoda YCS partner registration',
            'Airbnb host sign up guide',
            'Traveloka TERA sign up',
            'Tiket.com partner portal',
            'hotel channel manager Australia and Southeast Asia',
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
              name: 'How to Sign Up for Top 5 OTAs in SEA & Australia',
              item: 'https://zleeperglobal.com/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/',
            },
          ],
        },
        {
          '@type': 'ItemList',
          name: 'Top 5 OTAs for Property Hosts in Southeast Asia & Australia',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Booking.com',
              url: 'https://join.booking.com',
              description: 'Controls over 54% of Australia accommodation search traffic; primary engine for Western long-haul travelers.',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Agoda',
              url: 'https://ycs.agoda.com',
              description: 'Holds over 20% of APAC hotel distribution; mobile-first powerhouse for Southeast Asia.',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Airbnb',
              url: 'https://airbnb.com/host',
              description: 'Generates over $36B in economic impact across APAC; top choice for private villas, holiday homes, and multi-night stays.',
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: 'Traveloka',
              url: 'https://tera.traveloka.com',
              description: 'Southeast Asia flight and hotel super-app with 50M+ MAUs and 140M downloads for bundled bookings.',
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: 'Tiket.com',
              url: 'https://tiket.com/partner',
              description: 'Indonesia primary domestic travel app with 8M+ regular visits for baseline occupancy.',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What are the top 5 OTAs to list my property on in Southeast Asia and Australia?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The top 5 OTAs for the SEA and Australian tourism corridor are Booking.com (Western & AU volume), Agoda (APAC mobile dominance), Airbnb (vacation rentals & villas), Traveloka (SEA flight & hotel packages), and Tiket.com (Indonesian domestic stays).',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does it cost to list a hotel or villa on OTAs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Registering your property on all 5 major OTAs is completely free. There are zero upfront or monthly listing fees; you only pay a commission fee (typically 12% to 18%) when a guest completes a stayed booking.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do I prevent double bookings when listing on multiple OTAs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Using a modern 2-way hotel channel manager like Zleeper connects all 5 OTA calendars simultaneously. When a guest books on one platform (e.g. Traveloka or Agoda), Zleeper instantly blocks those dates across all other connected channels in real time.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the billboard effect for hotels on OTAs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The billboard effect occurs when travelers discover your hotel or villa on an OTA like Booking.com or Agoda, but then search your property name directly on Google to book on your direct website at 0% commission.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I set different room prices on different OTAs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. With Zleeper Channel Manager, you can set dynamic channel rate multipliers (e.g., standard rate on direct engine, +15% on high-commission OTAs) or distribute localized currencies (AUD, IDR, THB, SGD, USD) from one centralized screen.',
              },
            },
          ],
        },
      ],
    });
    document.head.appendChild(schemaScript);

    return () => {
      document.title = originalTitle;
      if (metaDescTag) metaDescTag.content = '';
      if (metaKeywordsTag) metaKeywordsTag.content = '';
      const existingScript = document.getElementById('zleeper-top-5-otas-schema');
      if (existingScript) existingScript.remove();
    };
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleTriggerSimulatedBooking = (otaName: 'Booking.com' | 'Agoda' | 'Airbnb' | 'Traveloka' | 'Tiket.com') => {
    setSimulatedOta(otaName);
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('synced');
    }, 600);
  };

  const filteredOtas = OTA_DATA.filter((item) => {
    if (selectedFilter === 'western') return item.id === 'booking' || item.id === 'airbnb';
    if (selectedFilter === 'apac') return item.id === 'agoda' || item.id === 'traveloka';
    if (selectedFilter === 'domestic') return item.id === 'tiket' || item.id === 'traveloka';
    return true;
  });

  return (
    <article className="min-h-screen bg-gradient-to-b from-[#080d1a] via-[#0b1329] to-[#0f172a] text-white selection:bg-[#0058bc] selection:text-white font-sans">
      {/* Top Header / Breadcrumb Bar */}
      <header className="border-b border-white/10 bg-[#080d1a]/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 group cursor-pointer"
              title="Return to Zleeper Homepage"
            >
              <ZleeperLogo className="h-7 w-auto text-white group-hover:scale-105 transition-transform" />
            </button>
            <span className="text-white/30 hidden sm:inline">/</span>
            <button
              onClick={onBackToBlog || onBackToHome}
              className="text-xs sm:text-sm font-semibold text-white/70 hover:text-white transition-colors cursor-pointer hidden sm:flex items-center gap-1"
            >
              <span>Insights & Blog</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
              title="Copy Article Link"
            >
              <span className="material-symbols-outlined text-[16px]">
                {copiedLink ? 'check' : 'share'}
              </span>
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>
            <button
              onClick={onOpenSignUp}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#0058bc] to-[#00d2ff] hover:from-[#004bb0] hover:to-[#00bfe6] transition-all shadow-md cursor-pointer"
            >
              <span>Start 14-Day Trial</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </header>

      {/* Article Hero Banner */}
      <section className="relative overflow-hidden pt-12 pb-16 px-4 sm:px-6 border-b border-white/10">
        {/* Glow Spheres */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0058bc]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#00d2ff]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          {/* Category & Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 bg-[#0058bc]/30 border border-[#00d2ff]/40 text-[#00d2ff] rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px]">public</span>
              Host Distribution Guide 2026
            </span>
            <span className="text-white/40">•</span>
            <span className="text-white/70 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              8 Min Read
            </span>
            <span className="text-white/40">•</span>
            <span className="text-white/70 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">calendar_today</span>
              Feb 26, 2026
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Where to List Your Property: How to Sign Up for the Top 5 OTAs in Southeast Asia & Australia
          </h1>

          {/* Subtitle / Excerpt */}
          <p className="text-base sm:text-xl text-white/80 font-normal leading-relaxed">
            The ultimate blueprint for independent hotels, boutique resorts, and vacation villa hosts looking to capture high-converting bookings across Booking.com, Agoda, Airbnb, Traveloka, and Tiket.com.
          </p>

          {/* Author Badge & Metrics Summary */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0058bc] to-[#00d2ff] flex items-center justify-center font-bold text-white shadow-md">
                ZH
              </div>
              <div>
                <p className="text-xs font-bold text-white">Zleeper Hospitality Insights Team</p>
                <p className="text-[11px] text-white/60">Distribution Architecture & Revenue Strategy</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-[11px] text-[#00D47E] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[13px]">verified</span>
                Verified Sign-Up URLs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Metrics Bar: The 5 Powerhouses */}
      <section className="bg-black/30 border-b border-white/10 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <span className="font-extrabold text-base text-[#00d2ff]">54%+</span>
            <span className="text-[11px] text-white/70">Australia Search (Booking.com)</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <span className="font-extrabold text-base text-[#00D47E]">20%+</span>
            <span className="text-[11px] text-white/70">APAC Hotel Market (Agoda)</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <span className="font-extrabold text-base text-[#FF5A5F]">$36B+</span>
            <span className="text-[11px] text-white/70">APAC Economic Impact (Airbnb)</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center">
            <span className="font-extrabold text-base text-[#0194f3]">140M</span>
            <span className="text-[11px] text-white/70">App Downloads (Traveloka)</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center col-span-2 sm:col-span-1">
            <span className="font-extrabold text-base text-[#f59e0b]">8M+</span>
            <span className="text-[11px] text-white/70">Domestic Visits (Tiket.com)</span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        
        {/* Intro Story: The SEA-Australia Travel Corridor */}
        <section className="space-y-4">
          <div className="p-6 sm:p-8 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl space-y-4 leading-relaxed text-sm sm:text-base text-white/90">
            <p>
              Whether you operate a boutique villa in <strong>Bali</strong>, a beach house in <strong>Queensland</strong>, a heritage resort in <strong>Phuket</strong>, or a bustling city hotel in <strong>Bangkok or Sydney</strong>, the cross-border travel corridor between Southeast Asia (SEA) and Australia is one of the highest-converting tourism markets in the world.
            </p>
            <p>
              Australian tourists continuously head north to SEA hubs for affordable luxury, year-round sun, and cultural escapes. In return, Southeast Asian travelers represent one of the fastest-growing demographics visiting Australia for leisure, family visits, business, and higher education.
            </p>
            <div className="p-4 bg-[#0058bc]/20 border border-[#00d2ff]/30 rounded-2xl flex items-start gap-3">
              <span className="material-symbols-outlined text-[#00d2ff] text-xl shrink-0 mt-0.5">lightbulb</span>
              <p className="text-xs sm:text-sm text-white/90 font-medium">
                <strong>The Golden Rule of Modern Distribution:</strong> If you haven’t listed your property across multiple channels yet, expanding onto major Online Travel Agencies (OTAs) is the single fastest way to increase global visibility, capture last-minute bookings, and fill quiet mid-week vacancies.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Why Starting with OTAs Is Essential */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00d2ff]">
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              <span>Distribution Fundamentals</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Why Starting with OTAs Is Essential for New Property Hosts
            </h2>
            <p className="text-sm text-white/70">
              If you rely solely on walk-ins, phone calls, or social media direct messages, your reach is limited to a tiny local audience. Listing on OTAs gives you instant scale:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Advantage 1 */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2.5 hover:border-white/20 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-[#00d2ff] flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">travel_explore</span>
              </div>
              <h3 className="text-base font-bold text-white">1. Instant Built-In Reach</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Millions of international travelers search these platforms daily, giving you immediate exposure in Sydney, Singapore, London, and Tokyo without spending a single dollar on upfront advertising.
              </p>
            </div>

            {/* Advantage 2 */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2.5 hover:border-white/20 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#00D47E]/20 text-[#00D47E] flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">price_check</span>
              </div>
              <h3 className="text-base font-bold text-white">2. Zero Upfront Cost</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Registration across all 5 major OTAs is completely free. You only pay a commission fee when a guest successfully completes a stayed reservation. No bookings = zero fees.
              </p>
            </div>

            {/* Advantage 3 */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2.5 hover:border-white/20 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <h3 className="text-base font-bold text-white">3. Built-In Trust & Security</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                OTAs manage PCI-compliant payment gateways, guest identity checks, and fraud prevention, allowing cross-border travelers to book your property in foreign currencies with full peace of mind.
              </p>
            </div>

            {/* Advantage 4 */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2.5 hover:border-white/20 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">featured_play_list</span>
              </div>
              <h3 className="text-base font-bold text-white">4. The "Billboard Effect"</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Studies show over 50% of travelers discover a property on an OTA like Booking.com or Agoda, and then search the hotel directly online to book through your direct booking engine at 0% commission.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Strategic Market Breakdown */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00D47E]">
              <span className="material-symbols-outlined text-sm">hub</span>
              <span>Portfolio Strategy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Strategic Market Breakdown: Why These 5 Platforms Work Together
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Relying on a single booking site artificially caps your revenue. Combining these five specific platforms creates a robust, multi-tier distribution engine that covers every traveler mindset, geography, and lead-time window:
            </p>
          </div>

          {/* Interactive Platform Tabs */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap gap-2 pb-4 border-b border-white/10">
              {OTA_DATA.map((ota) => (
                <button
                  key={ota.id}
                  onClick={() => setActiveOtaTab(ota.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeOtaTab === ota.id
                      ? 'bg-gradient-to-r from-[#0058bc] to-[#00d2ff] text-white shadow-lg shadow-[#0058bc]/30 scale-105'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">{ota.icon}</span>
                  <span>{ota.name}</span>
                </button>
              ))}
            </div>

            {/* Active Tab Showcase */}
            {(() => {
              const active = OTA_DATA.find((o) => o.id === activeOtaTab) || OTA_DATA[0];
              return (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white">{active.name}</h3>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#00d2ff]/20 text-[#00d2ff] border border-[#00d2ff]/30">
                          {active.badge}
                        </span>
                      </div>
                      <p className="text-xs text-white/60 mt-1">{active.category}</p>
                    </div>

                    <a
                      href={active.signUpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#080d1a] font-extrabold text-xs sm:text-sm hover:bg-white/90 transition-all shadow-md shrink-0 cursor-pointer"
                    >
                      <span>Sign Up on {active.portalName}</span>
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-white/50 block">Market Dominance</span>
                      <span className="font-bold text-white text-sm">{active.marketMetric}</span>
                    </div>
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-white/50 block">Booking Lead Time</span>
                      <span className="font-bold text-[#00d2ff] text-sm">{active.bookingLeadTime}</span>
                    </div>
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-white/50 block">Commission Range</span>
                      <span className="font-bold text-[#00D47E] text-sm">{active.commissionRange}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p><strong>Why It Fits Your Strategy:</strong> {active.whyStartHere}</p>
                    <p className="text-white/60"><strong>Primary Focus:</strong> {active.keyStrength}</p>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* Section 3: Platform Comparison Matrix */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00d2ff]">
              <span className="material-symbols-outlined text-sm">table_chart</span>
              <span>Quick Reference</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Platform Comparison Matrix
            </h2>
            <p className="text-sm text-white/70">
              Filter and compare target audiences, lead times, and official registration URLs across all 5 top platforms:
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-white/50 text-xs font-semibold mr-1">Filter Corridor:</span>
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                selectedFilter === 'all' ? 'bg-[#0058bc] text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              All 5 Platforms
            </button>
            <button
              onClick={() => setSelectedFilter('western')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                selectedFilter === 'western' ? 'bg-[#0058bc] text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              Australia & Western (Booking.com, Airbnb)
            </button>
            <button
              onClick={() => setSelectedFilter('apac')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                selectedFilter === 'apac' ? 'bg-[#0058bc] text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              Southeast Asia & APAC (Agoda, Traveloka)
            </button>
            <button
              onClick={() => setSelectedFilter('domestic')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                selectedFilter === 'domestic' ? 'bg-[#0058bc] text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              Domestic & Regional (Tiket.com, Traveloka)
            </button>
          </div>

          {/* Matrix Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-white/60 font-bold uppercase tracking-wider">
                  <th className="p-3.5 sm:p-4">Platform</th>
                  <th className="p-3.5 sm:p-4">Target Audience</th>
                  <th className="p-3.5 sm:p-4">Booking Lead Time</th>
                  <th className="p-3.5 sm:p-4">Primary Focus</th>
                  <th className="p-3.5 sm:p-4 text-right">Direct Sign-Up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/90">
                {filteredOtas.map((ota) => (
                  <tr key={ota.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5 sm:p-4 font-extrabold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#00d2ff]">
                        <span className="material-symbols-outlined text-[16px]">{ota.icon}</span>
                      </div>
                      <div>
                        <span>{ota.name}</span>
                        <span className="block text-[10px] text-white/50 font-normal">{ota.badge}</span>
                      </div>
                    </td>
                    <td className="p-3.5 sm:p-4 text-white/80">{ota.targetAudience}</td>
                    <td className="p-3.5 sm:p-4">
                      <span className="px-2 py-0.5 bg-white/10 rounded-md font-mono text-[11px] text-[#00d2ff]">
                        {ota.bookingLeadTime}
                      </span>
                    </td>
                    <td className="p-3.5 sm:p-4 text-white/80">{ota.primaryRegion}</td>
                    <td className="p-3.5 sm:p-4 text-right">
                      <a
                        href={ota.signUpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#00d2ff] hover:text-white underline text-[11px] transition-colors"
                      >
                        <span>{ota.portalName.split(' ')[0]}</span>
                        <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Step-by-Step Sign-Up Guide */}
        <section className="space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00D47E]">
              <span className="material-symbols-outlined text-sm">checklist</span>
              <span>Direct Action Plan</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Step-by-Step Sign-Up Guide for the Top 5 OTAs
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Below are the direct partner URLs, essential onboarding criteria, and conversion tips for each platform:
            </p>
          </div>

          <div className="space-y-6">
            {OTA_DATA.map((ota, index) => (
              <div
                key={ota.id}
                id={`ota-${ota.id}`}
                className="p-6 sm:p-8 bg-[#0f1b38]/80 border border-white/15 rounded-3xl shadow-xl backdrop-blur-md space-y-4 hover:border-white/25 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0058bc] to-[#00d2ff] text-white flex items-center justify-center font-black text-base">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                        <span>{ota.name}</span>
                      </h3>
                      <span className="text-xs text-[#00d2ff] font-semibold">{ota.badge}</span>
                    </div>
                  </div>

                  <a
                    href={ota.signUpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0058bc] hover:bg-[#00d2ff] hover:text-[#080d1a] text-white font-bold text-xs sm:text-sm transition-all shadow-md cursor-pointer shrink-0"
                  >
                    <span>Direct Sign-Up: {ota.portalName.split(' ')[0]}</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="space-y-2">
                    <p className="text-white/80">
                      <strong className="text-white">Best For:</strong> {ota.bestFor}
                    </p>
                    <p className="text-white/80">
                      <strong className="text-white">Why Start Here:</strong> {ota.whyStartHere}
                    </p>
                  </div>

                  <div className="bg-black/30 p-4 rounded-2xl border border-white/5 space-y-2">
                    <span className="text-xs font-bold text-white/70 uppercase tracking-wider block">
                      Registration Requirements Checklist:
                    </span>
                    <ul className="space-y-1.5 text-xs text-white/80">
                      {ota.requirements.map((req, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-1.5">
                          <span className="material-symbols-outlined text-xs text-[#00D47E] mt-0.5">check_circle</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 flex items-start gap-2.5 text-xs text-white/70">
                  <span className="material-symbols-outlined text-amber-400 text-base shrink-0 mt-0.5">tips_and_updates</span>
                  <p>
                    <strong className="text-amber-300">Pro Host Tip:</strong> {ota.tips}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: INTERACTIVE 2-WAY SYNC SIMULATOR */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#00D47E]/20 to-[#00d2ff]/20 border border-[#00D47E]/40 rounded-full text-xs font-bold text-[#00D47E]">
              <span className="material-symbols-outlined text-sm">sync</span>
              <span>Interactive Live Demo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Interactive Simulator: How 2-Way Sync Protects Your 5 OTAs
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Experience how Zleeper prevents double bookings when a reservation hits any of your connected channels:
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#0b1329] border-2 border-[#00d2ff]/30 rounded-3xl shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs text-white/50 uppercase tracking-wider font-bold">Simulate Incoming Guest Booking:</span>
                <p className="text-sm font-extrabold text-white mt-0.5">Click a channel to trigger a new reservation:</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['Traveloka', 'Booking.com', 'Agoda', 'Airbnb', 'Tiket.com'] as const).map((channel) => (
                  <button
                    key={channel}
                    onClick={() => handleTriggerSimulatedBooking(channel)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                      simulatedOta === channel
                        ? 'bg-[#00d2ff] text-[#080d1a] shadow-md shadow-[#00d2ff]/30 scale-105'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span>{channel}</span>
                    {simulatedOta === channel && <span className="w-2 h-2 rounded-full bg-[#080d1a] animate-ping" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Real-time sync grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white/70 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#00D47E]">cell_tower</span>
                  <span>Channel Cluster Status for: <strong className="text-white">{simulatedRoom}</strong> ({simulatedDates})</span>
                </span>
                <span className="font-mono text-[11px] text-[#00D47E] bg-[#00D47E]/10 px-2 py-0.5 rounded-full border border-[#00D47E]/30">
                  Sync Engine: Real-Time &lt; 800ms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs">
                {/* 1. Originating OTA */}
                <div className="p-3.5 rounded-2xl bg-[#0058bc]/20 border border-[#00d2ff]/50 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{simulatedOta}</span>
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-[#00d2ff] text-[#080d1a] rounded">
                      New Booking
                    </span>
                  </div>
                  <p className="text-[11px] text-white/70">Guest reserved room</p>
                  <div className="text-[10px] text-[#00d2ff] font-bold">Status: Confirmed</div>
                </div>

                {/* 2 - 5 Synchronized OTAs */}
                {['Booking.com', 'Agoda', 'Airbnb', 'Traveloka', 'Tiket.com']
                  .filter((ch) => ch !== simulatedOta)
                  .map((otherChannel) => (
                    <div
                      key={otherChannel}
                      className={`p-3.5 rounded-2xl border space-y-1 transition-all duration-300 ${
                        syncStatus === 'synced'
                          ? 'bg-black/40 border-[#00D47E]/40'
                          : 'bg-white/5 border-white/10 animate-pulse'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white/80">{otherChannel}</span>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-[#00D47E]/20 text-[#00D47E] rounded">
                          Dates Blocked
                        </span>
                      </div>
                      <p className="text-[11px] text-white/60">Inventory set to 0</p>
                      <div className="text-[10px] text-[#00D47E] flex items-center gap-1 font-semibold">
                        <span className="material-symbols-outlined text-[12px]">lock</span>
                        <span>Protected</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Value statement */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs text-white/80 flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00D47E] text-lg">shield</span>
                <span>With Zleeper, multi-OTA calendar updates occur automatically in sub-seconds. Zero double bookings guaranteed.</span>
              </div>
              <button
                onClick={onOpenSignUp}
                className="px-4 py-2 rounded-xl bg-[#0058bc] hover:bg-[#00d2ff] hover:text-[#080d1a] text-white font-bold text-xs transition-all shrink-0 cursor-pointer"
              >
                Connect Your 5 OTAs Now
              </button>
            </div>
          </div>
        </section>

        {/* Section 6: How to Prevent Double Bookings with Zleeper */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00d2ff]">
              <span className="material-symbols-outlined text-sm">smart_toy</span>
              <span>Automation Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Managing Multi-Platform Bookings Without Overbooking
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Listing across 5 platforms across different time zones (from Perth and Sydney to Jakarta and Bangkok) makes manual calendar management impossible. A booking made at midnight on Agoda in Singapore could lead to an expensive double booking on Airbnb in Australia if not updated instantly.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-white">The Zleeper Advantage</h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              <strong>Zleeper</strong> connects all your OTA listings into one central command hub:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-[#00d2ff] flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">sync_saved_locally</span>
                </div>
                <h4 className="text-sm font-bold text-white">1. Instant Two-Way Calendar Sync</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  When a room sells on Traveloka or Booking.com, Zleeper blocks those dates on all other 4 platforms instantly.
                </p>
              </div>

              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#00D47E]/20 text-[#00D47E] flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">currency_exchange</span>
                </div>
                <h4 className="text-sm font-bold text-white">2. Multi-Currency Rate Push</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Set base rates in your local currency (AUD, IDR, THB, SGD, USD) and distribute localized pricing across channels automatically.
                </p>
              </div>

              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">chat</span>
                </div>
                <h4 className="text-sm font-bold text-white">3. Single Inbox Management</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Message guests from Airbnb, Agoda, and Booking.com without switching between five different partner apps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: FAQ Accordion */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-[#00d2ff]">
              <span className="material-symbols-outlined text-sm">quiz</span>
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Everything You Need to Know About Listing on OTAs
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'What are the top 5 OTAs to list my property on in Southeast Asia and Australia?',
                a: 'The top 5 OTAs for the SEA and Australian tourism corridor are Booking.com (Western & AU volume), Agoda (APAC mobile dominance), Airbnb (vacation rentals & villas), Traveloka (SEA flight & hotel packages), and Tiket.com (Indonesian domestic stays).',
              },
              {
                q: 'How much does it cost to list a hotel or villa on OTAs?',
                a: 'Registering your property on all 5 major OTAs is completely free. There are zero upfront or monthly listing fees; you only pay a commission fee (typically 12% to 18%) when a guest completes a stayed booking.',
              },
              {
                q: 'How do I prevent double bookings when listing on multiple OTAs?',
                a: 'Using a modern 2-way hotel channel manager like Zleeper connects all 5 OTA calendars simultaneously. When a guest books on one platform (e.g. Traveloka or Agoda), Zleeper instantly blocks those dates across all other connected channels in real time.',
              },
              {
                q: 'What is the billboard effect for hotels on OTAs?',
                a: 'The billboard effect occurs when travelers discover your hotel or villa on an OTA like Booking.com or Agoda, but then search your property name directly on Google to book on your direct website at 0% commission.',
              },
              {
                q: 'Can I set different room prices on different OTAs?',
                a: 'Yes. With Zleeper Channel Manager, you can set dynamic channel rate multipliers (e.g., standard rate on direct engine, +15% on high-commission OTAs) or distribute localized currencies (AUD, IDR, THB, SGD, USD) from one centralized screen.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-[#00d2ff] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="material-symbols-outlined text-[#00d2ff] transition-transform duration-200 shrink-0">
                    {activeFaq === index ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {activeFaq === index && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-white/80 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section 8: Final CTA Card */}
        <section className="p-8 sm:p-12 bg-gradient-to-br from-[#0058bc] via-[#004bb0] to-[#00d2ff] rounded-3xl shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="px-3.5 py-1 bg-white/20 text-white rounded-full text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">bolt</span>
              Automate All 5 OTAs Today
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Expand Across Australia & Southeast Asia?
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Connect Booking.com, Agoda, Airbnb, Traveloka, and Tiket.com with Zleeper. Enjoy 2-way instant synchronization from $20/month for hotels & resorts (1–4 rooms) and $14/month for villas (1–2 rooms), with a 14-day free trial.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10">
            <button
              onClick={onOpenSignUp}
              className="w-full sm:w-auto px-8 py-4 bg-white text-[#0058bc] hover:bg-slate-100 font-extrabold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer hover:scale-105"
            >
              <span>Start 14-Day Free Trial</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-6 py-4 bg-black/30 hover:bg-black/40 text-white font-bold rounded-2xl border border-white/20 transition-all text-sm cursor-pointer"
            >
              Request Live Demo
            </button>
          </div>

          <p className="text-[11px] text-white/80 relative z-10">
            No credit card required for onboarding setup • Hotels from $20/mo · Villas from $14/mo • Cancel anytime in 1 click
          </p>
        </section>

        {/* Section 9: Related Articles Navigation */}
        <section className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-white">Explore More Hospitality Guides</h3>
            <button
              onClick={onBackToBlog || onBackToHome}
              className="text-xs text-[#00d2ff] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>View All 6 Guides</span>
              <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/hotel-channel-manager-vs-pms/')}
              className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all cursor-pointer space-y-1.5 group"
            >
              <span className="text-[#00d2ff] font-bold text-[10px] uppercase">Tech Stack Guide</span>
              <h4 className="font-bold text-white group-hover:text-[#00d2ff] transition-colors">
                Hotel Channel Manager vs PMS: What's the Difference?
              </h4>
              <p className="text-white/60 text-[11px]">Learn the core operational differences between a PMS and channel manager.</p>
            </div>

            <div
              onClick={() => onOpenOtherArticle && onOpenOtherArticle('/blog/benefits-of-hotel-channel-manager/')}
              className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all cursor-pointer space-y-1.5 group"
            >
              <span className="text-[#00D47E] font-bold text-[10px] uppercase">Revenue & Operations</span>
              <h4 className="font-bold text-white group-hover:text-[#00D47E] transition-colors">
                Benefits of Using a Hotel Channel Manager in 2026
              </h4>
              <p className="text-white/60 text-[11px]">Discover how channel automation saves 10+ hours a week and drives RevPAR.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080d1a]/80 py-8 text-center text-xs text-white/50">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 Zleeper Global. Hospitality OS, PMS & 2-Way Channel Manager.</span>
          <div className="flex items-center gap-4 text-white/60">
            <button onClick={onBackToHome} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <span>•</span>
            <button onClick={onBackToBlog || onBackToHome} className="hover:text-white transition-colors cursor-pointer">Blog Hub</button>
            <span>•</span>
            <a href="https://crs.zleeperglobal.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">CRS Portal</a>
            <span>•</span>
            <a href="mailto:support@zleeperglobal.com" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </article>
  );
};
