import React, { useState, useEffect, useMemo } from 'react';
import { ZleeperLogo } from './ZleeperLogo';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  publishDate: string; // ISO date for sorting
  category: 'Distribution & Tech' | 'Revenue & Operations' | 'Guides & Strategy';
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  tags: string[];
  featured?: boolean;
  gradient: string;
  icon: string;
  statsBadge?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'how-to-sign-up-top-5-otas-southeast-asia-australia',
    title: 'Where to List Your Property: How to Sign Up for the Top 5 OTAs in Southeast Asia & Australia',
    slug: '/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/',
    date: 'Feb 26, 2026',
    publishDate: '2026-02-26',
    category: 'Guides & Strategy',
    readTime: '8 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Distribution Architecture & Channel Growth',
    excerpt:
      'Learn where and how to list your property on Booking.com, Agoda, Airbnb, Traveloka, and Tiket. Discover direct sign-up links, APAC market data, and automation tips to avoid double bookings.',
    tags: ['Sign Up for Top 5 OTAs', 'Booking.com vs Agoda vs Airbnb', 'Traveloka & Tiket', 'Australia & SEA Corridor', '2-Way Calendar Sync'],
    featured: true,
    gradient: 'from-[#0058bc] via-[#004bb0] to-[#00d2ff]',
    icon: 'travel_explore',
    statsBadge: 'Top 5 OTAs 2026',
  },
  {
    id: 'hotel-channel-manager-vs-pms',
    title: "Hotel Channel Manager vs PMS: What's the Difference?",
    slug: '/blog/hotel-channel-manager-vs-pms/',
    date: 'Feb 23, 2026',
    publishDate: '2026-02-23',
    category: 'Distribution & Tech',
    readTime: '8 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Hotel Systems Architecture & Operations',
    excerpt:
      'Hotel channel manager vs PMS explained. Learn the difference between hotel PMS and channel management software, how they work together, and how Zleeper combines both.',
    tags: ['Channel Manager vs PMS', 'Hotel PMS Software', '2-Way Sync Engine', 'Hotel Tech Stack', 'Australia & Southeast Asia'],
    featured: false,
    gradient: 'from-[#0f172a] via-[#0058bc] to-[#00d2ff]',
    icon: 'compare_arrows',
    statsBadge: 'Systems Architecture',
  },
  {
    id: 'benefits-of-hotel-channel-manager',
    title: 'Benefits of Using a Hotel Channel Manager: How It Can Improve Hotel Operations and Revenue',
    slug: '/blog/benefits-of-hotel-channel-manager/',
    date: 'Feb 22, 2026',
    publishDate: '2026-02-22',
    category: 'Revenue & Operations',
    readTime: '9 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Revenue Management & Front Desk Operations',
    excerpt:
      'Discover the benefits of using a hotel channel manager, from reducing overbookings and saving time to managing OTAs, improving distribution and increasing hotel revenue.',
    tags: ['Benefits of Channel Manager', 'OTA Management', 'Reduce Overbooking', 'Hotel Automation', 'Australia & Southeast Asia'],
    featured: false,
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    icon: 'verified',
    statsBadge: '16 Operational Drivers',
  },
  {
    id: 'how-does-a-hotel-channel-manager-work',
    title: 'How Does a Hotel Channel Manager Work? A Complete Guide for Hotels',
    slug: '/blog/how-does-a-hotel-channel-manager-work/',
    date: 'Feb 21, 2026',
    publishDate: '2026-02-21',
    category: 'Distribution & Tech',
    readTime: '8 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Distribution Architecture & Systems Engineering',
    excerpt:
      'Learn how a hotel channel manager works, how it connects PMS and OTAs, synchronises rates and availability in real time, eliminates double bookings, and automates hotel front desk workflows.',
    tags: ['How Channel Manager Works', '2-Way Sync Engine', 'Pooled Inventory', 'Rate Parity', 'Australia & Southeast Asia'],
    featured: false,
    gradient: 'from-[#0058bc] via-cyan-600 to-[#00d2ff]',
    icon: 'device_hub',
    statsBadge: 'Technical Architecture 2026',
  },
  {
    id: 'what-is-a-hotel-channel-manager',
    title: 'What Is a Hotel Channel Manager? Complete Guide for Hotels in 2026',
    slug: '/blog/what-is-a-hotel-channel-manager/',
    date: 'Feb 10, 2026',
    publishDate: '2026-02-10',
    category: 'Distribution & Tech',
    readTime: '7 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Distribution Architecture & Connectivity',
    excerpt:
      'What is a hotel channel manager and how does it work? Discover how 2-way synchronisation connects your PMS with OTAs, prevents double bookings, and explore the crucial differences between a PMS, Channel Manager, and Booking Engine.',
    tags: ['2-Way Sync', 'PMS vs Channel Manager', 'OTA Distribution', 'Tech Stack 2026', 'Southeast Asia & Australia'],
    featured: false,
    gradient: 'from-[#0058bc] via-blue-600 to-[#00d2ff]',
    icon: 'hub',
    statsBadge: 'Complete 2026 Standard',
  },
  {
    id: 'why-use-hotel-channel-manager',
    title: 'Why Hotels Should Use a Channel Manager: 10 Reasons to Choose Zleeper',
    slug: '/blog/why-use-hotel-channel-manager/',
    date: 'Jan 15, 2026',
    publishDate: '2026-01-15',
    category: 'Revenue & Operations',
    readTime: '6 Min Read',
    author: 'Zleeper Hospitality Insights Team',
    authorRole: 'Revenue Management & Front Desk Operations',
    excerpt:
      'Discover the 10 proven operational and commercial reasons why independent hotels, boutique resorts, and multi-unit operators adopt Zleeper to eliminate overbookings, save 10+ hours a week, and manage 300+ OTAs from one central dashboard.',
    tags: ['10 Key Reasons', 'Overbooking Matrix', 'RevPAR Growth', 'Extranet Automation', 'Hotels $20 · Villas $14 /mo'],
    featured: false,
    gradient: 'from-indigo-600 via-blue-600 to-teal-500',
    icon: 'auto_graph',
    statsBadge: '10 Strategic Reasons',
  },
];

