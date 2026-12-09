import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MigrationBanner } from './components/MigrationBanner';
import { SocialProof } from './components/SocialProof';
import { WholesalerSection } from './components/WholesalerSection';
import { BookingEngineSection } from './components/BookingEngineSection';
import { MetaChannelsSection } from './components/MetaChannelsSection';
import { GDSSection } from './components/GDSSection';
import { FeaturesBento } from './components/FeaturesBento';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FAQ } from './components/FAQ';
import { DemoRequest } from './components/DemoRequest';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { SignUpModal } from './components/SignUpModal';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { PaymentSuccessPage } from './components/PaymentSuccessPage';
import { BlogArticle } from './components/BlogArticle';
import { BlogWhatIsArticle } from './components/BlogWhatIsArticle';
import { BlogHowItWorksArticle } from './components/BlogHowItWorksArticle';
import { BlogBenefitsArticle } from './components/BlogBenefitsArticle';
import { BlogPmsVsChannelManagerArticle } from './components/BlogPmsVsChannelManagerArticle';
import { BlogTop5OtasArticle } from './components/BlogTop5OtasArticle';
import { BlogHub } from './components/BlogHub';
import { BlogPreviewSection } from './components/BlogPreviewSection';
import { initMetaPixel } from './utils/metaPixel';

