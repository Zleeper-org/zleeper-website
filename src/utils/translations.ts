import { applyExtras } from '../i18n/extras';
export type SupportedLanguage = 'en' | 'id' | 'vi' | 'es' | 'fr' | 'de' | 'ja' | 'zh-CN';

export interface ConnectivityTranslations {
  ota: {
    badge: string;
    title: string;
    searchPlaceholder: string;
    browseAllBtn: string;
    clear: string;
    statDirect: string;
    statSpeed: string;
    statGuaranteed: string;
    foundCount: string;
    viewFullCatalog: string;
    connectBtn: string;
    modalTitle: string;
    modalSubtitle: string;
    modalSearchPlaceholder: string;
    showingCount: string;
    connectAllBtn: string;
    closeBtn: string;
    noChannelsFound: string;
    customApiNote: string;
  };
  wholesaler: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    browseAllBtn: string;
    foundCount: string;
    viewFullCatalog: string;
    connectBtn: string;
    modalTitle: string;
    modalSubtitle: string;
    connectPartnerBtn: string;
    connectAllBtn: string;
  };
  bookingEngine: {
    badge: string;
    title: string;
    subtitle: string;
    highlightZeroCommission: string;
    highlightInstantParity: string;
    highlightGoogleAds: string;
    highlightSaveMargins: string;
    searchPlaceholder: string;
    directParity: string;
    connectBtn: string;
    modalTitle: string;
    activateBtn: string;
    bottomBadge?: string;
    bottomTitle?: string;
    bottomDesc?: string;
    connectEngineBtn?: string;
    statZeroCommission?: string;
    statParity?: string;
    statGoogleAds?: string;
    statSaveMargins?: string;
    directSyncBtn?: string;
  };
  metasearch: {
    badge: string;
    title: string;
    subtitle: string;
    highlightGoogleFree: string;
    highlightLiveBidding: string;
    highlightTripAdvisor: string;
    highlightZeroMiddleman: string;
    searchPlaceholder: string;
    directBidding: string;
    connectBtn: string;
    statGoogleFree?: string;
    statAri?: string;
    statOfficialBadge?: string;
    roiBadge?: string;
    roiTitle?: string;
    roiDesc?: string;
    activateBtn?: string;
  };
  gds: {
    badge: string;
    title: string;
    subtitle: string;
    highlightAgents: string;
    highlightConsortiums: string;
    highlightAmadeusSabre: string;
    highlightCorporateRevenue: string;
    searchPlaceholder: string;
    connectAllBtn: string;
    connectBtn: string;
  };
}

export interface Translations {
  nav: {
    connectivities?: string;
    features: string;
    demo: string;
    caseStudies: string;
    pricing: string;
    faq: string;
    login: string;
    freeTrial: string;
    signUp?: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subheading: string;
    startTrial: string;
    bookDemo: string;
    noCard: string;
    rating: string;
    trustedBy: string;
  };
  migration: {
    dataMigration: string;
    liveSupport: string;
    setupTime: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    syncBadge: string;
    syncTitle: string;
    syncDesc: string;
    pmsBadge: string;
    pmsTitle: string;
    pmsDesc: string;
    rateBadge: string;
    rateTitle: string;
    rateDesc: string;
    analyticsBadge: string;
    analyticsTitle: string;
    analyticsDesc: string;
    directBadge: string;
    directTitle: string;
    directDesc: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    calculatorTitle: string;
    hotelsTitle: string;
    hotelsDesc: string;
    vrTitle: string;
    vrDesc: string;
    startTrial: string;
    mostPopular: string;
    hotelCardBadge?: string;
    vrCardBadge?: string;
    perRoomMo?: string;
    perUnitMo?: string;
    hotelMinMax?: string;
    vrMin?: string;
    estSavings?: string;
    coreFeaturesHeader?: string;
    coreFeatures?: Array<{ title: string; desc: string }>;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    placeholder: string;
    items?: Array<{ question: string; answer: string }>;
  };
  caseStudies: {
    badge: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    unitsLabel?: string;
    items?: Array<{
      id: string;
      propertyName: string;
      type: string;
      location: string;
      units: number;
      heroStat: string;
      statLabel: string;
      quote: string;
      author: string;
      role: string;
      before: string;
      after: string;
      image: string;
    }>;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    reviews?: Array<{ quote: string; avatar: string; name: string; tag: string }>;
  };
  footer: {
    tagline: string;
    modules: string;
    company: string;
    contact: string;
    rights: string;
  };
  demoRequest: {
    badge: string;
    title: string;
    subtitle: string;
    fullName: string;
    email: string;
    phone: string;
    location: string;
    propertyType: string;
    message: string;
    submitBtn: string;
    submitting: string;
    sentTitle: string;
    sentText: string;
  };
  trialModal: {
    title: string;
    subtitle: string;
    propertyName: string;
    location: string;
    email: string;
    phone: string;
    rooms: string;
    submitBtn: string;
  };
  connectivity?: ConnectivityTranslations;
}

