export interface MetaChannelPartner {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  color: string;
  badge: string;
  metric: string;
  hasLogo?: boolean;
}

export const META_CHANNEL_PARTNERS: MetaChannelPartner[] = [
  {
    id: 'google-hotel-ads',
    name: 'Google',
    tagline: 'Google Hotel Ads & Free Booking Links',
    description: 'Directly show your real-time room rates on Google Search, Google Maps, and Google Travel. Capture direct, commission-free reservations from billions of daily search queries.',
    features: [
      'Google Free Booking Links (0% Commission)',
      'Google Hotel Ads (Pay-per-Stay / CPA Bidding)',
      'Real-time Price & Availability Feed Sync',
      'Direct Website Landing Page Redirection',
    ],
    icon: 'travel_explore',
    color: '#4285F4',
    badge: 'Tier 1 Metasearch',
    metric: 'Billions of Searchers',
    hasLogo: true,
  },
  {
    id: 'rainmaker-travel',
    name: 'Rainmaker.travel',
    tagline: 'Metasearch & Direct Digital Tourism Engine',
    description: 'Empowering Southern African and emerging destinations with direct metasearch distribution, Google DMO connectivity, and commission-saving digital ecosystems.',
    features: [
      'DMO & Metasearch Ecosystem Sync',
      'Direct Regional Booking Aggregation',
      'Automated Inventory & Yield Feed',
      'African Tourism Metasearch Specialist',
    ],
    icon: 'water_drop',
    color: '#0284C7',
    badge: 'Regional Metasearch',
    metric: 'Direct DMO Reach',
    hasLogo: true,
  },
  {
    id: 'tripadvisor',
    name: 'TripAdvisor',
    tagline: 'TripAdvisor Instant Booking & TripConnect',
    description: 'Tap into the world\'s largest travel review community. Showcase live rates directly on your hotel review profile with TripConnect and TripAdvisor Instant Booking.',
    features: [
      'TripConnect Cost-per-Click (CPC) Campaigns',
      'TripAdvisor Instant Booking Integration',
      'Review & Reputation Rate Aggregation',
      'Mobile App Direct Booking Feeds',
    ],
    icon: 'visibility',
    color: '#00AF87',
    badge: 'Review & Metasearch Giant',
    metric: '460M+ Monthly Visitors',
    hasLogo: true,
  },
  {
    id: 'trivago',
    name: 'Trivago',
    tagline: 'Global Hotel Price Comparison Engine',
    description: 'Compare rates across all OTAs and feature your hotel\'s direct official website rate prominently with Trivago Direct Connect and Rate Connect CPA/CPC campaigns.',
    features: [
      'Trivago Direct Connect & Rate Connect',
      'Direct "Official Hotel Site" Badge',
      'Automated Bid & Commission Optimization',
      'Global 190+ Country Reach',
    ],
    icon: 'compare_arrows',
    color: '#007FAF',
    badge: 'Price Comparison Leader',
    metric: '190+ Countries',
    hasLogo: true,
  },
];
