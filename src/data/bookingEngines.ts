export interface BookingEnginePartner {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  color: string;
  badge?: string;
  conversionRate?: string;
}

export const BOOKING_ENGINE_PARTNERS: BookingEnginePartner[] = [
  {
    id: 'avvio-access',
    name: 'Avvio Access Booking Engine',
    tagline: 'AI-Powered Direct Conversion',
    description: 'Next-gen booking engine with Allora personalization AI for maximizing website direct booking conversion rates.',
    features: ['Real-time 2-Way Sync', 'AI Personalization', 'Multi-currency & Languages', 'Dynamic Pricing'],
    icon: 'smart_toy',
    color: '#6366F1',
    badge: 'AI Direct Engine',
    conversionRate: '+28% Direct Rev',
  },
  {
    id: 'd-edge',
    name: 'D-EDGE',
    tagline: 'Global Hospitality Booking Solutions',
    description: 'Leading European & APAC direct booking engine and central reservation system with multi-property aggregation.',
    features: ['Live Rate Parity', 'Mobile-First Checkout', 'Add-on Merchandising', 'Google Hotel Ads Ready'],
    icon: 'hub',
    color: '#002B49',
    badge: 'Enterprise CRS',
    conversionRate: '+34% Bookings',
  },
  {
    id: 'grabrooms',
    name: 'Grabrooms',
    tagline: 'Rapid Mobile Direct Booking',
    description: 'Ultra-fast, lightweight direct booking widget optimized for Southeast Asian travelers and local e-wallets.',
    features: ['Instant QR & E-Wallet', 'WhatsApp Booking Sync', 'Frictionless 2-Step Flow', 'Local Currency'],
    icon: 'touch_app',
    color: '#00B14F',
    badge: 'SEA Mobile Leader',
    conversionRate: '2-Step Checkout',
  },
  {
    id: 'netroomz',
    name: 'Netroomz',
    tagline: 'Australia & NZ Direct Powerhouse',
    description: 'Proven high-converting booking engine built specifically for Australian & New Zealand hotels, resorts, and lodges.',
    features: ['Dynamic Package Builder', 'Direct Promo Codes', 'PMS Real-Time Sync', 'Zero Commission'],
    icon: 'apartment',
    color: '#0284C7',
    badge: 'ANZ Specialist',
    conversionRate: '+32% Direct Share',
  },
  {
    id: 'omnihotelier',
    name: 'Omnihotelier',
    tagline: 'Omnichannel Direct Guest Engine',
    description: 'Integrated direct booking platform tailored for boutique hotels, luxury villas, and independent hospitality brands.',
    features: ['Villa & Room Clustering', 'Upsell & Spa Add-ons', 'Interactive Floorplan', 'Custom Styling'],
    icon: 'domain',
    color: '#8B5CF6',
    badge: 'Boutique & Villa',
    conversionRate: '4.8x ROI',
  },
  {
    id: 'roiback',
    name: 'Roiback',
    tagline: 'Direct Channel Tech Specialist',
    description: 'Award-winning European direct booking engine powering higher average order value, loyalty integration, and meta-search connectivity.',
    features: ['Loyalty Club Integration', 'Meta-search Direct Bidding', 'A/B Tested Cart', 'Dynamic Packaging'],
    icon: 'trending_up',
    color: '#D97706',
    badge: 'Award-Winning BE',
    conversionRate: '+35% Direct AOV',
  },
  {
    id: 'travelanium',
    name: 'Travelanium',
    tagline: 'Smart Multi-Property Booking Tech',
    description: 'Modern, highly responsive booking engine engine offering seamless guest checkout and automated direct payment gateway sync.',
    features: ['Instant Payment Gateway', 'Multi-Language Engine', 'Live Inventory Lock', 'Google Pay & Apple Pay'],
    icon: 'travel_explore',
    color: '#0D9488',
    badge: 'Smart Engine',
    conversionRate: '99.9% Uptime',
  },
  {
    id: 'webhotelier',
    name: 'Webhotelier',
    tagline: 'High-Volume Premium Booking Engine',
    description: 'Robust Mediterranean & global booking engine processing millions in direct bookings with advanced yield management rules.',
    features: ['Advanced Yield Rules', 'Direct B2B Extranet', 'Multi-Room Group Booking', 'Flash Sales & Bundles'],
    icon: 'language',
    color: '#2563EB',
    badge: 'Global Powerhouse',
    conversionRate: 'Direct Yield Max',
  },
  {
    id: 'allora',
    name: 'Allora',
    tagline: 'Predictive Hospitality Booking AI',
    description: 'Behavioral direct booking engine utilizing machine learning algorithms to tailor room offers and maximize revenue per visitor.',
    features: ['Predictive Price Engine', 'Visitor Intent Targeting', 'Dynamic Retargeting', 'Direct Upselling'],
    icon: 'psychology',
    color: '#EC4899',
    badge: 'Predictive AI',
    conversionRate: '+24% Conversion',
  },
  {
    id: 'shr-be',
    name: 'SHR BE',
    tagline: 'Windsurfer CRS & Booking Engine',
    description: 'Industry-standard enterprise Central Reservation System and booking engine engineered for maximum direct revenue and loyalty.',
    features: ['Windsurfer CRS Sync', 'Loyalty Tier Pricing', 'Global Gateway Hub', 'Enterprise Security'],
    icon: 'dns',
    color: '#0F172A',
    badge: 'Enterprise CRS',
    conversionRate: 'Zero Disparity',
  },
];