export const TRANSLATIONS: Record<SupportedLanguage | string, Translations> = {
  en: {
    nav: {
      connectivities: 'Connectivities',
      features: 'Features',
      demo: 'Demo',
      caseStudies: 'Case Studies',
      pricing: 'Pricing',
      faq: 'FAQ',
      login: 'Log In',
      freeTrial: 'Get Started Free',
      signUp: 'Sign Up',
    },
    hero: {
      badge: 'Next-Gen Hospitality OS',
      titleLine1: 'All-in-One Channel Manager & Front Office System.',
      titleLine2: 'Manage Your Property with Absolute Ease.',
      subheading: 'Synchronize 300+ channels instantly with zero double bookings. The single source of truth for hotels, BnBs, and vacation rentals.',
      startTrial: 'Get Started Free',
      bookDemo: 'Book a Demo',
      noCard: 'No credit card required • Setup in < 10 mins',
      rating: 'Rated 4.9/5 on Capterra & G2',
      trustedBy: 'Trusted by 2,500+ properties globally',
    },
    migration: {
      dataMigration: 'Free 1-on-1 Data Migration & Setup',
      liveSupport: '24/7 Live Expert Support',
      setupTime: 'Setup in < 24 Hours',
    },
    features: {
      badge: 'All-In-One Platform',
      title: 'One Platform. Total Property Control.',
      subtitle: 'Powerful modules designed to scale your hospitality business from boutique BnBs to multi-unit hotels.',
      syncBadge: '🛡️ Eliminates overbookings & saves 10+ hours/week',
      syncTitle: 'Instant 2-Way Channel Sync',
      syncDesc: 'Stop logging into dozens of extranets. Sync 300+ OTAs (Booking.com, Airbnb, Expedia) in real time with automated two-way inventory updates.',
      pmsBadge: '⚡ Reduces guest check-in time by 50%',
      pmsTitle: 'Intuitive Desk & Property Operations',
      pmsDesc: 'Seamlessly manage walk-ins, guest check-ins, room availability, and multi-unit reservations from one master front desk calendar grid.',
      rateBadge: '📈 Channel Markups & Rate Plans',
      rateTitle: 'Flexible Rate & Markup Manager',
      rateDesc: 'Set master nightly rates, channel-specific markups, minimum stay rules, and seasonal rate plans across all connected channels.',
      analyticsBadge: '🎯 Optimize your highest-performing channels',
      analyticsTitle: 'Actionable Business Intelligence',
      analyticsDesc: 'Gain complete clarity over your property with real-time revenue stats, occupancy trends, RevPAR tracking, and channel performance metrics.',
      directBadge: '💰 Keep 100% of your revenue—no OTA fees',
      directTitle: 'Zero-Commission Direct Bookings',
      directDesc: 'Convert website visitors directly on your site. Features a mobile-optimized checkout flow and seamless payment gateway integration.',
    },
    pricing: {
      badge: 'Simple pricing',
      title: 'One price per room. Everything included.',
      subtitle: 'Free to start. Then a small monthly price per room, with no setup fees, no commission on your reservations and no contract.',
      calculatorTitle: 'Calculate Your Monthly Cost',
      hotelsTitle: 'Hotel / Motel',
      hotelsDesc: 'For hotels, motels, guesthouses and homestays with a front desk to run',
      vrTitle: 'Villa',
      vrDesc: 'For villas, apartments and holiday homes, from one unit to many',
      startTrial: 'Get Started Free',
      mostPopular: 'Most Popular',
      hotelCardBadge: 'Hotels, motels & guesthouses',
      vrCardBadge: 'Villas & vacation rentals',
      perRoomMo: '/ mo for 1–3 rooms',
      perUnitMo: '/ mo for 1–2 units',
      hotelMinMax: '+$5/mo for each extra room',
      vrMin: '+$6/mo for each extra unit',
      estSavings: 'Est. Monthly Savings',
      coreFeaturesHeader: 'Everything included, no add-ons:',
      coreFeatures: [
        { title: 'Every channel, one calendar', desc: 'Booking.com, Agoda, Airbnb, Traveloka and 300+ more, synced both ways' },
        { title: 'No double reservations', desc: 'A reservation on one channel closes the room on all the others' },
        { title: 'Front desk made easy', desc: 'Walk-ins, check-in, check-out and room blocks in one calendar' },
        { title: 'Your own Booking engine', desc: 'Take direct reservations on your website, with 0% commission' },
        { title: 'See your profit', desc: 'Revenue by channel, expenses and monthly profit' },
        { title: 'Zleepi AI assistant', desc: 'Ask in your language: it sets prices, blocks rooms and finds ideas. Daily allowance included' },
        { title: 'Smart pricing on Autopilot', desc: 'Rates that follow demand, always inside the limits you set' },
        { title: 'Free setup help, unlimited users', desc: 'We set it up with you. Your whole team, no contract' },
      ],
    },
    faq: {
      badge: 'Help & Answers',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about switching to Zleeper.',
      placeholder: 'Filter questions (e.g. setup, payments, sync)...',
      items: [
        {
          question: 'How long does it take to set up?',
          answer: 'Most properties are fully live in under 24 hours. Our migration team handles the heavy lifting, importing your existing bookings from other systems at no extra cost.',
        },
        {
          question: 'How fast is the channel synchronization?',
          answer: 'We use ultra-fast 2-way XML/API connections. When a booking happens on Booking.com, all other channels are updated in under 30 seconds, virtually eliminating double bookings.',
        },
        {
          question: 'Can I use my own payment processor?',
          answer: 'Yes! Zleeper integrates with Stripe, PayPal, and 20+ other global payment gateways. You maintain full control over your funds and payout schedules.',
        },
        {
          question: 'What kind of support do you offer?',
          answer: 'All plans include 24/7 live chat and email support. Enterprise and Hotel plans also include a dedicated account manager and priority phone support.',
        },
        {
          question: 'Is there a long-term contract?',
          answer: 'No. Zleeper is a month-to-month subscription. You can cancel or change your plan at any time with no penalty fees.',
        },
        {
          question: 'Do you charge commission on bookings?',
          answer: 'Never. We believe in transparent SaaS pricing. You pay your monthly subscription per room/unit, and keep 100% of your booking revenue.',
        },
      ],
    },
    caseStudies: {
      badge: 'Proven Results',
      title: 'Real Impact for Real Properties',
      subtitle: 'Discover how hospitality operators worldwide achieve higher ADRs and stress-free operations with Zleeper.',
      beforeLabel: 'Before Zleeper',
      afterLabel: 'After Zleeper',
      unitsLabel: 'units',
      items: [
        {
          id: 'grand-vista',
          propertyName: 'Grand Vista Resort & Spa',
          type: 'Boutique Resort',
          location: 'Bali, Indonesia',
          units: 42,
          heroStat: '+48%',
          statLabel: 'Direct Booking Revenue Growth',
          quote: 'Moving to Zleeper saved our front desk team 15+ hours every week and doubled our direct booking share.',
          author: 'Ananda Putra',
          role: 'General Manager',
          before: 'Legacy desktop PMS, 3 distinct extranets manually managed, frequent overbookings during peak season.',
          after: 'Single Zleeper master calendar, automated 2-way sync across 12 OTAs, integrated direct booking widget.',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'alpine-chalets',
          propertyName: 'Alpine Heights Luxury Chalets',
          type: 'Vacation Rental Collection',
          location: 'Zermatt, Switzerland',
          units: 18,
          heroStat: '0',
          statLabel: 'Overbookings in 18 Months',
          quote: 'The instant channel sync is bulletproof. We sync Airbnb, Vrbo, and Booking.com seamlessly with zero lag.',
          author: 'Elena Fischer',
          role: 'Operations Director',
          before: 'Spreadsheet-based booking management, 45-minute sync delays leading to double bookings.',
          after: 'Sub-30-second API updates across all channels, automated guest messaging and cleaner scheduling.',
          image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'urban-boutique',
          propertyName: 'Urban Stay Collection',
          type: 'City Boutique Hotel',
          location: 'Barcelona, Spain',
          units: 28,
          heroStat: '+22.4%',
          statLabel: 'RevPAR Increase',
          quote: 'Dynamic pricing rules alone paid for Zleeper 10 times over in our first quarter.',
          author: 'Mateo Rossi',
          role: 'Revenue Manager',
          before: 'Static nightly rates, manual price updates once a week.',
          after: 'Automated occupancy yield pricing rules, instant OTA price adjustments based on demand.',
          image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    testimonials: {
      badge: 'Verified Partner Stories',
      title: 'What Our Partners Say',
      subtitle: 'Real results from property managers around the world.',
      reviews: [
        {
          quote: '"Zleeper changed our business. The channel manager is bulletproof, and we\'ve seen a massive jump in direct revenue."',
          avatar: 'SM',
          name: 'Sarah Miller',
          tag: '+35% Direct Revenue • Hotel Manager',
        },
        {
          quote: '"As a BnB owner, I needed something simple but powerful. Zleeper is both. The automated rates saved me hours every week."',
          avatar: 'DL',
          name: 'David Lang',
          tag: '12h Saved/Week • BnB Owner',
        },
        {
          quote: '"Syncing 10+ properties across Airbnb and VRBO was a nightmare. Zleeper fixed it in one day. Truly a single source of truth."',
          avatar: 'RK',
          name: 'Rita Khan',
          tag: 'Zero Overbookings • VR Host',
        },
      ],
    },
    footer: {
      tagline: 'The all-in-one hospitality management suite built for the next generation of property owners.',
      modules: 'Modules',
      company: 'Company',
      contact: 'Contact Us',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). All rights reserved.',
    },
    demoRequest: {
      badge: 'Personalized Guided Tour',
      title: 'Request a Personalized Demo',
      subtitle: 'Experience how Zleeper can transform your property workflow.',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number / WhatsApp',
      location: 'Property Location (City, Country)',
      propertyType: 'Property Type',
      message: 'Message / Special Requirements',
      submitBtn: 'Get Started Free',
      submitting: 'Submitting Inquiry...',
      sentTitle: 'Demo Request Sent!',
      sentText: 'Thank you! Your demo request has been sent to sales@zleeperglobal.com. Our team will contact you as soon as possible to schedule your personalized walkthrough.',
    },
    trialModal: {
      title: 'Start Your 14-Day Free Trial',
      subtitle: 'Instant access. Zero setup fee.',
      propertyName: 'Property / Hotel Name',
      location: 'Location (City & Country)',
      email: 'Work Email Address',
      phone: 'Phone / WhatsApp',
      rooms: 'Number of Rooms / Units',
      submitBtn: 'Request Free Trial',
    },
    connectivity: {
      ota: {
        badge: '300+ OTAs & Distribution Channels Connected',
        title: 'Live 2-Way Sync Across Every Major Booking Channel & Bedbank',
        searchPlaceholder: 'Search 170+ OTAs (e.g. Booking, Agoda, Airbnb, Almosafer)...',
        browseAllBtn: 'Browse All Channels (170+)',
        clear: 'Clear',
        statDirect: '170+ Direct OTA Connections',
        statSpeed: 'Instant 0.1s 2-Way Update',
        statGuaranteed: 'Zero Double Booking Guarantee',
        foundCount: 'Supported Channels Found',
        viewFullCatalog: 'View full channel catalog →',
        connectBtn: 'Connect',
        modalTitle: 'Supported OTAs & Booking Channels',
        modalSubtitle: 'Direct 2-way rate, availability, and reservation synchronization across APAC, Australia, Europe, India, and the Americas.',
        modalSearchPlaceholder: 'Filter by OTA name or channel...',
        showingCount: 'Showing {count} of {total} connected channels',
        connectAllBtn: 'Connect Channels via Zleeper',
        closeBtn: 'Close',
        noChannelsFound: 'No channels found matching',
        customApiNote: 'Zleeper supports any custom iCal or direct API channel. Contact us to connect custom inventory.',
      },
      wholesaler: {
        badge: '100+ Wholesalers, Bedbanks & DMCs Partnered',
        title: 'Contract Directly with Global Bedbanks, Inbound DMCs & Tour Operators',
        subtitle: 'Expand beyond retail OTAs. Distribute static, dynamic, and opaque rates directly to Flight Centre, Hotelbeds, dnata, TBO Holidays, AOT Group, Luxury Escapes, and top inbound operators worldwide.',
        searchPlaceholder: 'Search 100+ Wholesalers & DMCs (e.g. Hotelbeds, Flight Centre, AOT, dnata)...',
        browseAllBtn: 'Browse All Wholesalers (100+)',
        foundCount: 'Wholesaler & DMC Partners Found',
        viewFullCatalog: 'View full wholesale catalog →',
        connectBtn: 'Connect',
        modalTitle: 'Connected Wholesalers, Bedbanks & DMCs',
        modalSubtitle: 'Distribute contracted, FIT, group, and dynamic wholesale rates with instant 2-way room mapping.',
        connectPartnerBtn: 'Connect {name} via Zleeper',
        connectAllBtn: 'Connect Wholesalers via Zleeper',
      },
      bookingEngine: {
        badge: 'Direct Revenue Generation',
        title: 'Booking Engine Direct Revenue Generation',
        subtitle: 'Drive commission-free bookings straight to your bottom line. Zleeper delivers ultra-fast 2-way live rate and inventory synchronization directly with your hotel website booking engines.',
        highlightZeroCommission: '0% Commission Direct Bookings',
        highlightInstantParity: '0.1s Instant Parity Update',
        highlightGoogleAds: 'Google Hotel Ads Free Links',
        highlightSaveMargins: 'Save 15–25% OTA Margins',
        searchPlaceholder: 'Search booking engines (e.g. D-EDGE, Avvio, Roiback, Allora)...',
        directParity: 'Direct Parity',
        connectBtn: 'Connect Engine',
        modalTitle: 'Connect Booking Engine',
        activateBtn: 'Activate via Zleeper',
        bottomBadge: 'Universal Direct Booking Connectivity',
        bottomTitle: 'Using another custom website booking engine?',
        bottomDesc: 'Zleeper seamlessly bridges your existing direct website cart, PMS, and payment gateways with 0.1-second rate updates and zero commission fees.',
        connectEngineBtn: 'Connect Direct Booking Engine',
        directSyncBtn: 'Direct Sync',
      },
      metasearch: {
        badge: 'Direct Metasearch Connectivity',
        title: 'Metasearch Channels: Win High-Intent Direct Bookers',
        subtitle: 'Compete directly with OTAs on high-intent metasearch engines. Broadcast your official direct rates to Google Hotel Ads, TripAdvisor, Trivago, Kayak, and Skyscanner with zero intermediary friction.',
        highlightGoogleFree: 'Google Free Booking Links',
        highlightLiveBidding: 'Real-Time Direct Bidding',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% Intermediary Leakage',
        searchPlaceholder: 'Search metasearch channels (Google, TripAdvisor, Trivago, Kayak)...',
        directBidding: 'Direct Bidding',
        connectBtn: 'Connect Metasearch',
        roiBadge: 'Drive Up to 40% More Direct Web Traffic',
        roiTitle: 'Put your direct rates first on Google, TripAdvisor, Trivago & Rainmaker',
        roiDesc: 'Zleeper automatically publishes your real-time ARI feeds into Google Hotel Ads Free Booking Links and metasearch engines without requiring manual bid management.',
        activateBtn: 'Activate Metasearch Feeds',
      },
      gds: {
        badge: 'Corporate & Travel Agent Switch',
        title: 'Global Distribution System (GDS) & Corporate Switches',
        subtitle: 'Access 600,000+ corporate travel agents, TMCs, and consortiums globally. Seamlessly connect Amadeus, Sabre, Travelport Galileo, and Worldspan via enterprise switch integrations.',
        highlightAgents: '600K+ Corporate Travel Agents',
        highlightConsortiums: 'Global TMCs & Consortiums',
        highlightAmadeusSabre: 'Amadeus, Sabre & Travelport',
        highlightCorporateRevenue: 'High-ADR Corporate Bookings',
        searchPlaceholder: 'Search GDS switches (SynXis, Pegasus, Amadeus, Sabre, D-EDGE)...',
        connectAllBtn: 'Connect GDS Gateways',
        connectBtn: 'Activate on Zleeper',
      },
    },
  },
  id: {
    nav: {
      connectivities: 'Konektivitas',
      features: 'Fitur',
      demo: 'Demo',
      caseStudies: 'Testimoni',
      pricing: 'Harga',
      faq: 'FAQ',
      login: 'Masuk',
      freeTrial: 'Mulai Gratis 🚀',
      signUp: 'Daftar',
    },
    hero: {
      badge: '✨ Solusi Operasional Hotel Modern & Bebas Ribet',
      titleLine1: 'Ucapkan Selamat Tinggal pada Overbooking!',
      titleLine2: 'Kelola Hotel & Vila Lebih Praktis dengan Channel Manager & Front Office Otomatis.',
      subheading: 'Sinkronkan 300+ OTA (Booking.com, Agoda, Airbnb) secara instan dua arah. Hemat waktu lebih dari 10 jam per minggu, dan pastikan ketersediaan kamar selalu akurat tanpa takut double booking!',
      startTrial: 'Mulai Gratis 🚀',
      bookDemo: 'Jadwalkan Demo & Konsultasi Gratis ☕',
      noCard: 'Tanpa Kartu Kredit • Siap Pakai dalam < 10 Menit',
      rating: 'Rating 4.9/5 ⭐ di Capterra & G2',
      trustedBy: 'Pilihan Utama 2.500+ Pemilik Hotel, Vila, & BnB',
    },
    migration: {
      dataMigration: 'Gratis Migrasi Data 1-on-1 Sampai Tuntas',
      liveSupport: 'Tim Support Siap Bantu 24/7',
      setupTime: 'Langsung Live Dalam < 24 Jam',
    },
    features: {
      badge: 'Solusi Serba Ada ✨',
      title: 'Satu Sistem. Bisnis Properti Makin Untung & Bebas Pusing.',
      subtitle: 'Modul pintar yang bikin operasional hotel, vila, atau guest house kamu jalan otomatis tanpa ribet.',
      syncBadge: '🛡️ Bye-bye overbooking & hemat 10+ jam seminggu',
      syncTitle: 'Sinkronisasi 2 Arah Real-Time',
      syncDesc: 'Gak perlu lagi login ke puluhan ekstranet manual. Zleeper update stok & harga ke 300+ OTA secara otomatis dalam hitungan detik.',
      pmsBadge: '⚡ Check-in tamu 2x lebih cepat & praktis',
      pmsTitle: 'Front Desk & Kalender Utama Super Praktis',
      pmsDesc: 'Atur pendaftaran tamu, check-in, kamar kotor/clean, dan kalender pemesanan dalam satu tampilan visual yang jernih.',
      rateBadge: '📈 Atur strategi harga & markup tanpa pusing',
      rateTitle: 'Pengatur Tarif & Markup Fleksibel',
      rateDesc: 'Atur harga dasar, markup otomatis tiap OTA, batas minimum menginap, serta tarif promo musiman hanya dengan beberapa klik.',
      analyticsBadge: '🎯 Pantau pendapatan & statistik cuan secara live',
      analyticsTitle: 'Laporan Bisnis Tepat & Jernih',
      analyticsDesc: 'Pantau statistik pendapatan, tingkat hunian (occupancy), RevPAR, dan performa OTA favoritmu secara langsung.',
      directBadge: '💰 Ambil 100% keuntungan—tanpa potongan komisi',
      directTitle: 'Booking Direct Bebas Komisi',
      directDesc: 'Ubah pengunjung website jadi tamu langsung dengan booking engine resmi di HP/Laptop yang cepat dan mulus.',
    },
    pricing: {
      badge: 'Harga sederhana',
      title: 'Satu harga per kamar. Semua sudah termasuk.',
      subtitle: 'Gratis untuk mulai. Setelah itu harga bulanan kecil per kamar, tanpa biaya setup, tanpa komisi dari reservasi Anda, dan tanpa kontrak.',
      calculatorTitle: 'Hitung Estimasi Biaya Bulanan',
      hotelsTitle: 'Hotel / Motel',
      hotelsDesc: 'Untuk hotel, motel, guesthouse dan homestay yang punya resepsionis',
      vrTitle: 'Villa',
      vrDesc: 'Untuk villa, apartemen dan rumah liburan, dari satu unit hingga banyak',
      startTrial: 'Mulai Gratis Sekarang',
      mostPopular: 'Paling Banyak Dipilih',
      hotelCardBadge: 'Hotel, motel & guesthouse',
      vrCardBadge: 'Villa & rumah liburan',
      perRoomMo: '/ bln untuk 1–3 kamar',
      perUnitMo: '/ bln untuk 1–2 unit',
      hotelMinMax: '+$5/bln untuk setiap kamar tambahan',
      vrMin: '+$6/bln untuk setiap unit tambahan',
      estSavings: 'Estimasi Penghematan Bulanan',
      coreFeaturesHeader: 'Semua sudah termasuk, tanpa tambahan:',
      coreFeatures: [
        { title: 'Semua channel, satu kalender', desc: 'Booking.com, Agoda, Airbnb, Traveloka dan 300+ lainnya, sinkron dua arah' },
        { title: 'Tidak ada reservasi ganda', desc: 'Reservasi di satu channel langsung menutup kamar di semua channel lain' },
        { title: 'Front desk jadi mudah', desc: 'Walk-in, check-in, check-out dan blokir kamar dalam satu kalender' },
        { title: 'Booking engine milik Anda', desc: 'Terima reservasi langsung di website Anda, komisi 0%' },
        { title: 'Lihat keuntungan Anda', desc: 'Pendapatan per channel, pengeluaran dan laba bulanan' },
        { title: 'Asisten AI Zleepi', desc: 'Tanya dalam bahasa Anda: Zleepi mengatur harga, memblokir kamar dan memberi ide. Kuota harian sudah termasuk' },
        { title: 'Smart pricing dengan Autopilot', desc: 'Harga mengikuti permintaan, selalu dalam batas yang Anda tentukan' },
        { title: 'Bantuan setup gratis, user tanpa batas', desc: 'Kami bantu setup bersama Anda. Seluruh tim Anda, tanpa kontrak' },
      ],
    },
    faq: {
      badge: 'Tanya Jawab Santai 💡',
      title: 'Pertanyaan yang Sering Ditanyakan',
      subtitle: 'Semua jawaban lengkap buat kamu yang mau beralih ke Zleeper.',
      placeholder: 'Ketik pertanyaan kamu di sini (misal: setup, bayar, sync)...',
      items: [
        {
          question: 'Berapa lama waktu penyiapan/setup sampai siap pakai?',
          answer: 'Super cepat! Hampir semua properti siap live dalam waktu kurang dari 24 jam. Tim migrasi kami yang urus semua impor data reservasi lamamu secara GRATIS tanpa biaya tambahan.',
        },
        {
          question: 'Seberapa cepat sinkronisasi kamar & harga ke OTA (Agoda, Booking, Airbnb)?',
          answer: 'Kilas kilat! Kami pakai koneksi XML/API 2-arah otomatis. Begitu ada pemesanan masuk di Booking.com atau Airbnb, stok kamar di OTA lain langsung ter-update otomatis dalam kurun waktu kurang dari 30 detik.',
        },
        {
          question: 'Bisa pakai payment gateway lokal milik sendiri?',
          answer: 'Bisa banget! Zleeper terhubung dengan Midtrans, Xendit, Stripe, PayPal, dan 20+ payment gateway populer. Pembayaran tamu dari booking direct langsung masuk bersih ke rekening bank milikmu.',
        },
        {
          question: 'Dukungan/Support seperti apa yang bakal saya dapatkan?',
          answer: 'Semua paket dapat layanan support live chat & WhatsApp 24/7. Khusus paket Hotel & Villa Enterprise juga dapat Dedicated Account Manager pribadi yang siap bantu operasionalmu kapan saja!',
        },
        {
          question: 'Apakah ada kontrak mengikat jangka panjang?',
          answer: 'Sama sekali gak ada kontrak ribet! Langganan Zleeper bersifat bulanan yang sangat fleksibel. Kamu bebas ganti paket atau berhenti berlangganan kapan saja tanpa denda.',
        },
        {
          question: 'Apakah Zleeper mengambil komisi dari setiap hasil booking?',
          answer: 'TIDAK SAMA SEKALI! Kami percaya pada harga SaaS yang jujur & transparan. Kamu hanya bayar biaya langganan flat bulanan per kamar, dan 100% pendapatan booking murni jadi milikmu.',
        },
      ],
    },
    caseStudies: {
      badge: 'Bukti Nyata 📈',
      title: 'Hasil Nyata Mitra Properti Zleeper',
      subtitle: 'Intip bagaimana pemilik hotel & villa meningkatkan pendapatan dan kerja lebih tenang setelah pakai Zleeper.',
      beforeLabel: 'Sebelum Pake Zleeper',
      afterLabel: 'Setelah Pake Zleeper 🚀',
      unitsLabel: 'kamar/unit',
      items: [
        {
          id: 'grand-vista',
          propertyName: 'Grand Vista Resort & Spa',
          type: 'Resort Boutique',
          location: 'Bali, Indonesia',
          units: 42,
          heroStat: '+48%',
          statLabel: 'Pertumbuhan Pendapatan Direct Booking',
          quote: 'Beralih ke Zleeper menghemat waktu tim resepsionis kami 15+ jam setiap minggu dan melipatgandakan porsi booking direct kami.',
          author: 'Ananda Putra',
          role: 'General Manager',
          before: 'PMS desktop lama, 3 ekstranet berbeda dikelola manual, sering overbooking saat peak season.',
          after: 'Satu kalender utama Zleeper, sinkronisasi otomatis 2-arah di 12 OTA, terintegrasi booking engine direct.',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'alpine-chalets',
          propertyName: 'Alpine Heights Luxury Chalets',
          type: 'Koleksi Villa & Sewa Liburan',
          location: 'Zermatt, Swiss',
          units: 18,
          heroStat: '0',
          statLabel: 'Overbooking Dalam 18 Bulan',
          quote: 'Sinkronisasi channel cepatnya beneran tanpa cela. Kami hubungkan Airbnb, Vrbo, dan Booking.com dengan lancar tanpa lag.',
          author: 'Elena Fischer',
          role: 'Direktur Operasional',
          before: 'Pengelolaan reservasi berbasis spreadsheet, jeda sinkronisasi 45 menit yang memicu double booking.',
          after: 'Update API < 30 detik di semua saluran, perpesanan tamu otomatis & penjadwalan pembersihan kamar rapi.',
          image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'urban-boutique',
          propertyName: 'Urban Stay Collection',
          type: 'Hotel Boutique Kota',
          location: 'Barcelona, Spanyol',
          units: 28,
          heroStat: '+22,4%',
          statLabel: 'Peningkatan RevPAR',
          quote: 'Aturan harga dinamis Zleeper saja sudah menutup biaya langganan 10 kali lipat di kuartal pertama kami.',
          author: 'Mateo Rossi',
          role: 'Revenue Manager',
          before: 'Harga kamar harian statis, pembaruan harga manual seminggu sekali.',
          after: 'Aturan harga dinamis berbasis okupansi otomatis, penyesuaian harga OTA instan sesuai permintaan pasar.',
          image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    testimonials: {
      badge: 'Cerita Mitra 💬',
      title: 'Kata Pemilik Properti Soal Zleeper',
      subtitle: 'Pengalaman jujur dari para pengelola properti di Indonesia & Internasional.',
      reviews: [
        {
          quote: '"Zleeper beneran ngubah bisnis hotel kami! Channel manager-nya super handal, bebas overbooking, dan booking direct langsung melonjak pesat."',
          avatar: 'SM',
          name: 'Sarah Miller',
          tag: '+35% Pendapatan Direct • Manager Hotel',
        },
        {
          quote: '"Sebagai pemilik BnB, aku butuh sistem yang simpel tapi powerful. Zleeper jawabannya! Otomatisasi harga bikin hemat berjam-jam tiap minggu."',
          avatar: 'DL',
          name: 'David Lang',
          tag: 'Hemat 12 Jam/Minggu • Pemilik BnB',
        },
        {
          quote: '"Dulu sinkronkan 10+ villa di Airbnb & Agoda bikin pusing 7 keliling. Pake Zleeper beres cuma dalam sehari. Sangat recommended!"',
          avatar: 'RK',
          name: 'Rita Khan',
          tag: 'Bebas Overbooking • Host Villa & VR',
        },
      ],
    },
    footer: {
      tagline: 'Sistem manajemen perhotelan serba ada untuk pemilik properti yang mau berkembang tanpa pusing.',
      modules: 'Modul',
      company: 'Perusahaan',
      contact: 'Hubungi Kami',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). Hak cipta dilindungi undang-undang.',
    },
    demoRequest: {
      badge: 'Tur Demo Santai ☕',
      title: 'Minta Walkthrough & Demo Gratis',
      subtitle: 'Lihat langsung bagaimana Zleeper bisa mempermudah operasional harian propertimu.',
      fullName: 'Nama Lengkap',
      email: 'Alamat Email',
      phone: 'Nomor Telepon / WhatsApp',
      location: 'Lokasi Properti (Kota, Negara)',
      propertyType: 'Tipe Properti',
      message: 'Pesan / Catatan Tambahan',
      submitBtn: 'Gas, Kirim Permintaan Demo 🚀',
      submitting: 'Sedang Mengirim Permintaan...',
      sentTitle: 'Permintaan Demo Berhasil Dikirim! 🎉',
      sentText: 'Terima kasih banyak! Permintaan demo kamu sudah terkirim ke sales@zleeperglobal.com. Tim kami bakal langsung hubungi kamu via WhatsApp/Email untuk atur jadwal demo santai.',
    },
    trialModal: {
      title: 'Mulai Uji Coba Gratis 14 Hari',
      subtitle: 'Akses instan. Tanpa biaya pendaftaran.',
      propertyName: 'Nama Properti / Hotel',
      location: 'Lokasi (Kota & Negara)',
      email: 'Alamat Email Kerja',
      phone: 'Telepon / WhatsApp',
      rooms: 'Jumlah Kamar / Unit',
      submitBtn: 'Minta Uji Coba Gratis',
    },
    connectivity: {
      ota: {
        badge: '300+ OTA & Saluran Distribusi Terhubung',
        title: 'Sinkronisasi 2 Arah Real-Time ke Seluruh Saluran Booking & Bedbank Terbesar',
        searchPlaceholder: 'Cari 170+ OTA (cth: Booking.com, Agoda, Airbnb, Traveloka, Tiket.com)...',
        browseAllBtn: 'Lihat Semua Saluran (170+)',
        clear: 'Hapus',
        statDirect: '170+ Koneksi Langsung OTA',
        statSpeed: 'Update 2 Arah Instan 0.1 Detik',
        statGuaranteed: 'Garansi Bebas Double Booking',
        foundCount: 'Saluran yang Didukung Ditemukan',
        viewFullCatalog: 'Lihat katalog saluran lengkap →',
        connectBtn: 'Hubungkan',
        modalTitle: 'OTA & Saluran Booking yang Didukung',
        modalSubtitle: 'Sinkronisasi 2 arah untuk harga, ketersediaan kamar, dan pemesanan di wilayah APAC, Australia, Eropa, India, dan Amerika.',
        modalSearchPlaceholder: 'Filter berdasarkan nama OTA atau saluran...',
        showingCount: 'Menampilkan {count} dari {total} saluran terhubung',
        connectAllBtn: 'Hubungkan Saluran via Zleeper',
        closeBtn: 'Tutup',
        noChannelsFound: 'Tidak ada saluran yang cocok dengan',
        customApiNote: 'Zleeper mendukung iCal kustom atau integrasi REST API langsung. Hubungi kami untuk integrasi khusus.',
      },
      wholesaler: {
        badge: '100+ Mitra Wholesaler, Bedbank & DMC Terhubung',
        title: 'Kerja Sama Langsung dengan Bedbank Global, DMC & Tour Operator Terkemuka',
        subtitle: 'Perluas jangkauan di luar OTA ritel. Distribusikan tarif statis, dinamis, dan opaq langsung ke Flight Centre, Hotelbeds, dnata, TBO Holidays, AOT Group, Luxury Escapes, dan operator global terpercaya.',
        searchPlaceholder: 'Cari 100+ Wholesaler & DMC (cth: Hotelbeds, Flight Centre, AOT, dnata)...',
        browseAllBtn: 'Lihat Semua Wholesaler (100+)',
        foundCount: 'Mitra Wholesaler & DMC Ditemukan',
        viewFullCatalog: 'Lihat katalog wholesale lengkap →',
        connectBtn: 'Hubungkan',
        modalTitle: 'Mitra Wholesaler, Bedbank & DMC Terhubung',
        modalSubtitle: 'Distribusi harga kontrak, FIT, grup, dan tarif grosir dinamis dengan pemetaan kamar instan 2 arah.',
        connectPartnerBtn: 'Hubungkan {name} via Zleeper',
        connectAllBtn: 'Hubungkan Wholesaler via Zleeper',
      },
      bookingEngine: {
        badge: 'Maksimalkan Pendapatan Langsung',
        title: 'Mesin Pemesanan Langsung (Booking Engine) Tanpa Komisi',
        subtitle: 'Dapatkan reservasi langsung bebas komisi masuk ke rekening Anda. Zleeper menghadirkan sinkronisasi harga dan ketersediaan kamar 2 arah super cepat dengan booking engine website hotel Anda.',
        highlightZeroCommission: '0% Komisi Reservasi Langsung',
        highlightInstantParity: 'Update Paritas Instan 0.1 Detik',
        highlightGoogleAds: 'Link Gratis Google Hotel Ads',
        highlightSaveMargins: 'Hemat Margin OTA 15–25%',
        searchPlaceholder: 'Cari booking engine (cth: D-EDGE, Avvio, Roiback, Allora)...',
        directParity: 'Paritas Langsung',
        connectBtn: 'Hubungkan Engine',
        modalTitle: 'Hubungkan Booking Engine',
        activateBtn: 'Aktifkan via Zleeper',
        bottomBadge: 'Konektivitas Booking Engine Universal',
        bottomTitle: 'Menggunakan booking engine website custom lainnya?',
        bottomDesc: 'Zleeper menghubungkan website pemesanan langsung, PMS, dan payment gateway Anda secara mulus dengan update harga 0.1 detik dan 0% komisi.',
        connectEngineBtn: 'Hubungkan Booking Engine Langsung',
        directSyncBtn: 'Sinkronisasi Langsung',
      },
      metasearch: {
        badge: 'Konektivitas Metasearch Langsung',
        title: 'Saluran Metasearch: Gaet Tamu Berpotensi Tinggi',
        subtitle: 'Bersaing langsung dengan OTA di mesin pencari metasearch. Publikasikan harga resmi website hotel Anda ke Google Hotel Ads, TripAdvisor, Trivago, Kayak, dan Skyscanner tanpa perantara.',
        highlightGoogleFree: 'Link Booking Gratis Google',
        highlightLiveBidding: 'Direct Bidding Real-Time',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% Potongan Pihak Ketiga',
        searchPlaceholder: 'Cari saluran metasearch (Google, TripAdvisor, Trivago, Kayak)...',
        directBidding: 'Direct Bidding',
        connectBtn: 'Hubungkan Metasearch',
        roiBadge: 'Tingkatkan Trafik Booking Langsung Hingga 40%',
        roiTitle: 'Tampilkan harga website resmi Anda di Google, TripAdvisor, Trivago & Rainmaker',
        roiDesc: 'Zleeper secara otomatis mendistribusikan data ARI real-time ke Google Hotel Ads Free Links dan saluran metasearch tanpa perlu repot kelola bidding manual.',
        activateBtn: 'Aktifkan Feed Metasearch',
      },
      gds: {
        badge: 'Switch Korporat & Agen Perjalanan',
        title: 'Sistem Distribusi Global (GDS) & Switch Korporat',
        subtitle: 'Akses 600.000+ agen perjalanan korporat, TMC, dan konsorsium di seluruh dunia. Hubungkan Amadeus, Sabre, Travelport Galileo, dan Worldspan dengan integrasi enterprise switch yang mulus.',
        highlightAgents: '600Rb+ Agen Perjalanan Korporat',
        highlightConsortiums: 'TMC & Konsorsium Global',
        highlightAmadeusSabre: 'Amadeus, Sabre & Travelport',
        highlightCorporateRevenue: 'Pemesanan Korporat ADR Tinggi',
        searchPlaceholder: 'Cari switch GDS (SynXis, Pegasus, Amadeus, Sabre, D-EDGE)...',
        connectAllBtn: 'Hubungkan Gateway GDS',
        connectBtn: 'Aktifkan di Zleeper',
      },
    },
  },
  vi: {
    nav: {
      connectivities: 'Kết Nối',
      features: 'Tính Năng',
      demo: 'Demo',
      caseStudies: 'Câu Chuyện Thành Công',
      pricing: 'Bảng Giá',
      faq: 'Hỏi Đáp',
      login: 'Đăng Nhập',
      freeTrial: 'Bắt Đầu Miễn Phí 🚀',
      signUp: 'Đăng Ký',
    },
    hero: {
      badge: '✨ Phần Mềm Quản Lý Khách Sạn Hiện Đại & Tối Ưu',
      titleLine1: 'Tạm Biệt Nỗi Lo Overbooking!',
      titleLine2: 'Quản Lý Khách Sạn & Homestay Siêu Tốc với Channel Manager & Front Office Tự Động.',
      subheading: 'Đồng bộ tức thì 300+ kênh OTA (Booking.com, Agoda, Airbnb) 2 chiều. Tiết kiệm hơn 10 giờ mỗi tuần, cam kết 100% không lo double booking!',
      startTrial: 'Bắt Đầu Miễn Phí 🚀',
      bookDemo: 'Đặt Lịch Demo & Tư Vấn Miễn Phí ☕',
      noCard: 'Không Cần Thẻ Tín Dụng • Thiết Lập Chưa Vẹn 10 Phút',
      rating: 'Đánh Giá 4.9/5 ⭐ trên Capterra & G2',
      trustedBy: 'Lựa Chọn Hàng Đầu Của 2.500+ Chủ Khách Sạn, Villa & Homestay',
    },
    migration: {
      dataMigration: 'Hỗ Trợ Chuyển Dữ Liệu 1-1 Miễn Phí Từ A-Z',
      liveSupport: 'Đội Ngũ Hỗ Trợ Túc Trực 24/7',
      setupTime: 'Hoạt Động Mượt Mà Dưới 24 Giờ',
    },
    features: {
      badge: 'Giải Pháp Toàn Diện ✨',
      title: 'Một Hệ Thống Duy Nhất. Kinh Doanh Thăng Hoa, Vận Hành Thảnh Thơi.',
      subtitle: 'Các tính năng thông minh giúp khách sạn, villa hay homestay của bạn vận hành hoàn toàn tự động, không còn bù đầu.',
      syncBadge: '🛡️ Chặn đứng overbooking & tiết kiệm 10+ giờ/tuần',
      syncTitle: 'Đồng Bộ 2 Chiều Thời Gian Thực',
      syncDesc: 'Quên ngay việc phải đăng nhập hàng chục trang quản trị thủ công. Zleeper tự động cập nhật giá và phòng trống lên 300+ kênh OTA chỉ trong tích tắc.',
      pmsBadge: '⚡ Check-in nhanh gấp đôi, thao tác cực mượt',
      pmsTitle: 'Lễ Tân & Sơ Đồ Phòng Thông Minh',
      pmsDesc: 'Quản lý thông tin khách, quy trình check-in/check-out, tình trạng phòng sạch/bẩn và lịch đặt phòng trên một giao diện trực quan duy nhất.',
      rateBadge: '📈 Tối ưu giá bán & markup không đau đầu',
      rateTitle: 'Quản Lý Giá & Markup Linh Hoạt',
      rateDesc: 'Dễ dàng thiết lập giá gốc, tự động cộng thêm phí (markup) theo từng kênh OTA, giới hạn số đêm lưu trú tối thiểu và giá ưu đãi mùa cao điểm chỉ với vài cú click.',
      analyticsBadge: '🎯 Nắm bắt doanh thu & chỉ số sinh lời tức thì',
      analyticsTitle: 'Báo Cáo Kinh Doanh Minh Bạch, Chính Xác',
      analyticsDesc: 'Theo dõi sát sao doanh số, tỷ lệ lấp đầy (occupancy), chỉ số RevPAR và hiệu quả hoạt động của từng kênh OTA ngay trên màn hình.',
      directBadge: '💰 Thu về 100% lợi nhuận—không mất hoa hồng',
      directTitle: 'Kênh Đặt Phòng Trực Tiếp Không Hoa Hồng',
      directDesc: 'Biến lượt truy cập website thành khách đặt phòng thực tế nhờ hệ thống đặt phòng (booking engine) chuyên nghiệp, chạy mượt mà trên cả điện thoại lẫn máy tính.',
    },
    pricing: {
      badge: 'Giá đơn giản',
      title: 'Một mức giá mỗi phòng. Đã bao gồm tất cả.',
      subtitle: 'Bắt đầu miễn phí. Sau đó chỉ một khoản nhỏ mỗi phòng mỗi tháng, không phí thiết lập, không hoa hồng trên đặt phòng và không hợp đồng.',
      calculatorTitle: 'Tính Toán Chi Phí Hàng Tháng',
      hotelsTitle: 'Khách sạn / Motel',
      hotelsDesc: 'Cho khách sạn, motel, nhà nghỉ và homestay có quầy lễ tân',
      vrTitle: 'Villa',
      vrDesc: 'Cho villa, căn hộ và nhà nghỉ dưỡng, từ một căn đến nhiều căn',
      startTrial: 'Bắt Đầu Miễn Phí',
      mostPopular: 'Lựa Chọn Phổ Biến Nhất',
      hotelCardBadge: 'Khách sạn, motel & nhà nghỉ',
      vrCardBadge: 'Villa & nhà cho thuê kỳ nghỉ',
      perRoomMo: '/ tháng cho 1–3 phòng',
      perUnitMo: '/ tháng cho 1–2 căn',
      hotelMinMax: '+$5/tháng cho mỗi phòng thêm',
      vrMin: '+$6/tháng cho mỗi căn thêm',
      estSavings: 'Ước Tính Tiết Kiệm Hàng Tháng',
      coreFeaturesHeader: 'Đã bao gồm tất cả, không phụ phí:',
      coreFeatures: [
        { title: 'Mọi kênh, một lịch', desc: 'Booking.com, Agoda, Airbnb, Traveloka và hơn 300 kênh khác, đồng bộ hai chiều' },
        { title: 'Không còn đặt phòng trùng', desc: 'Một đặt phòng trên một kênh sẽ đóng phòng trên mọi kênh khác' },
        { title: 'Lễ tân thật dễ', desc: 'Khách vãng lai, nhận phòng, trả phòng và khóa phòng trong một lịch' },
        { title: 'Booking engine của riêng bạn', desc: 'Nhận đặt phòng trực tiếp trên website, hoa hồng 0%' },
        { title: 'Thấy rõ lợi nhuận', desc: 'Doanh thu theo kênh, chi phí và lợi nhuận hằng tháng' },
        { title: 'Trợ lý AI Zleepi', desc: 'Hỏi bằng ngôn ngữ của bạn: Zleepi đặt giá, khóa phòng và gợi ý. Đã gồm hạn mức hằng ngày' },
        { title: 'Định giá thông minh với Autopilot', desc: 'Giá theo nhu cầu, luôn trong giới hạn bạn đặt' },
        { title: 'Hỗ trợ thiết lập miễn phí, không giới hạn người dùng', desc: 'Chúng tôi thiết lập cùng bạn. Cả đội của bạn, không hợp đồng' },
      ],
    },
    faq: {
      badge: 'Góc Giải Đáp 💡',
      title: 'Câu Hỏi Thường Gặp',
      subtitle: 'Mọi thông tin bạn cần biết trước khi chuyển sang sử dụng Zleeper.',
      placeholder: 'Nhập câu hỏi của bạn (ví dụ: cài đặt, thanh toán, đồng bộ)...',
      items: [
        {
          question: 'Mất bao lâu để hoàn tất cài đặt và đưa hệ thống vào vận hành?',
          answer: 'Cực kỳ nhanh chóng! Hầu như mọi cơ sở lưu trú đều có thể đi vào hoạt động trong vòng chưa đầy 24 giờ. Đội ngũ chuyên gia sẽ hỗ trợ nhập toàn bộ dữ liệu cũ hoàn toàn MIỄN PHÍ.',
        },
        {
          question: 'Tốc độ đồng bộ phòng trống và giá cước lên các kênh OTA (Agoda, Booking, Airbnb) nhanh đến mức nào?',
          answer: 'Tốc độ chớp nhoáng! Chúng tôi sử dụng kết nối API/XML 2 chiều tự động. Ngay khi có lịch đặt phòng mới trên Booking.com hay Airbnb, tồn kho trên các kênh còn lại sẽ được cập nhật dưới 30 giây.',
        },
        {
          question: 'Tôi có thể sử dụng cổng thanh toán nội địa của riêng mình không?',
          answer: 'Hoàn toàn được! Zleeper tích hợp sẵn với Midtrans, Xendit, Stripe, PayPal và hơn 20 cổng thanh toán phổ biến khác. Tiền đặt phòng từ kênh trực tiếp sẽ chuyển thẳng về tài khoản ngân hàng của bạn.',
        },
        {
          question: 'Dịch vụ hỗ trợ kỹ thuật khách hàng diễn ra như thế nào?',
          answer: 'Tất cả các gói đều nhận được hỗ trợ qua live chat và WhatsApp 24/7. Riêng gói Khách Sạn & Villa Enterprise sẽ có chuyên viên chăm sóc tài khoản (Dedicated Account Manager) đồng hành riêng 24/7!',
        },
        {
          question: 'Zleeper có ràng buộc bằng hợp đồng dài hạn không?',
          answer: 'Hoàn toàn không có ràng buộc khắt khe nào! Dịch vụ được tính theo tháng cực kỳ linh hoạt. Bạn có thể tự do thay đổi gói cước hoặc ngưng sử dụng bất cứ lúc nào mà không mất phí phạt.',
        },
        {
          question: 'Zleeper có thu phế hay hoa hồng trên từng đơn đặt phòng của tôi không?',
          answer: 'TUYỆT ĐỐI KHÔNG! Chúng tôi áp dụng mô hình SaaS minh bạch, trung thực. Bạn chỉ thanh toán một khoản phí thuê bao cố định hàng tháng theo số phòng, và 100% doanh thu đặt phòng thuộc về bạn.',
        },
      ],
    },
    caseStudies: {
      badge: 'Chứng Thực Thực Tế 📈',
      title: 'Thành Quả Thực Tế Từ Các Đối Tác Zleeper',
      subtitle: 'Khám phá cách các chủ khách sạn và villa gia tăng doanh thu và thảnh thơi vận hành cùng Zleeper.',
      beforeLabel: 'Trước Khi Dùng Zleeper',
      afterLabel: 'Sau Khi Dùng Zleeper 🚀',
      unitsLabel: 'phòng/căn',
      items: [
        {
          id: 'grand-vista',
          propertyName: 'Grand Vista Resort & Spa',
          type: 'Boutique Resort',
          location: 'Bali, Indonesia',
          units: 42,
          heroStat: '+48%',
          statLabel: 'Tăng trưởng doanh thu đặt phòng trực tiếp',
          quote: 'Chuyển sang Zleeper giúp đội ngũ lễ tân tiết kiệm hơn 15 giờ mỗi tuần và nhân đôi lượng đơn đặt phòng trực tiếp.',
          author: 'Ananda Putra',
          role: 'Giám đốc vận hành',
          before: 'Dùng phần mềm PMS cài máy tính cũ kỹ, quản lý thủ công 3 hệ thống extranet, liên tục bị quá tải phòng vào mùa cao điểm.',
          after: 'Chỉ một lịch quản lý tập trung trên Zleeper, đồng bộ tự động 2 chiều trên 12 kênh OTA, tích hợp sẵn hệ thống đặt phòng trực tiếp.',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'alpine-chalets',
          propertyName: 'Alpine Heights Luxury Chalets',
          type: 'Vacation Rental Collection',
          location: 'Zermatt, Switzerland',
          units: 18,
          heroStat: '0',
          statLabel: 'Sự cố double booking trong 18 tháng',
          quote: 'Tốc độ đồng bộ kênh bán phòng thật sự đỉnh cao và mượt mà. Chúng tôi kết nối Airbnb, Vrbo và Booking.com trơn tru không giật lag.',
          author: 'Elena Fischer',
          role: 'Giám đốc vận hành',
          before: 'Theo dõi lịch đặt phòng bằng bảng tính Excel thủ công, độ trễ đồng bộ lên tới 45 phút dẫn đến chồng chéo lịch.',
          after: 'Cập nhật qua API dưới 30 giây trên mọi nền tảng, tự động hóa tin nhắn cho khách và sắp xếp lịch dọn phòng khoa học.',
          image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'urban-boutique',
          propertyName: 'Urban Stay Collection',
          type: 'City Boutique Hotel',
          location: 'Barcelona, Spain',
          units: 28,
          heroStat: '+22.4%',
          statLabel: 'Tăng chỉ số RevPAR',
          quote: 'Chỉ riêng tính năng chiến lược giá linh hoạt của Zleeper đã giúp chúng tôi bù đắp chi phí thuê bao gấp 10 lần ngay trong quý đầu tiên.',
          author: 'Mateo Rossi',
          role: 'Quản lý doanh thu',
          before: 'Giá phòng cố định theo ngày, thao tác cập nhật giá thủ công mất cả tuần mới xong.',
          after: 'Hệ thống tự động điều chỉnh giá linh hoạt theo tỷ suất lấp đầy, thay đổi giá hàng loạt trên các kênh OTA tức thì theo nhu cầu thị trường.',
          image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    testimonials: {
      badge: 'Góc Nhìn Đối Tác 💬',
      title: 'Cảm Nhận Từ Chủ Các Cơ Sơ Lưu Trú',
      subtitle: 'Chia sẻ chân thực từ những người trực tiếp vận hành quản lý trong và ngoài nước.',
    },
    footer: {
      tagline: 'Giải pháp quản lý lưu trú toàn diện dành cho các chủ cơ sở muốn bứt phá kinh doanh mà không áp lực.',
      modules: 'Tính Năng',
      company: 'Về Chúng Tôi',
      contact: 'Liên Hệ Hợp Tác',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). Bảo lưu mọi quyền.',
    },
    demoRequest: {
      badge: 'Trải Nghiệm Demo Nhanh ☕',
      title: 'Đăng Ký Nhận Tư Vấn & Demo Miễn Phí',
      subtitle: 'Trận mục sở thị cách Zleeper tối ưu hóa quy trình vận hành hàng ngày của bạn.',
      fullName: 'Họ Tên Đầy Đủ',
      email: 'Địa Chỉ Email',
      phone: 'Số Điện Thoại / Zalo / WhatsApp',
      location: 'Vị Trí Cơ Sở (Thành Phố, Quốc Gia)',
      propertyType: 'Loại Hình Lưu Trú',
      message: 'Lời Nhắn / Ghi Chú Thêm',
      submitBtn: 'Gửi Yêu Cầu Demo Ngay 🚀',
      submitting: 'Đang Xử Lý Gửi Yêu Cầu...',
      sentTitle: 'Gửi Yêu Cầu Thành Công! 🎉',
      sentText: 'Cảm ơn bạn rất nhiều! Yêu cầu của bạn đã được chuyển đến sales@zleeperglobal.com. Đội ngũ chúng tôi sẽ liên hệ lại qua WhatsApp/Email để sắp xếp buổi demo nhanh chóng nhất.',
    },
    trialModal: {
      title: 'Bắt Đầu Dùng Thử Miễn Phí 14 Ngày',
      subtitle: 'Kích hoạt ngay lập tức. Không mất phí ban đầu.',
      propertyName: 'Tên Cơ Sở / Khách Sạn',
      location: 'Địa Điểm (Thành Phố & Quốc Gia)',
      email: 'Email Công Việc',
      phone: 'Số Điện Thoại / Zalo',
      rooms: 'Tổng Số Phòng / Căn Hộ',
      submitBtn: 'Yêu Cầu Dùng Thử Ngay',
    },
    connectivity: {
      ota: {
        badge: 'Kết Nối Hơn 300+ Kênh OTA & Mạng Lưới Phân Phối',
        title: 'Đồng Bộ 2 Chiều Tức Thì Đến Mọi Kênh Đặt Phòng & Bedbank Toàn Cầu',
        searchPlaceholder: 'Tìm kiếm 170+ OTA (vd: Booking.com, Agoda, Airbnb, Traveloka, Trip.com)...',
        browseAllBtn: 'Xem Tất Cả Kênh (170+)',
        clear: 'Xóa',
        statDirect: '170+ Kết Nối Trực Tiếp Kênh OTA',
        statSpeed: 'Cập Nhật 2 Chiều 0.1 Giây Siêu Tốc',
        statGuaranteed: 'Cam Kết Không Trùng Lặp Phòng',
        foundCount: 'Kênh Phù Hợp Được Tìm Thấy',
        viewFullCatalog: 'Xem toàn bộ danh mục kênh →',
        connectBtn: 'Kết Nối',
        modalTitle: 'Danh Sách Kênh OTA & Đặt Phòng Hỗ Trợ',
        modalSubtitle: 'Đồng bộ 2 chiều giá phòng, tình trạng phòng trống và đơn đặt phòng trên toàn cầu.',
        modalSearchPlaceholder: 'Lọc theo tên kênh OTA hoặc nền tảng...',
        showingCount: 'Hiển thị {count} trên tổng số {total} kênh kết nối',
        connectAllBtn: 'Kết Nối Kênh Qua Zleeper',
        closeBtn: 'Đóng',
        noChannelsFound: 'Không tìm thấy kênh nào phù hợp với',
        customApiNote: 'Zleeper hỗ trợ tích hợp iCal tùy chỉnh hoặc REST API trực tiếp. Liên hệ để kết nối kênh riêng.',
      },
      wholesaler: {
        badge: 'Hợp Tác 100+ Nhà Bán Buôn, Bedbank & DMC',
        title: 'Ký Hợp Đồng Trực Tiếp Với Các Bedbank & Đơn Vị Lữ Hành Hàng Đầu',
        subtitle: 'Mở rộng thị trường ngoài các kênh OTA bán lẻ. Phân phối giá cố định, linh hoạt đến Flight Centre, Hotelbeds, dnata, TBO Holidays, Luxury Escapes.',
        searchPlaceholder: 'Tìm 100+ Nhà Bán Buôn & DMC (vd: Hotelbeds, Flight Centre, AOT, dnata)...',
        browseAllBtn: 'Xem Tất Cả Nhà Bán Buôn (100+)',
        foundCount: 'Đối Tác Bán Buôn & DMC Được Tìm Thấy',
        viewFullCatalog: 'Xem toàn bộ danh mục bán buôn →',
        connectBtn: 'Kết Nối',
        modalTitle: 'Đối Tác Bán Buôn, Bedbank & DMC',
        modalSubtitle: 'Phân phối giá hợp đồng, FIT, đoàn và giá sỉ linh hoạt với khả năng ánh xạ phòng 2 chiều tức thì.',
        connectPartnerBtn: 'Kết Nối {name} qua Zleeper',
        connectAllBtn: 'Kết Nối Kênh Bán Buôn qua Zleeper',
      },
      bookingEngine: {
        badge: 'Tối Đa Hóa Doanh Thu Trực Tiếp',
        title: 'Công Cụ Đặt Phòng Trực Tiếp Miễn Phí Hoa Hồng',
        subtitle: 'Thu hút đơn đặt phòng trực tiếp không tốn hoa hồng thẳng vào tài khoản của bạn với kết nối 2 chiều siêu tốc.',
        highlightZeroCommission: '0% Hoa Hồng Đặt Phòng Trực Tiếp',
        highlightInstantParity: 'Cập Nhật Đồng Bộ Giá 0.1 Giây',
        highlightGoogleAds: 'Liên Kết Miễn Phí Google Hotel Ads',
        highlightSaveMargins: 'Tiết Kiệm 15–25% Chi Phí Kênh OTA',
        searchPlaceholder: 'Tìm công cụ đặt phòng (vd: D-EDGE, Avvio, Roiback, Allora)...',
        directParity: 'Đồng Nhất Trực Tiếp',
        connectBtn: 'Kết Nối Booking Engine',
        modalTitle: 'Kết Nối Công Cụ Đặt Phòng',
        activateBtn: 'Kích Hoạt qua Zleeper',
        bottomBadge: 'Kết Nối Công Cụ Đặt Phòng Toàn Diện',
        bottomTitle: 'Bạn đang dùng công cụ đặt phòng website tùy chỉnh khác?',
        bottomDesc: 'Zleeper kết nối liền mạch website đặt phòng, PMS và cổng thanh toán của bạn với đồng bộ giá 0.1 giây và 0% phí hoa hồng.',
        connectEngineBtn: 'Kết Nối Booking Engine Trực Tiếp',
        directSyncBtn: 'Đồng Bộ Trực Tiếp',
      },
      metasearch: {
        badge: 'Kết Nối Kênh Tìm Kiếm So Sánh',
        title: 'Kênh Metasearch: Chinh Phục Khách Đặt Phòng Tiềm Năng',
        subtitle: 'Cạnh tranh trực tiếp với các OTA trên công cụ tìm kiếm so sánh giá như Google Hotel Ads, TripAdvisor, Trivago, Kayak.',
        highlightGoogleFree: 'Link Đặt Phòng Miễn Phí Google',
        highlightLiveBidding: 'Đấu Thầu Trực Tiếp Thời Gian Thực',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% Thất Thoát Qua Trung Gian',
        searchPlaceholder: 'Tìm kênh so sánh giá (Google, TripAdvisor, Trivago, Kayak)...',
        directBidding: 'Đấu Thầu Trực Tiếp',
        connectBtn: 'Kết Nối Metasearch',
        roiBadge: 'Tăng Đến 40% Lượng Khách Đặt Trực Tiếp',
        roiTitle: 'Đưa giá trực tiếp của bạn lên đầu Google, TripAdvisor, Trivago & Rainmaker',
        roiDesc: 'Zleeper tự động đồng bộ giá ARI thời gian thực lên Google Hotel Ads Free Links và các kênh so sánh giá mà không cần đấu thầu thủ công.',
        activateBtn: 'Kích Hoạt Kênh Metasearch',
      },
      gds: {
        badge: 'Cổng Kết Nối Khách Hàng Doanh Nghiệp',
        title: 'Hệ Thống Phân Phối Toàn Cầu (GDS) & Cổng Doanh Nghiệp',
        subtitle: 'Tiếp cận hơn 600.000 đại lý du lịch doanh nghiệp, TMC và mạng lưới lữ hành toàn cầu qua Amadeus, Sabre, Travelport.',
        highlightAgents: '600.000+ Đại Lý Doanh Nghiệp',
        highlightConsortiums: 'TMC & Mạng Lưới Toàn Cầu',
        highlightAmadeusSabre: 'Amadeus, Sabre & Travelport',
        highlightCorporateRevenue: 'Đơn Đặt Doanh Nghiệp ADR Cao',
        searchPlaceholder: 'Tìm cổng chuyển đổi GDS (SynXis, Pegasus, Amadeus, Sabre, D-EDGE)...',
        connectAllBtn: 'Kết Nối Cổng GDS',
        connectBtn: 'Kích Hoạt Trên Zleeper',
      },
    },
  },
  es: {
    nav: {
      connectivities: 'Conectividades',
      features: 'Características',
      demo: 'Demostración',
      caseStudies: 'Casos de Éxito',
      pricing: 'Precios',
      faq: 'Preguntas Frecuentes',
      login: 'Iniciar Sesión',
      freeTrial: 'Empezar Gratis',
      signUp: 'Registrarse',
    },
    hero: {
      badge: 'OS de Hostelería de Nueva Generación',
      titleLine1: 'Gestor de Canales y Sistema de Recepción Todo en Uno.',
      titleLine2: 'Gestione su Propiedad con Absoluta Facilidad.',
      subheading: 'Sincronice más de 300 canales al instante sin reservas dobles. La fuente única de verdad para hoteles y alquileres vacacionales.',
      startTrial: 'Empezar Gratis',
      bookDemo: 'Solicitar Demostración',
      noCard: 'Sin tarjeta de crédito • Configuración en < 10 min',
      rating: 'Calificación 4.9/5 en Capterra y G2',
      trustedBy: 'Más de 2,500 propiedades confían en nosotros',
    },
    migration: {
      dataMigration: 'Migración y Configuración de Datos Gratis 1 a 1',
      liveSupport: 'Soporte de Expertos en Vivo 24/7',
      setupTime: 'Configuración en < 24 Horas',
    },
    features: {
      badge: 'Plataforma Todo en Uno',
      title: 'Una Plataforma. Control Total de la Propiedad.',
      subtitle: 'Módulos potentes diseñados para escalar su negocio hotelero.',
      syncBadge: '🛡️ Elimina sobre-reservas y ahorra +10h/semana',
      syncTitle: 'Sincronización de Canales 2 Vías Instante',
      syncDesc: 'Deje de iniciar sesión en docenas de extranets. Sincronice +300 OTAs en tiempo real con actualizaciones automáticas.',
      pmsBadge: '⚡ Reduce el tiempo de check-in en un 50%',
      pmsTitle: 'Operaciones de Recepción Intuitivas',
      pmsDesc: 'Gestione visitas, entradas de huéspedes, disponibilidad y reservas en un solo calendario maestro.',
      rateBadge: '📈 Tarifas y Márgenes por Canal',
      rateTitle: 'Gestor Flexible de Tarifas',
      rateDesc: 'Establezca tarifas por noche, márgenes por canal y planes estacionales.',
      analyticsBadge: '🎯 Optimice sus canales de mayor rendimiento',
      analyticsTitle: 'Inteligencia de Negocios en Tiempo Real',
      analyticsDesc: 'Obtenga claridad total con estadísticas de ingresos, tendencias de ocupación y métricas.',
      directBadge: '💰 Conserve el 100% de sus ingresos',
      directTitle: 'Reservas Directas Sin Comisiones',
      directDesc: 'Convierta los visitantes del sitio web directamente sin tarifas de OTA.',
    },
    pricing: {
      badge: 'Precios sencillos',
      title: 'Un precio por habitación. Todo incluido.',
      subtitle: 'Gratis para empezar. Después, un pequeño precio mensual por habitación, sin coste de alta, sin comisión sobre sus reservas y sin permanencia.',
      calculatorTitle: 'Calcule su Costo Mensual',
      hotelsTitle: 'Hotel / Motel',
      hotelsDesc: 'Para hoteles, moteles, hostales y casas de huéspedes con recepción',
      vrTitle: 'Villa',
      vrDesc: 'Para villas, apartamentos y casas vacacionales, de una unidad a muchas',
      startTrial: 'Empezar Gratis',
      mostPopular: 'Más Popular',
    },
    faq: {
      badge: 'Ayuda y Respuestas',
      title: 'Preguntas Frecuentes',
      subtitle: 'Todo lo que necesita saber sobre el cambio a Zleeper.',
      placeholder: 'Filtrar preguntas (ej. configuración, pagos)...',
    },
    caseStudies: {
      badge: 'Resultados Comprobados',
      title: 'Impacto Real para Propiedades Reales',
      subtitle: 'Descubra cómo los operadores hoteleros logran mayores ingresos.',
      beforeLabel: 'Antes de Zleeper',
      afterLabel: 'Después de Zleeper',
    },
    testimonials: {
      badge: 'Historias de Socios',
      title: 'Lo que Dicen Nuestros Socios',
      subtitle: 'Resultados reales de administradores en todo el mundo.',
    },
    footer: {
      tagline: 'El sistema integral de gestión hotelera para la nueva generación.',
      modules: 'Módulos',
      company: 'Empresa',
      contact: 'Contacto',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). Todos los derechos reservados.',
    },
    demoRequest: {
      badge: 'Recorrido Guiado Personalizado',
      title: 'Solicitar una Demostración Personalizada',
      subtitle: 'Descubra cómo Zleeper puede transformar la gestión de su propiedad.',
      fullName: 'Nombre Completo',
      email: 'Correo Electrónico',
      phone: 'Teléfono / WhatsApp',
      location: 'Ubicación de la Propiedad (Ciudad, País)',
      propertyType: 'Tipo de Propiedad',
      message: 'Mensaje / Requisitos Especiales',
      submitBtn: 'Comenzar Gratis',
      submitting: 'Enviando Solicitud...',
      sentTitle: '¡Solicitud de Demo Enviada!',
      sentText: '¡Gracias! Su solicitud ha sido enviada a sales@zleeperglobal.com. Nuestro equipo se pondrá en contacto con usted lo antes posible.',
    },
    trialModal: {
      title: 'Comience su Prueba Gratis de 14 Días',
      subtitle: 'Acceso instantáneo. Sin costo de configuración.',
      propertyName: 'Nombre de la Propiedad / Hotel',
      location: 'Ubicación (Ciudad y País)',
      email: 'Correo de Trabajo',
      phone: 'Teléfono / WhatsApp',
      rooms: 'Número de Habitaciones / Unidades',
      submitBtn: 'Solicitar Prueba Gratis',
    },
    connectivity: {
      ota: {
        badge: 'Más de 300 Canales OTA y Redes Conectadas',
        title: 'Sincronización Bidireccional en Tiempo Real con los Principales Canales y Bancos de Camas',
        searchPlaceholder: 'Buscar +170 OTAs (ej. Booking.com, Agoda, Airbnb, Expedia)...',
        browseAllBtn: 'Ver Todos los Canales (+170)',
        clear: 'Limpiar',
        statDirect: '+170 Conexiones OTA Directas',
        statSpeed: 'Actualización en 0.1s en Tiempo Real',
        statGuaranteed: 'Garantía Cero Sobrereservas',
        foundCount: 'Canales Compatibles Encontrados',
        viewFullCatalog: 'Ver catálogo completo de canales →',
        connectBtn: 'Conectar',
        modalTitle: 'OTAs y Canales de Reserva Compatibles',
        modalSubtitle: 'Sincronización bidireccional directa de tarifas, disponibilidad y reservas a nivel global.',
        modalSearchPlaceholder: 'Filtrar por nombre de OTA o canal...',
        showingCount: 'Mostrando {count} de {total} canales conectados',
        connectAllBtn: 'Conectar Canales con Zleeper',
        closeBtn: 'Cerrar',
        noChannelsFound: 'No se encontraron canales que coincidan con',
        customApiNote: 'Zleeper admite iCal personalizado o integración REST API directa.',
      },
      wholesaler: {
        badge: '+100 Mayoristas, Bancos de Camas y DMCs',
        title: 'Contratación Directa con Bancos de Camas Globales y Operadores Receptivos',
        subtitle: 'Expándase más allá de las OTAs tradicionales. Distribuya tarifas estáticas y dinámicas a Flight Centre, Hotelbeds, dnata, TBO Holidays, Luxury Escapes.',
        searchPlaceholder: 'Buscar +100 Mayoristas y DMCs (ej. Hotelbeds, Flight Centre, AOT)...',
        browseAllBtn: 'Ver Todos los Mayoristas (+100)',
        foundCount: 'Socios Mayoristas y DMC Encontrados',
        viewFullCatalog: 'Ver catálogo completo de mayoristas →',
        connectBtn: 'Conectar',
        modalTitle: 'Mayoristas, Bancos de Camas y DMCs Conectados',
        modalSubtitle: 'Distribuya tarifas contratadas, FIT y de grupo con mapeo instantáneo de habitaciones.',
        connectPartnerBtn: 'Conectar {name} con Zleeper',
        connectAllBtn: 'Conectar Mayoristas con Zleeper',
      },
      bookingEngine: {
        badge: 'Generación de Ingresos Directos',
        title: 'Motor de Reservas Directas sin Comisiones',
        subtitle: 'Genere reservas directas sin pagar comisiones intermedias gracias a la sincronización bidireccional ultrarrápida.',
        highlightZeroCommission: '0% de Comisión en Reservas Directas',
        highlightInstantParity: 'Actualización de Paridad en 0.1s',
        highlightGoogleAds: 'Enlaces Gratuitos de Google Hotel Ads',
        highlightSaveMargins: 'Ahorre 15–25% en Margen de OTAs',
        searchPlaceholder: 'Buscar motores de reserva (ej. D-EDGE, Avvio, Roiback, Allora)...',
        directParity: 'Paridad Directa',
        connectBtn: 'Conectar Motor',
        modalTitle: 'Conectar Motor de Reservas',
        activateBtn: 'Activar con Zleeper',
      },
      metasearch: {
        badge: 'Conectividad con Metabuscardores',
        title: 'Canales de Metabúsqueda: Atraiga Huéspedes de Alta Intención',
        subtitle: 'Compita directamente con las OTAs en Google Hotel Ads, TripAdvisor, Trivago, Kayak y Skyscanner sin intermediarios.',
        highlightGoogleFree: 'Enlaces Gratuitos de Google',
        highlightLiveBidding: 'Pujas Directas en Tiempo Real',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% Pérdida por Intermediación',
        searchPlaceholder: 'Buscar canales de metabúsqueda...',
        directBidding: 'Pujas Directas',
        connectBtn: 'Conectar Metabuscador',
      },
      gds: {
        badge: 'Conexión Corporativa y Agencias GDS',
        title: 'Sistema de Distribución Global (GDS) y Canales Corporativos',
        subtitle: 'Acceda a más de 600.000 agentes de viajes corporativos en Amadeus, Sabre, Travelport Galileo y Worldspan.',
        highlightAgents: '+600K Agentes Corporativos',
        highlightConsortiums: 'TMCs y Consorcios Globales',
        highlightAmadeusSabre: 'Amadeus, Sabre y Travelport',
        highlightCorporateRevenue: 'Reservas Corporativas de Alto ADR',
        searchPlaceholder: 'Buscar switches GDS (SynXis, Pegasus, Amadeus, Sabre)...',
        connectAllBtn: 'Conectar Pasarelas GDS',
        connectBtn: 'Activar en Zleeper',
      },
    },
  },
  fr: {
    nav: {
      connectivities: 'Connectivités',
      features: 'Fonctionnalités',
      demo: 'Démonstration',
      caseStudies: 'Études de Cas',
      pricing: 'Tarifs',
      faq: 'FAQ',
      login: 'Connexion',
      freeTrial: 'Commencer Gratuitement',
      signUp: 'S\'inscrire',
    },
    hero: {
      badge: 'OS Hôtelier Nouvelle Génération',
      titleLine1: 'Channel Manager & Système de Réception Tout-en-Un.',
      titleLine2: 'Gérez Votre Établissement en Toute Simplicité.',
      subheading: 'Synchronisez instantanément plus de 300 canaux sans aucune double réservation.',
      startTrial: 'Commencer Gratuitement',
      bookDemo: 'Réserver une Démo',
      noCard: 'Sans carte de crédit • Configuration en < 10 min',
      rating: 'Noté 4.9/5 sur Capterra & G2',
      trustedBy: 'Adopté par plus de 2 500 établissements',
    },
    migration: {
      dataMigration: 'Migration de Données Gratuit 1-à-1',
      liveSupport: 'Support Expert 24/7 en Direct',
      setupTime: 'Configuration en < 24h',
    },
    features: {
      badge: 'Plateforme Tout-en-Un',
      title: 'Une Seule Plateforme. Contrôle Total.',
      subtitle: 'Des modules puissants conçus pour développer votre activité hôtelière.',
      syncBadge: '🛡️ Élimine le surbooking & économise 10h/semaine',
      syncTitle: 'Sincronisation Bidirectionnelle Instantanée',
      syncDesc: 'Synchronisez plus de 300 canaux OTA en temps réel sans risque de double réservation.',
      pmsBadge: '⚡ Réduit le temps de check-in de 50%',
      pmsTitle: 'Opérations de Réception Intuitives',
      pmsDesc: 'Gérez vos réservations, arrivées et disponibilités à partir d’un calendrier unique.',
      rateBadge: '📈 Stratégies de Prix et Marges',
      rateTitle: 'Gestionnaire de Tarifs Souple',
      rateDesc: 'Définissez vos prix par nuitée, marges par canal et règles de séjour minimum.',
      analyticsBadge: '🎯 Analysez vos canaux les plus performants',
      analyticsTitle: 'Intelligence d’Affaires en Temps Réel',
      analyticsDesc: 'Suivez vos revenus, taux d’occupation et métriques sur un tableau de bord clair.',
      directBadge: '💰 Conservez 100% de vos revenus',
      directTitle: 'Réservations Directes Sans Commission',
      directDesc: 'Transformez les visiteurs de votre site web en clients sans frais d’agence.',
    },
    pricing: {
      badge: 'Tarifs simples',
      title: 'Un prix par chambre. Tout compris.',
      subtitle: 'Gratuit pour commencer. Ensuite, un petit prix mensuel par chambre, sans frais d’installation, sans commission sur vos réservations et sans engagement.',
      calculatorTitle: 'Calculez Votre Coût Mensuel',
      hotelsTitle: 'Hôtel / Motel',
      hotelsDesc: 'Pour hôtels, motels, maisons d’hôtes et chambres d’hôtes avec une réception',
      vrTitle: 'Villa',
      vrDesc: 'Pour villas, appartements et maisons de vacances, d’un logement à plusieurs',
      startTrial: 'Commencer Gratuitement',
      mostPopular: 'Plus Populaire',
    },
    faq: {
      badge: 'Aide & Réponses',
      title: 'Foire Aux Questions',
      subtitle: 'Tout ce que vous devez savoir pour passer à Zleeper.',
      placeholder: 'Filtrer les questions...',
    },
    caseStudies: {
      badge: 'Résultats Prouvés',
      title: 'Un Impact Réel pour Vos Établissements',
      subtitle: 'Découvrez comment nos partenaires augmentent leurs revenus.',
      beforeLabel: 'Avant Zleeper',
      afterLabel: 'Après Zleeper',
    },
    testimonials: {
      badge: 'Témoignages Partenaires',
      title: 'Ce Que Disent Nos Partenaires',
      subtitle: 'Des résultats concrets pour des hôteliers partout dans le monde.',
    },
    footer: {
      tagline: 'La suite de gestion hôtelière tout-en-un conçue pour la nouvelle génération.',
      modules: 'Modules',
      company: 'Société',
      contact: 'Contact',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). Tous droits réservés.',
    },
    demoRequest: {
      badge: 'Visite Guidée Personnalisée',
      title: 'Demander une Démo Personnalisée',
      subtitle: 'Découvrez comment Zleeper transforme la gestion de votre établissement.',
      fullName: 'Nom Complet',
      email: 'Adresse E-mail',
      phone: 'Téléphone / WhatsApp',
      location: 'Lieu de l’Établissement (Ville, Pays)',
      propertyType: 'Type d’Établissement',
      message: 'Message / Demandes Spéciales',
      submitBtn: 'Commencer Gratuitement',
      submitting: 'Envoi en cours...',
      sentTitle: 'Demande de Démo Envoyée !',
      sentText: 'Merci ! Votre demande a été envoyée à sales@zleeperglobal.com. Notre équipe vous contactera dès que possible.',
    },
    trialModal: {
      title: 'Démarrez Votre Essai Gratuit de 14 Jours',
      subtitle: 'Accès instantané. Aucun frais de configuration.',
      propertyName: 'Nom de l’Établissement / Hôtel',
      location: 'Lieu (Ville & Pays)',
      email: 'E-mail Professionnel',
      phone: 'Téléphone / WhatsApp',
      rooms: 'Nombre de Chambres / Unités',
      submitBtn: 'Demander un Essai Gratuit',
    },
    connectivity: {
      ota: {
        badge: 'Plus de 300 Canaux OTA & Réseaux Connectés',
        title: 'Synchronisation Bidirectionnelle Directe avec les Principaux Canaux & Banques de Lits',
        searchPlaceholder: 'Rechercher +170 OTAs (ex. Booking.com, Agoda, Airbnb)...',
        browseAllBtn: 'Voir Tous les Canaux (+170)',
        clear: 'Effacer',
        statDirect: '+170 Connexions Directes OTA',
        statSpeed: 'Mise à Jour Instantanée en 0.1s',
        statGuaranteed: 'Garantie Zéro Surréservation',
        foundCount: 'Canaux Compatibles Trouvés',
        viewFullCatalog: 'Voir le catalogue complet des canaux →',
        connectBtn: 'Connecter',
        modalTitle: 'OTAs et Canaux de Réservation Compatibles',
        modalSubtitle: 'Synchronisation bidirectionnelle directe des tarifs, disponibilités et réservations à l’échelle mondiale.',
        modalSearchPlaceholder: 'Filtrer par nom d’OTA ou canal...',
        showingCount: 'Affichage de {count} sur {total} canaux connectés',
        connectAllBtn: 'Connecter les Canaux via Zleeper',
        closeBtn: 'Fermer',
        noChannelsFound: 'Aucun canal trouvé correspondant à',
        customApiNote: 'Zleeper prend en charge les flux iCal personnalisés ou l’intégration directe par API REST.',
      },
      wholesaler: {
        badge: '+100 Grossistes, Banques de Lits & DMCs',
        title: 'Contrats Directs avec les Banques de Lits Mondiales et Agences Réceptives',
        subtitle: 'Développez vos ventes au-delà des OTAs grand public. Distribuez vos tarifs négociés à Flight Centre, Hotelbeds, dnata, TBO Holidays, Luxury Escapes.',
        searchPlaceholder: 'Rechercher +100 Grossistes & DMCs (ex. Hotelbeds, Flight Centre)...',
        browseAllBtn: 'Voir Tous les Grossistes (+100)',
        foundCount: 'Grossistes & DMCs Partenaires Trouvés',
        viewFullCatalog: 'Voir le catalogue grossistes complet →',
        connectBtn: 'Connecter',
        modalTitle: 'Grossistes, Banques de Lits et DMCs Connectés',
        modalSubtitle: 'Distribuez des tarifs contractuels, FIT et de groupe avec mappage instantané des chambres.',
        connectPartnerBtn: 'Connecter {name} via Zleeper',
        connectAllBtn: 'Connecter les Grossistes via Zleeper',
      },
      bookingEngine: {
        badge: 'Revenus Directs Sans Commission',
        title: 'Moteur de Réservation Directe Sans Commission',
        subtitle: 'Générez des réservations directes sans frais d’agence grâce à la synchronisation bidirectionnelle ultra-rapide.',
        highlightZeroCommission: '0% de Commission sur les Réservations Directes',
        highlightInstantParity: 'Mise à Jour de Parité en 0.1s',
        highlightGoogleAds: 'Liens Gratuits Google Hotel Ads',
        highlightSaveMargins: 'Économisez 15 à 25% de Marge OTA',
        searchPlaceholder: 'Rechercher un moteur de réservation (ex. D-EDGE, Avvio, Roiback)...',
        directParity: 'Parité Directe',
        connectBtn: 'Connecter le Moteur',
        modalTitle: 'Connecter le Moteur de Réservation',
        activateBtn: 'Activer via Zleeper',
      },
      metasearch: {
        badge: 'Connectivité Métamoteurs Directe',
        title: 'Canaux Métamoteurs : Captez les Voyageurs à Forte Intention',
        subtitle: 'Rivalisez directement avec les OTAs sur Google Hotel Ads, TripAdvisor, Trivago, Kayak et Skyscanner sans intermédiaire.',
        highlightGoogleFree: 'Liens de Réservation Gratuits Google',
        highlightLiveBidding: 'Enchères Directes en Temps Réel',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% de Déperdition d’Intermédiation',
        searchPlaceholder: 'Rechercher des canaux métamoteurs...',
        directBidding: 'Enchères Directes',
        connectBtn: 'Connecter le Métamoteur',
      },
      gds: {
        badge: 'Switch GDS & Agences d’Affaires',
        title: 'Systèmes de Distribution Globale (GDS) & Canaux Entreprises',
        subtitle: 'Accédez à plus de 600 000 agences de voyages d’affaires et TMCs via Amadeus, Sabre et Travelport.',
        highlightAgents: '+600K Agents de Voyages d’Affaires',
        highlightConsortiums: 'TMCs & Consortiums Mondiaux',
        highlightAmadeusSabre: 'Amadeus, Sabre & Travelport',
        highlightCorporateRevenue: 'Réservations Entreprises à Fort ADR',
        searchPlaceholder: 'Rechercher des passerelles GDS (SynXis, Pegasus, Amadeus)...',
        connectAllBtn: 'Connecter les Passerelles GDS',
        connectBtn: 'Activer sur Zleeper',
      },
    },
  },
  de: {
    nav: {
      connectivities: 'Konnektivität',
      features: 'Funktionen',
      demo: 'Demo',
      caseStudies: 'Fallstudien',
      pricing: 'Preise',
      faq: 'FAQ',
      login: 'Anmelden',
      freeTrial: 'Kostenlos Starten',
      signUp: 'Registrieren',
    },
    hero: {
      badge: 'Next-Gen Hospitality OS',
      titleLine1: 'All-in-One Channel Manager & Rezeptionssystem.',
      titleLine2: 'Verwalten Sie Ihre Unterkunft mit Leichtigkeit.',
      subheading: 'Synchronisieren Sie über 300 Kanäle sofort ohne Doppelbuchungen.',
      startTrial: 'Kostenlos Starten',
      bookDemo: 'Demo Buchen',
      noCard: 'Keine Kreditkarte erforderlich • Einrichten in < 10 Min.',
      rating: 'Bewertet mit 4.9/5 auf Capterra & G2',
      trustedBy: 'Vertraut von über 2.500 Unterkünften weltweit',
    },
    migration: {
      dataMigration: 'Kostenlose 1-zu-1 Datenmigration',
      liveSupport: '24/7 Live-Experten-Support',
      setupTime: 'Einrichtung in < 24 Std.',
    },
    features: {
      badge: 'All-in-One Plattform',
      title: 'Eine Plattform. Volle Kontrolle.',
      subtitle: 'Leistungsstarke Module für den Erfolg Ihrer Unterkunft.',
      syncBadge: '🛡️ Verhindert Überbuchungen & spart 10+ Std/Woche',
      syncTitle: 'Sofortige 2-Wege Kanal-Synchronisation',
      syncDesc: 'Synchronisieren Sie über 300 OTAs in Echtzeit ohne Überbuchungsrisiko.',
      pmsBadge: '⚡ Verkürzt den Check-in um 50%',
      pmsTitle: 'Intuitiver Rezeptions- & Belegungsplan',
      pmsDesc: 'Verwalten Sie Gäste-Check-ins, Verfügbarkeiten und Reservierungen in einem Kalender.',
      rateBadge: '📈 Kanal-Aufschläge & Ratenpläne',
      rateTitle: 'Flexibler Preis- & Aufschlagsmanager',
      rateDesc: 'Legen Sie Raten, Kanal-Aufschläge und Mindestaufenthalte fest.',
      analyticsBadge: '🎯 Optimieren Sie Ihre erfolgreichsten Kanäle',
      analyticsTitle: 'Echtzeit-Business-Intelligence',
      analyticsDesc: 'Behalten Sie den Überblick über Umsätze, Auslastung und Performance.',
      directBadge: '💰 100% des Umsatzes behalten—0% Provision',
      directTitle: 'Provisionsfreie Direktbuchungen',
      directDesc: 'Verwandeln Sie Website-Besucher direkt in zahlende Gäste.',
    },
    pricing: {
      badge: 'Einfache Preise',
      title: 'Ein Preis pro Zimmer. Alles inklusive.',
      subtitle: 'Kostenlos starten. Danach ein kleiner Monatspreis pro Zimmer, ohne Einrichtungsgebühr, ohne Provision auf Ihre Reservierungen und ohne Vertragsbindung.',
      calculatorTitle: 'Berechnen Sie Ihre monatlichen Kosten',
      hotelsTitle: 'Hotel / Motel',
      hotelsDesc: 'Für Hotels, Motels, Pensionen und Gästehäuser mit Rezeption',
      vrTitle: 'Villa',
      vrDesc: 'Für Villen, Apartments und Ferienhäuser, von einer Einheit bis zu vielen',
      startTrial: 'Kostenlos Starten',
      mostPopular: 'Beliebtestes Paket',
    },
    faq: {
      badge: 'Hilfe & Antworten',
      title: 'Häufig Gestellte Fragen',
      subtitle: 'Alles, was Sie über den Wechsel zu Zleeper wissen müssen.',
      placeholder: 'Fragen filtern...',
    },
    caseStudies: {
      badge: 'Nachgewiesene Erfolge',
      title: 'Echte Ergebnisse für Echte Unterkünfte',
      subtitle: 'Erfahren Sie, wie Hoteliers weltweit ihren Umsatz steigern.',
      beforeLabel: 'Vor Zleeper',
      afterLabel: 'Mit Zleeper',
    },
    testimonials: {
      badge: 'Partner-Erfahrungen',
      title: 'Was Unsere Partner Sagen',
      subtitle: 'Echte Ergebnisse von Unterkunftsmanagern weltweit.',
      reviews: [
        {
          quote: 'Die 2-Wege-Synchronisation ist unglaublich schnell. Keine Doppelbuchungen mehr auf Booking.com und Airbnb!',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
          name: 'Sarah Jenkins',
          tag: 'Boutique Hotel Managerin, UK',
        },
        {
          quote: 'Die provisionsfreie Buchungsmaschine hat unseren Direktbuchungsanteil innerhalb von zwei Monaten um 35 % gesteigert.',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
          name: 'Marco Bianchi',
          tag: 'Villa-Resort-Inhaber, Italien',
        },
        {
          quote: 'Der Kundensupport ist herausragend. Die Datenmigration war in wenigen Stunden abgeschlossen.',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80',
          name: 'Katrin Weber',
          tag: 'Aparthotel-Betreiberin, Deutschland',
        },
      ],
    },
    footer: {
      tagline: 'Das All-in-One Rezeptions- & Channel-Manager-System der nächsten Generation.',
      modules: 'Module',
      company: 'Unternehmen',
      contact: 'Kontakt',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). Alle Rechte vorbehalten.',
    },
    demoRequest: {
      badge: 'Personalisierte Führung',
      title: 'Personalisierte Demo Anfordern',
      subtitle: 'Erleben Sie, wie Zleeper Ihre Abläufe optimieren kann.',
      fullName: 'Vollständiger Name',
      email: 'E-Mail-Adresse',
      phone: 'Telefonnummer / WhatsApp',
      location: 'Standort der Unterkunft (Stadt, Land)',
      propertyType: 'Unterkunftstyp',
      message: 'Nachricht / Besondere Anforderungen',
      submitBtn: 'Kostenlos Starten',
      submitting: 'Wird gesendet...',
      sentTitle: 'Demo-Anfrage Gesendet!',
      sentText: 'Vielen Dank! Ihre Anfrage wurde an sales@zleeperglobal.com gesendet. Unser Team wird sich so schnell wie möglich bei Ihnen melden.',
    },
    trialModal: {
      title: 'Starten Sie Ihre 14-Tage-Testversion',
      subtitle: 'Sofortiger Zugriff. Keine Einrichtungsgebühr.',
      propertyName: 'Name der Unterkunft / des Hotels',
      location: 'Standort (Stadt & Land)',
      email: 'Geschäftliche E-Mail-Adresse',
      phone: 'Telefon / WhatsApp',
      rooms: 'Anzahl der Zimmer / Einheiten',
      submitBtn: 'Kostenlose Testversion Anfordern',
    },
    connectivity: {
      ota: {
        badge: 'Über 300 OTAs & Vertriebskanäle Angebunden',
        title: 'Echtzeit-2-Wege-Synchronisation mit Allen Führenden Buchungskanälen & Bettenbanken',
        searchPlaceholder: '170+ OTAs durchsuchen (z.B. Booking.com, Agoda, Airbnb, Expedia)...',
        browseAllBtn: 'Alle Kanäle Durchsuchen (170+)',
        clear: 'Löschen',
        statDirect: '170+ Direkte OTA-Verbindungen',
        statSpeed: 'Sofortiges 0,1s 2-Wege-Update',
        statGuaranteed: 'Garantie Gegen Doppelbuchungen',
        foundCount: 'Unterstützte Kanäle Gefunden',
        viewFullCatalog: 'Vollständigen Kanalkatalog anzeigen →',
        connectBtn: 'Verbinden',
        modalTitle: 'Unterstützte OTAs & Buchungskanäle',
        modalSubtitle: 'Direkte 2-Wege-Synchronisation von Preisen, Verfügbarkeiten und Reservierungen weltweit.',
        modalSearchPlaceholder: 'Nach OTA-Namen oder Kanal filtern...',
        showingCount: '{count} von {total} verbundenen Kanälen angezeigt',
        connectAllBtn: 'Kanäle über Zleeper Verbinden',
        closeBtn: 'Schließen',
        noChannelsFound: 'Keine passenden Kanäle gefunden für',
        customApiNote: 'Zleeper unterstützt individuelle iCal-Feeds oder direkte REST-APIs.',
      },
      wholesaler: {
        badge: '100+ Großhändler, Bettenbanken & DMCs',
        title: 'Direktverträge mit Globalen Bettenbanken, DMCs & Reiseveranstaltern',
        subtitle: 'Erweitern Sie Ihre Reichweite über Standard-OTAs hinaus. Vertreiben Sie statische und dynamische Raten an Flight Centre, Hotelbeds, dnata, TBO Holidays, Luxury Escapes.',
        searchPlaceholder: '100+ Großhändler & DMCs durchsuchen...',
        browseAllBtn: 'Alle Großhändler Anzeigen (100+)',
        foundCount: 'Großhändler & DMCs Gefunden',
        viewFullCatalog: 'Vollständigen Großhändler-Katalog anzeigen →',
        connectBtn: 'Verbinden',
        modalTitle: 'Verbundene Großhändler, Bettenbanken & DMCs',
        modalSubtitle: 'Vertrieb von Vertrags-, FIT- und Gruppenraten mit sofortigem 2-Wege-Zimmermatching.',
        connectPartnerBtn: '{name} über Zleeper Verbinden',
        connectAllBtn: 'Großhändler über Zleeper Verbinden',
      },
      bookingEngine: {
        badge: 'Direktumsatz Maximieren',
        title: 'Provisionsfreie Direktbuchungsmaschine',
        subtitle: 'Generieren Sie provisionsfreie Buchungen direkt auf Ihr Konto durch blitzschnelle 2-Wege-Synchronisation.',
        highlightZeroCommission: '0% Provision auf Direktbuchungen',
        highlightInstantParity: '0,1s Sofortige Ratenparität',
        highlightGoogleAds: 'Kostenlose Google Hotel Ads Links',
        highlightSaveMargins: '15–25% OTA-Margen Einsparen',
        searchPlaceholder: 'Buchungsmaschinen durchsuchen (z.B. D-EDGE, Avvio, Roiback)...',
        directParity: 'Direkte Parität',
        connectBtn: 'Engine Verbinden',
        modalTitle: 'Buchungsmaschine Verbinden',
        activateBtn: 'Über Zleeper Aktivieren',
      },
      metasearch: {
        badge: 'Direkte Metasuchmaschinen-Anbindung',
        title: 'Metasuchkanäle: Gewinnen Sie Bucher mit Hoher Kaufabsicht',
        subtitle: 'Konkurrieren Sie direkt mit OTAs auf Google Hotel Ads, TripAdvisor, Trivago, Kayak und Skyscanner ohne Zwischenhändler.',
        highlightGoogleFree: 'Kostenlose Google-Buchungslinks',
        highlightLiveBidding: 'Echtzeit-Direktgebote',
        highlightTripAdvisor: 'TripAdvisor Instant Booking',
        highlightZeroMiddleman: '0% Zwischenhändler-Verlust',
        searchPlaceholder: 'Metasuchkanäle durchsuchen...',
        directBidding: 'Direktgebote',
        connectBtn: 'Metasuche Verbinden',
      },
      gds: {
        badge: 'GDS & Firmenreisebüro-Gateways',
        title: 'Global Distribution Systems (GDS) & Firmen-Gateways',
        subtitle: 'Erreichen Sie über 600.000 Geschäftsreisebüros und TMCs weltweit über Amadeus, Sabre und Travelport.',
        highlightAgents: '600K+ Firmenreisebüros',
        highlightConsortiums: 'Globale TMCs & Konsortien',
        highlightAmadeusSabre: 'Amadeus, Sabre & Travelport',
        highlightCorporateRevenue: 'Geschäftsbuchungen mit Hoher ADR',
        searchPlaceholder: 'GDS-Gateways durchsuchen (SynXis, Pegasus, Amadeus, Sabre)...',
        connectAllBtn: 'GDS-Gateways Verbinden',
        connectBtn: 'Auf Zleeper Aktivieren',
      },
    },
  },
  ja: {
    nav: {
      connectivities: '連携機能',
      features: '機能',
      demo: 'デモ',
      caseStudies: '導入事例',
      pricing: '料金',
      faq: 'よくある質問',
      login: 'ログイン',
      freeTrial: '無料で始める',
      signUp: '新規登録',
    },
    hero: {
      badge: '次世代ホスピタリティOS',
      titleLine1: 'オールインワン サイトコントローラー & フロントオフィス',
      titleLine2: '施設運営を圧倒的にスマートに。',
      subheading: '300以上のチャネルを即座に同期し、オーバーブッキングをゼロに。',
      startTrial: '無料で始める',
      bookDemo: 'デモを予約する',
      noCard: 'クレジットカード不要 • 10分以内に設定完了',
      rating: 'Capterra & G2 で 4.9/5 の高評価',
      trustedBy: '世界2,500以上の施設で導入',
    },
    migration: {
      dataMigration: '無料の1対1データ移行と設定サポート',
      liveSupport: '24時間365日のライブサポート',
      setupTime: '24時間以内に導入完了',
    },
    features: {
      badge: 'オールインワン・プラットフォーム',
      title: 'ひとつのシステムで全施設を完全管理。',
      subtitle: '小規模な民宿から大型ホテルまで規模に合わせて拡張可能な強力機能。',
      syncBadge: '🛡️ オーバーブッキングを防止＆週10時間以上の作業を短縮',
      syncTitle: 'リアルタイム2方向チャネル同期',
      syncDesc: '300以上のOTAと即座に同期。二重予約の心配から完全に解放されます。',
      pmsBadge: '⚡ チェックイン時間を50%短縮',
      pmsTitle: '直感的なフロントデスク管理（PMS）',
      pmsDesc: 'カレンダー画面からチェックイン、部屋割り、即時予約をスムーズに運用。',
      rateBadge: '📈 料金設定＆売上最適化',
      rateTitle: 'フレキシブルな料金・マークアップ管理',
      rateDesc: 'サイトごとの価格設定や最低宿泊日数ルールをまとめて一括設定。',
      analyticsBadge: '🎯 最も成果の出ているチャネルを最適化',
      analyticsTitle: 'ビジネスインテリジェンス分析',
      analyticsDesc: '稼働率、売上高、RevPARなどの指標をリアルタイムで視覚化。',
      directBadge: '💰 手数料ゼロで売上を100%保持',
      directTitle: '自社直販ブッキングエンジン',
      directDesc: '自社サイトからの予約を増やし、OTAへの高額な手数料をゼロに。',
    },
    pricing: {
      badge: 'シンプルな料金',
      title: '1室ごとの料金で、すべて込み。',
      subtitle: '無料で始められます。その後は1室あたりの手ごろな月額だけ。初期費用なし、予約手数料なし、契約期間の縛りなし。',
      calculatorTitle: '月額料金のシミュレーション',
      hotelsTitle: 'ホテル / モーテル',
      hotelsDesc: 'フロント業務のあるホテル、モーテル、ゲストハウス、民宿に',
      vrTitle: 'ヴィラ',
      vrDesc: 'ヴィラ、アパートメント、別荘に。1棟から複数棟まで',
      startTrial: '無料で始める',
      mostPopular: '一番人気',
    },
    faq: {
      badge: 'ヘルプ＆回答',
      title: 'よくある質問',
      subtitle: 'Zleeperへの移行についてよく寄せられる質問にお答えします。',
      placeholder: '質問を検索 (例: 設定, 決済, 同期)...',
    },
    caseStudies: {
      badge: '導入成果',
      title: '実際の施設での劇的な改善事例',
      subtitle: '世界中の宿泊施設がどのように売上を伸ばしているかご覧ください。',
      beforeLabel: '導入前',
      afterLabel: '導入後',
    },
    testimonials: {
      badge: 'パートナーの声',
      title: '導入施設様からの評価',
      subtitle: '世界中の施設オーナー様からのリアルな実績と声。',
    },
    footer: {
      tagline: '次世代の宿泊施設オーナー向けオールインワン管理システム。',
      modules: '機能モジュール',
      company: '運営会社',
      contact: 'お問い合わせ',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). 無断転載を禁じます。',
    },
    demoRequest: {
      badge: '個別ガイドツアー',
      title: '個別デモをリクエスト',
      subtitle: 'Zleeperが宿泊施設の業務をどのように革新するかをご体感ください。',
      fullName: 'お名前',
      email: 'メールアドレス',
      phone: '電話番号 / WhatsApp',
      location: '施設の所在地（都市・国）',
      propertyType: '施設タイプ',
      message: 'ご要望・メッセージ',
      submitBtn: '無料で始める',
      submitting: '送信中...',
      sentTitle: 'デモの申し込みが完了しました！',
      sentText: 'ありがとうございます。ご案内担当者よりできるだけ早くご連絡いたします。',
    },
    trialModal: {
      title: '14日間無料体験を始める',
      subtitle: '即時アクセス。初期費用ゼロ。',
      propertyName: '施設名 / ホテル名',
      location: '所在地（都市・国）',
      email: '勤務先メールアドレス',
      phone: '電話番号 / WhatsApp',
      rooms: '部屋数 / ユニット数',
      submitBtn: '無料体験を申し込む',
    },
    connectivity: {
      ota: {
        badge: '300以上のOTA＆販売チャネルと連携',
        title: '主要な全OTA・ベッドバンクとリアルタイム2方向同期',
        searchPlaceholder: '170以上のOTAを検索（Booking.com、Agoda、Airbnb、楽天トラベル、一休など）...',
        browseAllBtn: '全チャネル一覧（170以上）',
        clear: 'クリア',
        statDirect: '170+ OTA直接連携',
        statSpeed: '0.1秒の超高速双方向同期',
        statGuaranteed: 'ダブルブッキング完全防止保証',
        foundCount: '対応チャネルが見つかりました',
        viewFullCatalog: '全チャネルカタログを見る →',
        connectBtn: '連携する',
        modalTitle: '対応OTA＆予約チャネル一覧',
        modalSubtitle: '世界中の料金、空室状況、予約情報をリアルタイムに双方向同期。',
        modalSearchPlaceholder: 'OTA名またはチャネル名で絞り込み...',
        showingCount: '{total} 件中 {count} 件の接続チャネルを表示中',
        connectAllBtn: 'Zleeperでチャネルを連携',
        closeBtn: '閉じる',
        noChannelsFound: '一致するチャネルが見つかりませんでした：',
        customApiNote: 'ZleeperはカスタムiCalやダイレクトREST API連携にも対応しています。',
      },
      wholesaler: {
        badge: '100社以上のホールセラー・ベッドバンク・DMCと提携',
        title: 'グローバルベッドバンク＆インバウンドDMCと直接契約',
        subtitle: '一般OTAにとどまらず、Flight Centre、Hotelbeds、dnata、TBO Holidays、Luxury Escapes等へ直接料金配信。',
        searchPlaceholder: '100社以上の卸売・DMCを検索（Hotelbeds、Flight Centreなど）...',
        browseAllBtn: '全ホールセラーを見る（100社以上）',
        foundCount: '件の提携パートナーが見つかりました',
        viewFullCatalog: '全卸売カタログを見る →',
        connectBtn: '連携する',
        modalTitle: '提携ホールセラー・ベッドバンク・DMC一覧',
        modalSubtitle: '契約レート、FIT、団体向け料金を部屋割りと即時2方向マッピング。',
        connectPartnerBtn: '{name} をZleeperで連携',
        connectAllBtn: 'ホールセラーをZleeperで連携',
      },
      bookingEngine: {
        badge: '自社直販売上を最大化',
        title: '手数料ゼロの自社予約ブッキングエンジン連携',
        subtitle: '中間手数料をゼロにして利益を直接手元に。高速2方向同期で公式サイトの予約を最大化します。',
        highlightZeroCommission: '自社直販手数料 0%',
        highlightInstantParity: '0.1秒の即時料金パリティ更新',
        highlightGoogleAds: 'Googleホテル広告 無料予約リンク',
        highlightSaveMargins: 'OTA手数料 15〜25% を削減',
        searchPlaceholder: 'ブッキングエンジンを検索（D-EDGE、Avvio、Roibackなど）...',
        directParity: '直接パリティ',
        connectBtn: 'エンジンを連携',
        modalTitle: '自社予約エンジンと連携',
        activateBtn: 'Zleeperで有効化',
      },
      metasearch: {
        badge: 'メタサーチ直接連携',
        title: 'メタサーチチャネル：購買意欲の高いユーザーを直接獲得',
        subtitle: 'Google Hotel Ads、TripAdvisor、Trivago、Kayak、Skyscannerに公式料金を直接掲載し、OTAと競合優位に。',
        highlightGoogleFree: 'Google無料予約リンク',
        highlightLiveBidding: 'リアルタイム直接入札',
        highlightTripAdvisor: 'TripAdvisorインスタント予約',
        highlightZeroMiddleman: '中間マージン流出 0%',
        searchPlaceholder: 'メタサーチチャネルを検索（Google、TripAdvisorなど）...',
        directBidding: '直接入札',
        connectBtn: 'メタサーチを連携',
      },
      gds: {
        badge: 'GDS＆法人向けスイッチ',
        title: '国際航空・法人予約システム（GDS）連携',
        subtitle: '世界60万社以上の法人旅行代理店やTMCにアクセス。Amadeus、Sabre、Travelportとシームレスに接続。',
        highlightAgents: '60万以上の法人旅行代理店',
        highlightConsortiums: 'グローバルTMC・コンソーシアム',
        highlightAmadeusSabre: 'Amadeus、Sabre、Travelport',
        highlightCorporateRevenue: '高ADRの法人ビジネス予約',
        searchPlaceholder: 'GDSスイッチを検索（SynXis、Pegasus、Amadeus、Sabre）...',
        connectAllBtn: 'GDSゲートウェイを連携',
        connectBtn: 'Zleeperで有効化',
      },
    },
  },
  'zh-CN': {
    nav: {
      connectivities: '渠道直连',
      features: '功能模块',
      demo: '演示',
      caseStudies: '成功案例',
      pricing: '价格',
      faq: '常见问题',
      login: '登录',
      freeTrial: '免费开始 🚀',
      signUp: '注册',
    },
    hero: {
      badge: '✨ 现代且无忧的酒店运营系统',
      titleLine1: '彻底告别超售烦恼！',
      titleLine2: '自动化渠道管理与前台系统，让酒店与民宿管理更轻松。',
      subheading: '实时双向同步 300+ 预订渠道（Booking.com、Agoda、Airbnb）。每周节省超 10 小时人力，拒绝重复预订，确保房态精准无误！',
      startTrial: '免费开始 🚀',
      bookDemo: '预约免费演示与咨询 ☕',
      noCard: '无需信用卡 • 10 分钟内即可配置上线',
      rating: 'Capterra & G2 权威评分 4.9/5 ⭐',
      trustedBy: '超过 2,500 家酒店、别墅和民宿老板的共同选择',
    },
    migration: {
      dataMigration: '免费 1 对 1 数据迁移，包教包会',
      liveSupport: '24/7 全天候技术支持',
      setupTime: '24 小时内极速上线',
    },
    features: {
      badge: '一站式解决方案 ✨',
      title: '统一系统。业绩飙升，管理无忧。',
      subtitle: '智能模块让您的酒店、别墅或民宿实现全自动化运营，告别繁琐日常。',
      syncBadge: '🛡️ 拦截超售，每周省下 10+ 小时',
      syncTitle: '实时双向同步',
      syncDesc: '告别手动登录几十个后台的痛苦。Zleeper 极速自动将房态和价格更新至 300 多个 OTA 平台，只需几秒钟。',
      pmsBadge: '⚡ 办理入住提速 2 倍，操作更丝滑',
      pmsTitle: '极简前台与主日历',
      pmsDesc: '在清晰直观的界面中，集中管理访客登记、极速入住/退房、脏房/净房状态和预订日历。',
      rateBadge: '📈 轻松玩转价格策略与利润加成',
      rateTitle: '灵活的房价与加价管理',
      rateDesc: '只需点击几下，即可设置基础房价、各渠道自动加价、最低入住晚数以及旺季促销价。',
      analyticsBadge: '🎯 实时掌握营收与利润数据',
      analyticsTitle: '清晰精准的业务报表',
      analyticsDesc: '实时追踪您的营收数据、入住率 (Occupancy)、平均客房收益 (RevPAR) 以及各 OTA 平台的直观表现。',
      directBadge: '💰 0 佣金直销，利润 100% 独享',
      directTitle: '零佣金直接预订引擎',
      directDesc: '使用流畅且支持手机/电脑双端的官方直销预订引擎，将网站访客直接转化为真实订单。',
    },
    pricing: {
      badge: '简单定价',
      title: '按房间计价，全部包含。',
      subtitle: '免费开始。之后每间房每月只需一笔小费用，无开通费、不抽预订佣金、无合约。',
      calculatorTitle: '估算您的月度费用',
      hotelsTitle: '酒店 / 汽车旅馆',
      hotelsDesc: '适合有前台运营的酒店、汽车旅馆、客栈和民宿',
      vrTitle: '别墅',
      vrDesc: '适合别墅、公寓和度假屋，一套到多套都可以',
      startTrial: '立即免费开始',
      mostPopular: '最受欢迎',
      hotelCardBadge: '酒店、汽车旅馆和客栈',
      vrCardBadge: '别墅和度假租赁',
      perRoomMo: '/ 月（1–3 间）',
      perUnitMo: '/ 月（1–2 套）',
      hotelMinMax: '每增加 1 间 +$5/月',
      vrMin: '每增加 1 套 +$6/月',
      estSavings: '预计每月节省成本',
      coreFeaturesHeader: '全部包含，没有附加费：',
      coreFeatures: [
        { title: '所有渠道，一个日历', desc: 'Booking.com、Agoda、Airbnb、Traveloka 等 300 多个渠道双向同步' },
        { title: '不再重复预订', desc: '一个渠道来了预订，其他所有渠道立即关房' },
        { title: '前台更轻松', desc: '散客、入住、退房和锁房都在一个日历里' },
        { title: '您自己的 Booking engine', desc: '在您的网站直接接受预订，0 佣金' },
        { title: '看清您的利润', desc: '按渠道看收入，还有支出和每月利润' },
        { title: 'Zleepi AI 助手', desc: '用您的语言提问：设价格、锁房、出主意。含每日使用额度' },
        { title: 'Autopilot 智能定价', desc: '房价随需求调整，始终在您设定的范围内' },
        { title: '免费协助开通，用户数不限', desc: '我们和您一起完成设置。全团队可用，无合约' },
      ],
    },
    faq: {
      badge: '常见问题解答 💡',
      title: '大家都在问什么？',
      subtitle: '决定切换至 Zleeper 前，您需要了解的所有答案。',
      placeholder: '在此输入您的问题（例如：设置、支付、同步）...',
      items: [
        {
          question: '设置系统并准备上线需要多长时间？',
          answer: '极其迅速！几乎所有物业都能在不到 24 小时内上线。我们的专家团队将免费为您处理所有历史数据的导入，无任何额外费用。',
        },
        {
          question: '房态和价格同步到 OTA (Agoda, Booking, Airbnb) 有多快？',
          answer: '闪电般的速度！我们采用自动化 2 向 XML/API 连接。一旦 Booking.com 或 Airbnb 有新订单，其他 OTA 上的库存将在 30 秒内自动更新。',
        },
        {
          question: '我可以使用自己的本地支付网关吗？',
          answer: '当然可以！Zleeper 已与 Midtrans、Xendit、Stripe、PayPal 及 20 多种主流支付网关无缝集成。直销预订的房款将直接汇入您自己的银行账户。',
        },
        {
          question: '我能获得怎样的技术与客户支持？',
          answer: '所有套餐均包含 24/7 在线客服与 WhatsApp 支持。酒店与别墅企业版套餐更可享受专属客户经理服务，随时协助您的日常运营！',
        },
        {
          question: '是否需要签订长期绑定合同？',
          answer: '绝对没有繁琐的合同！Zleeper 采用按月订阅模式，极为灵活。您可以随时更改套餐或取消订阅，无任何违约金。',
        },
        {
          question: 'Zleeper 会从每笔订单中抽取佣金吗？',
          answer: '绝对不会！我们坚信 SaaS 定价应公平透明。您只需按房间数支付固定的月度订阅费，100% 的预订收入均归您个人所有。',
        },
      ],
    },
    caseStudies: {
      badge: '成功案例 📈',
      title: 'Zleeper 合作伙伴的真实成果',
      subtitle: '看看酒店和别墅老板们在使用 Zleeper 后，如何实现业绩暴涨并享受轻松工作。',
      beforeLabel: '使用 Zleeper 前',
      afterLabel: '使用 Zleeper 后 🚀',
      unitsLabel: '客房/套',
      items: [
        {
          id: 'grand-vista',
          propertyName: 'Grand Vista Resort & Spa',
          type: '精品度假村',
          location: '印度尼西亚，巴厘岛',
          units: 42,
          heroStat: '+48%',
          statLabel: '直销预订增长率',
          quote: '切换到 Zleeper 后，我们的前台团队每周节省了 15 个多小时，直销订单比例直接翻倍。',
          author: 'Ananda Putra',
          role: '运营总监',
          before: '使用老旧的桌面 PMS，手动管理 3 个不同的后台，旺季时经常出现超售。',
          after: '使用 Zleeper 的统一主日历，12 个 OTA 渠道实现全自动双向同步，并无缝集成直销预订引擎。',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'alpine-chalets',
          propertyName: 'Alpine Heights Luxury Chalets',
          type: '度假木屋群',
          location: '瑞士，采尔马特',
          units: 18,
          heroStat: '0',
          statLabel: '18 个月内超售记录',
          quote: '渠道同步速度快得令人难以置信。我们将 Airbnb、Vrbo 和 Booking.com 无缝连接，毫无卡顿。',
          author: 'Elena Fischer',
          role: '运营总监',
          before: '依靠电子表格管理预订，长达 45 分钟的同步延迟导致重复预订频发。',
          after: '所有渠道 API 同步小于 30 秒，自动发送客户消息，客房清洁排期井然有序。',
          image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
        },
        {
          id: 'urban-boutique',
          propertyName: 'Urban Stay Collection',
          type: '城市精品酒店',
          location: '西班牙，巴塞罗那',
          units: 28,
          heroStat: '+22.4%',
          statLabel: 'RevPAR 增长',
          quote: '仅凭 Zleeper 的动态定价功能，我们在第一季度就收回了相当于订阅费 10 倍的成本。',
          author: 'Mateo Rossi',
          role: '收益经理',
          before: '每日房价固定僵化，每周手动更新一次价格，费时费力。',
          after: '基于入住率的自动动态定价，根据市场需求瞬间调整所有 OTA 价格，收益最大化。',
          image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        },
      ],
    },
    testimonials: {
      badge: '合作伙伴说 💬',
      title: '物业老板们眼中的 Zleeper',
      subtitle: '来自全球物业管理者的真实心声。',
    },
    footer: {
      tagline: '一站式酒店管理系统，专为渴望轻松增长、告别内耗的物业老板打造。',
      modules: '功能模块',
      company: '关于我们',
      contact: '联系合作',
      rights: '© 2026 Zleeper Global (ABN 61 643 159 884). 保留所有权利。',
    },
    demoRequest: {
      badge: '轻松看演示 ☕',
      title: '预约免费系统演示',
      subtitle: '亲自见证 Zleeper 如何化繁为简，优化您物业的日常运营。',
      fullName: '全名',
      email: '电子邮箱',
      phone: '电话号码 / WhatsApp / 微信',
      location: '物业所在地（城市、国家）',
      propertyType: '物业类型',
      message: '附加留言 / 备注',
      submitBtn: '立即发送演示申请 🚀',
      submitting: '正在发送申请...',
      sentTitle: '演示申请发送成功！ 🎉',
      sentText: '非常感谢！您的演示申请已成功发送至 sales@zleeperglobal.com。我们的团队将尽快通过 WhatsApp / 微信 / 邮件与您联系，安排轻松的演示之旅。',
    },
    trialModal: {
      title: '开启 14 天免费试用',
      subtitle: '即刻访问系统。无需任何注册费用。',
      propertyName: '物业 / 酒店名称',
      location: '所在地（城市与国家）',
      email: '工作邮箱',
      phone: '电话号码 / 微信 / WhatsApp',
      rooms: '客房 / 房源总数',
      submitBtn: '申请免费试用',
    },
    connectivity: {
      ota: {
        badge: '直连 300+ 全球 OTA 及分销网络',
        title: '实时双向同步至全球各大预订渠道与床位银行',
        searchPlaceholder: '搜索 170+ OTA 渠道（如 Booking.com、Agoda、Airbnb、携程 Trip.com、美团等）...',
        browseAllBtn: '浏览全部渠道 (170+)',
        clear: '清空',
        statDirect: '170+ OTA 官方直连',
        statSpeed: '0.1秒 极速双向同步',
        statGuaranteed: '零超售双重保障承诺',
        foundCount: '个支持的渠道已找到',
        viewFullCatalog: '查看完整分销渠道列表 →',
        connectBtn: '立即直连',
        modalTitle: '支持的 OTA 及在线预订渠道',
        modalSubtitle: '直连同步房价、实时房态与预订订单，覆盖亚太、澳洲、欧美及全球各大主要市场。',
        modalSearchPlaceholder: '按渠道名称或平台过滤...',
        showingCount: '正在显示 {count} / {total} 个已直连渠道',
        connectAllBtn: '通过 Zleeper 直连渠道',
        closeBtn: '关闭',
        noChannelsFound: '未找到匹配的渠道：',
        customApiNote: 'Zleeper 支持自定义 iCal 日历流或专属 REST API 直连接口。欢迎联系我们进行定制对接。',
      },
      wholesaler: {
        badge: '100+ 批发商、床位银行与 DMC 深度合作',
        title: '直接签约全球床位银行、地接 DMC 与大型包销商',
        subtitle: '打破单一零售 OTA 局限。向 Flight Centre、Hotelbeds、dnata、TBO Holidays、Luxury Escapes 等全球采购巨头直接分发包价、动态及私有协议房价。',
        searchPlaceholder: '搜索 100+ 批发商与 DMC（如 Hotelbeds、Flight Centre、AOT、dnata）...',
        browseAllBtn: '浏览全部批发商 (100+)',
        foundCount: '个批发商与 DMC 合作伙伴已找到',
        viewFullCatalog: '查看完整批发商名录 →',
        connectBtn: '立即对接',
        modalTitle: '已对接批发商、床位银行与 DMC',
        modalSubtitle: '分发合同价、FIT 散客价、团队价及动态底价，实现即时双向房型映射。',
        connectPartnerBtn: '通过 Zleeper 对接 {name}',
        connectAllBtn: '通过 Zleeper 对接批发商',
      },
      bookingEngine: {
        badge: '直销收益最大化',
        title: '官方独立预订引擎（Booking Engine）零佣金直销',
        subtitle: '告别高额 OTA 佣金提点，将直客利润 100% 收入囊中。Zleeper 提供毫秒级实时房价与房态同步，无缝对接您官网的直销预订引擎。',
        highlightZeroCommission: '0% 佣金官方直销预订',
        highlightInstantParity: '0.1秒 实时房价一致性同步',
        highlightGoogleAds: 'Google Hotel Ads 免费直订链接',
        highlightSaveMargins: '节省 15–25% OTA 渠道抽佣',
        searchPlaceholder: '搜索预订引擎（如 D-EDGE、Avvio、Roiback、Allora）...',
        directParity: '直销一致性',
        connectBtn: '对接引擎',
        modalTitle: '对接官网预订引擎',
        activateBtn: '通过 Zleeper 快速激活',
      },
      metasearch: {
        badge: '比价搜索引擎直连',
        title: '元搜索引擎（Metasearch）：捕获高意向直订住客',
        subtitle: '在各大比价搜索引擎上与 OTA 平起平坐。将您的官网官方直销价直通 Google Hotel Ads、TripAdvisor、Trivago、Kayak 与 Skyscanner，零中间商抽成。',
        highlightGoogleFree: 'Google 免费预订直达链接',
        highlightLiveBidding: '实时官方出价直投',
        highlightTripAdvisor: 'TripAdvisor 即时直订',
        highlightZeroMiddleman: '0% 中间商渠道损耗',
        searchPlaceholder: '搜索比价搜索引擎渠道...',
        directBidding: '实时出价',
        connectBtn: '对接元搜索引擎',
      },
      gds: {
        badge: '企业商旅及 GDS 全球分销交换机',
        title: '全球分销系统（GDS）与企业差旅交换机',
        subtitle: '一键接入全球 600,000+ 差旅代理商、企业 TMC 及商旅联合体。通过企业级交换网无缝直连 Amadeus、Sabre、Travelport Galileo 与 Worldspan。',
        highlightAgents: '60万+ 全球企业差旅代理',
        highlightConsortiums: '全球 TMC 与商旅联合体',
        highlightAmadeusSabre: 'Amadeus、Sabre 与 Travelport',
        highlightCorporateRevenue: '高平均客单价 (ADR) 企业订单',
        searchPlaceholder: '搜索 GDS 网关（SynXis、Pegasus、Amadeus、Sabre）...',
        connectAllBtn: '连接 GDS 分销网关',
        connectBtn: '在 Zleeper 上激活',
      },
    },
  },
};

applyExtras(TRANSLATIONS);

export function getTranslation(lang: string, overrides?: Record<string, any>): Translations {
  let base: Translations;
  if (TRANSLATIONS[lang]) {
    base = TRANSLATIONS[lang];
  } else {
    const prefix = lang.split('-')[0];
    if (TRANSLATIONS[prefix]) {
      base = TRANSLATIONS[prefix];
    } else {
      base = TRANSLATIONS.en;
    }
  }

  if (!overrides || !overrides[lang]) {
    return base;
  }

  const langOverrides = overrides[lang];
  const result = JSON.parse(JSON.stringify(base));

  for (const sectionKey of Object.keys(langOverrides)) {
    if (result[sectionKey] && typeof langOverrides[sectionKey] === 'object') {
      for (const itemKey of Object.keys(langOverrides[sectionKey])) {
        if (langOverrides[sectionKey][itemKey] !== undefined) {
          if (
            typeof langOverrides[sectionKey][itemKey] === 'object' &&
            !Array.isArray(langOverrides[sectionKey][itemKey]) &&
            result[sectionKey][itemKey] &&
            typeof result[sectionKey][itemKey] === 'object'
          ) {
            result[sectionKey][itemKey] = {
              ...result[sectionKey][itemKey],
              ...langOverrides[sectionKey][itemKey],
            };
          } else {
            result[sectionKey][itemKey] = langOverrides[sectionKey][itemKey];
          }
        }
      }
    }
  }

  return result;
}