export function App() {
  const isSignUpUrl = () => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    return (
      path === '/sign-up' ||
      path === '/signup' ||
      path === '/register' ||
      hash === '#sign-up' ||
      hash === '#signup' ||
      params.get('signup') === 'true'
    );
  };

  const getInitialView = (): 'home' | 'privacy' | 'payment-success' | 'blog-hub' | 'blog-top-5-otas' | 'blog-pms-vs-cm' | 'blog-benefits' | 'blog-how-it-works' | 'blog-why-use' | 'blog-what-is' => {
    const path = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);

    if (path.includes('payment-success') || path.includes('activation-success') || path.includes('checkout-success') || params.get('payment') === 'success') {
      return 'payment-success';
    }
    if (path === '/privacy-policy' || path.startsWith('/privacy')) {
      return 'privacy';
    }
    if (path.includes('how-to-sign-up-top-5-otas') || path.includes('top-5-otas') || path.includes('sign-up-top-5-otas') || path.includes('otas-southeast-asia-australia')) {
      return 'blog-top-5-otas';
    }
    if (path.includes('hotel-channel-manager-vs-pms') || path.includes('channel-manager-vs-pms') || path.includes('pms-vs-channel-manager')) {
      return 'blog-pms-vs-cm';
    }
    if (path.includes('benefits-of-hotel-channel-manager') || path.includes('benefits')) {
      return 'blog-benefits';
    }
    if (path.includes('how-does-a-hotel-channel-manager-work') || path.includes('how-does-it-work')) {
      return 'blog-how-it-works';
    }
    if (path.includes('what-is-a-hotel-channel-manager')) {
      return 'blog-what-is';
    }
    if (path.includes('why-use-hotel-channel-manager')) {
      return 'blog-why-use';
    }
    if (path === '/blog' || path.startsWith('/blog') || path.startsWith('/insights') || path.startsWith('/article')) {
      return 'blog-hub';
    }
    return 'home';
  };

  const [currentView, setCurrentView] = useState<'home' | 'privacy' | 'payment-success' | 'blog-hub' | 'blog-top-5-otas' | 'blog-pms-vs-cm' | 'blog-benefits' | 'blog-how-it-works' | 'blog-why-use' | 'blog-what-is'>(() => getInitialView());

  const [activeNav, setActiveNav] = useState(() => {
    const p = window.location.pathname.toLowerCase();
    if (p === '/connectivities' || p === '/connectivities/' || p === '/connectivity' || p === '/channels' || p === '/ota-channels') {
      return 'connectivities';
    }
    return 'home';
  });
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [signUpModalOpen, setSignUpModalOpen] = useState<boolean>(() => isSignUpUrl());
  const [connectingChannel, setConnectingChannel] = useState<string | undefined>();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    // Initialize Meta Ads Pixel on app mount
    initMetaPixel();

    // Handle direct landing on /connectivities or #connectivities
    const initialPath = window.location.pathname.toLowerCase();
    const initialHash = window.location.hash.toLowerCase();
    if (
      initialPath === '/connectivities' ||
      initialPath === '/connectivities/' ||
      initialPath === '/connectivity' ||
      initialPath === '/channels' ||
      initialPath === '/ota-channels' ||
      initialHash === '#connectivities' ||
      initialHash === '#ota-channels'
    ) {
      setActiveNav('connectivities');
      setTimeout(() => {
        const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }

    // Check for payment success redirect URL normalization
    const params = new URLSearchParams(window.location.search);
    const path = window.location.pathname.toLowerCase();
    if (params.get('payment') === 'success' && !path.includes('payment-success')) {
      setCurrentView('payment-success');
      const search = window.location.search;
      window.history.replaceState({}, '', `/payment-success${search}`);
    }

    // Listen for browser navigation (back / forward buttons)
    const handlePopState = () => {
      const p = window.location.pathname.toLowerCase();
      if (p.includes('payment-success') || p.includes('activation-success') || p.includes('checkout-success')) {
        setCurrentView('payment-success');
        setSignUpModalOpen(false);
      } else if (p === '/privacy-policy' || p.startsWith('/privacy')) {
        setCurrentView('privacy');
        setActiveNav('privacy');
        setSignUpModalOpen(false);
      } else if (p === '/connectivities' || p === '/connectivities/' || p === '/connectivity' || p === '/channels' || p === '/ota-channels') {
        setCurrentView('home');
        setActiveNav('connectivities');
        setSignUpModalOpen(false);
        setTimeout(() => {
          const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else if (p.includes('how-to-sign-up-top-5-otas') || p.includes('top-5-otas') || p.includes('sign-up-top-5-otas') || p.includes('otas-southeast-asia-australia')) {
        setCurrentView('blog-top-5-otas');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p.includes('hotel-channel-manager-vs-pms') || p.includes('channel-manager-vs-pms') || p.includes('pms-vs-channel-manager')) {
        setCurrentView('blog-pms-vs-cm');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p.includes('benefits-of-hotel-channel-manager') || p.includes('benefits')) {
        setCurrentView('blog-benefits');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p.includes('how-does-a-hotel-channel-manager-work') || p.includes('how-does-it-work')) {
        setCurrentView('blog-how-it-works');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p.includes('what-is-a-hotel-channel-manager')) {
        setCurrentView('blog-what-is');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p.includes('why-use-hotel-channel-manager')) {
        setCurrentView('blog-why-use');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p === '/blog' || p.startsWith('/blog') || p.startsWith('/insights') || p.startsWith('/article')) {
        setCurrentView('blog-hub');
        setActiveNav('blog');
        setSignUpModalOpen(false);
      } else if (p === '/sign-up' || p === '/signup' || p === '/register') {
        setCurrentView('home');
        setSignUpModalOpen(true);
      } else {
        setCurrentView('home');
        setSignUpModalOpen(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [bookingCheckIn, setBookingCheckIn] = useState('2026-08-24');
  const [bookingCheckOut, setBookingCheckOut] = useState('2026-08-28');

  const [selectedPlanName, setSelectedPlanName] = useState<string | undefined>();
  const [selectedPlanPrice, setSelectedPlanPrice] = useState<number | undefined>();

  const handleOpenBookingModal = (checkIn: string, checkOut: string) => {
    setBookingCheckIn(checkIn);
    setBookingCheckOut(checkOut);
    setBookingModalOpen(true);
  };

  const handleSelectPlan = (planName: string, price: number) => {
    setSelectedPlanName(planName);
    setSelectedPlanPrice(price);
    handleOpenSignUp();
  };

  const handleNavChange = (nav: string) => {
    setActiveNav(nav);
    if (nav === 'connectivities') {
      if (window.location.pathname !== '/connectivities') {
        window.history.pushState({}, '', '/connectivities');
      }
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return;
    }

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentView('home');
  };

  const handleOpenConnectivities = () => {
    if (window.location.pathname !== '/connectivities') {
      window.history.pushState({}, '', '/connectivities');
    }
    setCurrentView('home');
    setActiveNav('connectivities');
    setTimeout(() => {
      const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenBlogHub = () => {
    if (window.location.pathname !== '/blog/') {
      window.history.pushState({}, '', '/blog/');
    }
    setCurrentView('blog-hub');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTop5OtasArticle = () => {
    if (window.location.pathname !== '/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/') {
      window.history.pushState({}, '', '/blog/how-to-sign-up-top-5-otas-southeast-asia-australia/');
    }
    setCurrentView('blog-top-5-otas');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPmsVsCmArticle = () => {
    if (window.location.pathname !== '/blog/hotel-channel-manager-vs-pms/') {
      window.history.pushState({}, '', '/blog/hotel-channel-manager-vs-pms/');
    }
    setCurrentView('blog-pms-vs-cm');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBenefitsArticle = () => {
    if (window.location.pathname !== '/blog/benefits-of-hotel-channel-manager/') {
      window.history.pushState({}, '', '/blog/benefits-of-hotel-channel-manager/');
    }
    setCurrentView('blog-benefits');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHowItWorksArticle = () => {
    if (window.location.pathname !== '/blog/how-does-a-hotel-channel-manager-work/') {
      window.history.pushState({}, '', '/blog/how-does-a-hotel-channel-manager-work/');
    }
    setCurrentView('blog-how-it-works');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWhatIsArticle = () => {
    if (window.location.pathname !== '/blog/what-is-a-hotel-channel-manager/') {
      window.history.pushState({}, '', '/blog/what-is-a-hotel-channel-manager/');
    }
    setCurrentView('blog-what-is');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWhyUseArticle = () => {
    if (window.location.pathname !== '/blog/why-use-hotel-channel-manager/') {
      window.history.pushState({}, '', '/blog/why-use-hotel-channel-manager/');
    }
    setCurrentView('blog-why-use');
    setActiveNav('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticleBySlug = (slug: string) => {
    if (slug.includes('how-to-sign-up-top-5-otas') || slug.includes('top-5-otas') || slug.includes('sign-up-top-5-otas') || slug.includes('otas-southeast-asia-australia')) {
      handleOpenTop5OtasArticle();
    } else if (slug.includes('hotel-channel-manager-vs-pms') || slug.includes('channel-manager-vs-pms') || slug.includes('pms-vs-channel-manager')) {
      handleOpenPmsVsCmArticle();
    } else if (slug.includes('benefits-of-hotel-channel-manager') || slug.includes('benefits')) {
      handleOpenBenefitsArticle();
    } else if (slug.includes('how-does-a-hotel-channel-manager-work') || slug.includes('how-does-it-work')) {
      handleOpenHowItWorksArticle();
    } else if (slug.includes('what-is-a-hotel-channel-manager') || slug.includes('what-is')) {
      handleOpenWhatIsArticle();
    } else if (slug.includes('why-use-hotel-channel-manager') || slug.includes('why-use')) {
      handleOpenWhyUseArticle();
    } else {
      handleOpenTop5OtasArticle();
    }
  };

  const handleOpenBlog = () => {
    handleOpenBlogHub();
  };

  const handleOpenPrivacy = () => {
    if (window.location.pathname !== '/privacy-policy') {
      window.history.pushState({}, '', '/privacy-policy');
    }
    setCurrentView('privacy');
    setActiveNav('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSignUp = (channelName?: string) => {
    if (channelName && typeof channelName === 'string') {
      setConnectingChannel(channelName);
    } else {
      setConnectingChannel(undefined);
    }
    if (window.location.pathname !== '/sign-up') {
      window.history.pushState({}, '', '/sign-up');
    }
    setSignUpModalOpen(true);
  };

  const handleCloseSignUp = () => {
    setSignUpModalOpen(false);
    setConnectingChannel(undefined);
    const path = window.location.pathname.toLowerCase();
    if (path === '/sign-up' || path === '/signup' || path === '/register') {
      window.history.pushState({}, '', '/');
    }
  };

  const scrollToDemo = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById('demo');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#f6fafd] text-[#171c1f] flex flex-col font-sans selection:bg-[#0058bc] selection:text-white">
        {currentView === 'payment-success' ? (
          <PaymentSuccessPage onBackToHome={() => handleNavChange('home')} />
        ) : (
          <>
            {/* Top Header Navbar */}
            <Header
              activeNav={activeNav}
              setActiveNav={handleNavChange}
              onOpenTrialModal={handleOpenSignUp}
              onOpenSignUpModal={handleOpenSignUp}
              onOpenBlog={handleOpenBlog}
          onOpenLoginModal={() => {
            window.location.href = 'https://crs.zleeperglobal.com';
          }}
        />

        {/* Main Content Body */}
        <main className="flex-grow pt-20">
          {currentView === 'privacy' ? (
            <PrivacyPolicy onBackToHome={() => handleNavChange('home')} />
          ) : currentView === 'blog-hub' ? (
            <BlogHub
              onBackToHome={() => handleNavChange('home')}
              onSelectArticle={handleSelectArticleBySlug}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
            />
          ) : currentView === 'blog-top-5-otas' ? (
            <BlogTop5OtasArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : currentView === 'blog-pms-vs-cm' ? (
            <BlogPmsVsChannelManagerArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : currentView === 'blog-benefits' ? (
            <BlogBenefitsArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : currentView === 'blog-how-it-works' ? (
            <BlogHowItWorksArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : currentView === 'blog-what-is' ? (
            <BlogWhatIsArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : currentView === 'blog-why-use' ? (
            <BlogArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
          ) : (
            <>
              {/* Hero Section */}
              <Hero
                onStartTrial={handleOpenSignUp}
                onBookDemo={scrollToDemo}
              />

              {/* Migration Assistance Banner */}
              <MigrationBanner />

              {/* Social Proof & OTAs Marquee */}
              <SocialProof onOpenSignUp={handleOpenSignUp} />

              {/* Connected Wholesalers, Bedbanks & DMCs */}
              <WholesalerSection onOpenSignUp={handleOpenSignUp} />

              {/* Booking Engine Direct Revenue Generation */}
              <BookingEngineSection onOpenSignUp={handleOpenSignUp} />

              {/* Direct Metasearch Channels */}
              <MetaChannelsSection onOpenSignUp={handleOpenSignUp} />

              {/* Global Distribution System (GDS) & Corporate Gateways */}
              <GDSSection onOpenSignUp={handleOpenSignUp} />

              {/* Core Bento Grid Features */}
              <FeaturesBento onOpenBookingModal={handleOpenBookingModal} />

              {/* Partner Testimonials */}
              <Testimonials />

              {/* Transparent SaaS Pricing */}
              <Pricing onSelectPlan={handleSelectPlan} />

              {/* Interactive Case Studies Section */}
              <CaseStudiesSection />

              {/* Frequently Asked Questions */}
              <FAQ />

              {/* SEO Blog & Hospitality Insights Guide Preview */}
              <BlogPreviewSection
                onOpenTop5OtasArticle={handleOpenTop5OtasArticle}
                onOpenPmsVsCmArticle={handleOpenPmsVsCmArticle}
                onOpenBenefitsArticle={handleOpenBenefitsArticle}
                onOpenHowItWorksArticle={handleOpenHowItWorksArticle}
                onOpenWhatIsArticle={handleOpenWhatIsArticle}
                onOpenWhyUseArticle={handleOpenWhyUseArticle}
                onOpenBlogHub={handleOpenBlog}
              />

              {/* Personalized Demo Request Form */}
              <DemoRequest />
            </>
          )}
        </main>

        {/* Footer */}
        <Footer
          setActiveNav={handleNavChange}
          onOpenTrialModal={handleOpenSignUp}
          onOpenPrivacy={handleOpenPrivacy}
          onOpenBlog={handleOpenBlog}
          onOpenTop5OtasArticle={handleOpenTop5OtasArticle}
          onOpenPmsVsCmArticle={handleOpenPmsVsCmArticle}
          onOpenBenefitsArticle={handleOpenBenefitsArticle}
          onOpenHowItWorksArticle={handleOpenHowItWorksArticle}
          onOpenWhatIsArticle={handleOpenWhatIsArticle}
          onOpenWhyUseArticle={handleOpenWhyUseArticle}
        />

        {/* Interactive Modals */}
        <SignUpModal
          isOpen={signUpModalOpen}
          onClose={handleCloseSignUp}
          initialChannel={connectingChannel}
        />

            <Modals
              trialOpen={trialModalOpen}
              onCloseTrial={() => setTrialModalOpen(false)}
              loginOpen={loginModalOpen}
              onCloseLogin={() => setLoginModalOpen(false)}
              bookingOpen={bookingModalOpen}
              onCloseBooking={() => setBookingModalOpen(false)}
              bookingCheckIn={bookingCheckIn}
              bookingCheckOut={bookingCheckOut}
              selectedPlanName={selectedPlanName}
              selectedPlanPrice={selectedPlanPrice}
            />
          </>
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