interface BlogHubProps {
  onBackToHome: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenSignUp: () => void;
  onOpenDemo: () => void;
}

export const BlogHub: React.FC<BlogHubProps> = ({
  onBackToHome,
  onSelectArticle,
  onOpenSignUp,
  onOpenDemo,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');

  // Update SEO Meta Tags for Blog Hub
  useEffect(() => {
    document.title = 'Hospitality Insights & Hotel Channel Management Blog | Zleeper';

    let metaDescTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.name = 'description';
      document.head.appendChild(metaDescTag);
    }
    const prevDesc = metaDescTag.content;
    metaDescTag.content =
      'Explore the latest hotel distribution guides, OTA channel management strategies, and operational insights for hoteliers in Australia, Southeast Asia, and worldwide.';

    // Canonical link
    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = 'https://zleeperglobal.com/blog/';

    // Structured data
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.id = 'zleeper-bloghub-schema';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Zleeper Hospitality Insights & Blog',
      url: 'https://zleeperglobal.com/blog/',
      description:
        'Official blog and guides on hotel channel management, PMS integration, OTA synchronisation, and revenue optimization by Zleeper.',
      publisher: {
        '@type': 'Organization',
        name: 'Zleeper',
        url: 'https://zleeperglobal.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://zleeperglobal.com/favicon.svg',
        },
      },
      blogPost: BLOG_POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        url: `https://zleeperglobal.com${post.slug}`,
        datePublished: `${post.publishDate}T08:00:00+08:00`,
        author: {
          '@type': 'Organization',
          name: post.author,
        },
      })),
    });
    document.head.appendChild(schemaScript);

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    return () => {
      document.title = 'Zleeper | All-in-One Channel Manager & Front Office';
      if (metaDescTag) metaDescTag.content = prevDesc;
      const existing = document.getElementById('zleeper-bloghub-schema');
      if (existing) existing.remove();
    };
  }, []);

  const categories = ['All', 'Distribution & Tech', 'Revenue & Operations'];

  // Filter & Sort logic (sorted by latest by default)
  const filteredAndSortedPosts = useMemo(() => {
    let list = [...BLOG_POSTS];

    // Filter by Category
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      const timeA = new Date(a.publishDate).getTime();
      const timeB = new Date(b.publishDate).getTime();
      return sortBy === 'latest' ? timeB - timeA : timeA - timeB;
    });

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const latestFeaturedPost = BLOG_POSTS[0]; // What is a hotel channel manager (2026-02-10)

  return (
    <div className="min-h-screen bg-[#f6fafd] text-[#0f172a] pt-24 pb-20">
      {/* Top Breadcrumb Header */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-sm">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              onClick={onBackToHome}
              className="hover:text-[#0058bc] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">home</span>
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-[#0058bc] font-bold">Blog & Hospitality Insights</span>
          </nav>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
              Sorted by Latest
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100/80 text-emerald-800 text-xs font-bold rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              {BLOG_POSTS.length} Published Guides
            </span>
          </div>
        </div>
      </div>

      {/* Main Hub Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hub Hero Banner */}
        <header className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0058bc] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d2ff]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-[#00d2ff] text-xs font-extrabold uppercase tracking-widest rounded-full border border-white/15 inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">auto_stories</span>
                Knowledge Center
              </span>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-200 text-xs font-semibold rounded-full">
                Hotel Channel Management & Strategy
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.2]">
              Hospitality Insights & Hotel Channel Management Guides
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Actionable guides, technology breakdowns, and proven distribution strategies to help hoteliers across Australia, Southeast Asia, and worldwide maximize revenue, prevent overbookings, and automate front desk operations.
            </p>
          </div>
        </header>

        {/* Featured Latest Guide Card (Hero Item) */}
        {latestFeaturedPost && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#0058bc] uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Featured Latest Article
              </span>
              <span className="text-xs font-medium text-slate-400">
                Published {latestFeaturedPost.date}
              </span>
            </div>

            <div
              onClick={() => onSelectArticle(latestFeaturedPost.slug)}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-blue-100 shadow-[0_12px_45px_rgba(0,88,188,0.08)] hover:shadow-2xl hover:border-blue-300 transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-100/50 via-cyan-50/40 to-transparent rounded-bl-full pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 bg-[#0058bc] text-white text-xs font-extrabold uppercase tracking-wider rounded-full shadow-sm">
                      {latestFeaturedPost.statsBadge}
                    </span>
                    <span className="px-2.5 py-1 bg-blue-50 text-[#0058bc] text-xs font-bold rounded-full">
                      {latestFeaturedPost.category}
                    </span>
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">timer</span>
                      {latestFeaturedPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-tight">
                    {latestFeaturedPost.title}
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {latestFeaturedPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    {latestFeaturedPost.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between h-full space-y-6 lg:space-y-0">
                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl w-full text-left space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#0058bc] flex items-center justify-center text-white font-bold text-xs shadow-xs">
                        <ZleeperLogo className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{latestFeaturedPost.author}</div>
                        <div className="text-[11px] text-slate-500">{latestFeaturedPost.authorRole}</div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectArticle(latestFeaturedPost.slug);
                    }}
                    className="w-full lg:w-auto px-6 py-3.5 bg-[#0058bc] text-white text-sm font-extrabold rounded-2xl shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 cursor-pointer group-hover:scale-102"
                  >
                    <span>Read Complete Article</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Filter & Search Bar */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0058bc] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input & Sort Dropdown */}
            <div className="flex items-center gap-3">
              <div className="relative flex-grow sm:w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search articles or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0058bc] focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0058bc] cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </section>

        {/* Blog Post List (Sorted Newest First) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-blue-100 text-[#0058bc] flex items-center justify-center text-sm font-bold">
                📑
              </span>
              <span>All Articles & Guides ({filteredAndSortedPosts.length})</span>
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              Sorted by publication date ({sortBy === 'latest' ? 'Newest to Oldest' : 'Oldest to Newest'})
            </span>
          </div>

          {filteredAndSortedPosts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
              <span className="material-symbols-outlined text-slate-300 text-5xl">search_off</span>
              <h4 className="text-base font-extrabold text-slate-700">No articles match your search</h4>
              <p className="text-xs text-slate-500">Try clearing filters or search query.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-[#0058bc] text-white text-xs font-bold rounded-xl shadow-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredAndSortedPosts.map((post, index) => (
                <article
                  key={post.id}
                  onClick={() => onSelectArticle(post.slug)}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    {/* Top Metadata Header */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-50 text-[#0058bc] text-xs font-bold rounded-full">
                          {post.category}
                        </span>
                        {index === 0 && sortBy === 'latest' && (
                          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[11px] font-extrabold rounded-full flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                            Latest Post
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[13px]">timer</span>
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Post Title */}
                    <h3 className="text-xl font-extrabold text-[#0f172a] group-hover:text-[#0058bc] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    {/* Post Excerpt */}
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tag Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {post.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-medium rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer & CTA */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#0058bc] text-white flex items-center justify-center text-[10px] font-bold">
                        <ZleeperLogo className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">{post.author}</span>
                    </div>

                    <span className="text-xs font-extrabold text-[#0058bc] group-hover:underline flex items-center gap-1">
                      <span>Read Article</span>
                      <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Free Trial & Demo Callout Banner */}
        <section className="bg-gradient-to-r from-blue-900 via-[#0058bc] to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-3 text-center md:text-left">
            <span className="px-3 py-1 bg-white/15 text-[#00d2ff] text-xs font-extrabold uppercase tracking-wider rounded-full inline-block">
              Hospitality Operating System
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Simplify Your Hotel Distribution?
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
              Connect to 300+ OTAs, eliminate overbookings, and automate your front desk operations with Zleeper. Hotels & resorts from $20/month (1–4 rooms, +$5 per extra room), villas from $14/month (1–2 rooms, +$7 per extra room), with a 14-day free trial.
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
      </div>
    </div>
  );
};
