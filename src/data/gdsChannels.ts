export interface GDSChannelPartner {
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

export const GDS_CHANNEL_PARTNERS: GDSChannelPartner[] = [
  {
    id: 'hotelnetwork',
    name: 'HotelNetwork.com.au',
    tagline: 'Australian Corporate & Government Accommodation Gateway',
    description: 'Australia\'s dedicated corporate and government travel booking network, connecting properties to high-yield corporate accounts, defence, and institutional business travelers.',
    features: [
      'Australian Corporate & Government Direct Bookings',
      'High-Yield Long Stay & Corporate Rates',
      'Automated Consolidated Invoicing & Billback',
      'Direct PMS & Channel Manager Sync',
    ],
    icon: 'corporate_fare',
    color: '#0A2540',
    badge: 'Gov & Corporate GDS',
    metric: 'AU Corporate & Gov',
    hasLogo: true,
  },
  {
    id: 'reconline',
    name: 'Reconline',
    tagline: 'Global Travel Agency & GDS Distribution Hub',
    description: 'Direct connectivity to over 450,000 travel agents and TMCs worldwide across Sabre, Amadeus, Travelport (Galileo, Worldspan), and major European corporate networks.',
    features: [
      '4-System GDS Reach (Sabre, Amadeus, Galileo, Worldspan)',
      '450,000+ Travel Agencies & TMCs Worldwide',
      'Consortia & Corporate RFP Rate Bidding (ABC, CCRA, Radius)',
      'Automated Rate Parity & Seamless 2-Way Sync',
    ],
    icon: 'hub',
    color: '#0058bc',
    badge: 'Global GDS Switch',
    metric: '450k+ Travel Agents',
    hasLogo: true,
  },
  {
    id: 'synxis',
    name: 'SynXis (Sabre Hospitality)',
    tagline: 'Enterprise Global Central Reservation System & GDS',
    description: 'Industry-leading Central Reservation System (CRS) connecting independent hotels and chains to the Sabre Global Distribution System and international corporate travel programs.',
    features: [
      'Sabre GDS Global Representation',
      'Enterprise Central Reservation System (CRS)',
      'Global TMC & Mega-Agency Rate Loading',
      'Real-time Multi-Property Inventory Pooling',
    ],
    icon: 'dns',
    color: '#E0001B',
    badge: 'Enterprise CRS & GDS',
    metric: 'Global Sabre Network',
    hasLogo: true,
  },
  {
    id: 'the-lido-group',
    name: 'The Lido Group',
    tagline: 'Corporate Travel Management & Payment Solutions',
    description: 'Australia & New Zealand\'s leading accommodation aggregator and corporate payment provider (part of H World International / Sabre), processing enterprise business travel.',
    features: [
      'ANZ Enterprise Corporate Travel Programs',
      'Integrated Virtual Card & Automated Chargeback',
      'Consolidated Corporate Folio Management',
      'Direct 2-Way Dynamic Rate Distribution',
    ],
    icon: 'domain',
    color: '#007CBA',
    badge: 'ANZ Corporate Gateway',
    metric: 'Major Enterprise Accounts',
    hasLogo: true,
  },
];
