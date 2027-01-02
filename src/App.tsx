import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { HeroSync } from './home/HeroSync';
import { ChannelTicker, FeatureBento } from './home/FeatureBento';
import { ChannelMetro } from './home/ChannelMetro';
import { NightShift } from './home/NightShift';
import { ZleepiSection } from './home/ZleepiSection';
import { Audience } from './home/Audience';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FAQ } from './components/FAQ';
import { DemoRequest } from './components/DemoRequest';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { SignUpPage } from './components/SignUpPage';
import { PageTranslate } from './i18n/PageTranslate';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { BlogArticle } from './components/BlogArticle';
import { BlogWhatIsArticle } from './components/BlogWhatIsArticle';
import { BlogHowItWorksArticle } from './components/BlogHowItWorksArticle';
import { BlogBenefitsArticle } from './components/BlogBenefitsArticle';
import { BlogPmsVsChannelManagerArticle } from './components/BlogPmsVsChannelManagerArticle';
import { BlogTop5OtasArticle } from './components/BlogTop5OtasArticle';
import { BlogHub } from './components/BlogHub';
import { BlogPreviewSection } from './components/BlogPreviewSection';
import { startMetaPixelWithConsent } from './utils/metaPixel';
import { CookieBanner } from './consent/CookieBanner';
import { measurePageLoad } from './consent/measure';
import { captureFirstTouch } from './tracking/firstTouch';

export function App() {
  const isSignUpUrl = () => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    return (
      path === '/sign-up' ||
      path === '/sign-up/success' ||
      path === '/sign-up/success/' ||
      path === '/signup' ||
      path === '/register' ||
      hash === '#sign-up' ||
      hash === '#signup' ||
      params.get('signup') === 'true'
    );
  };

  const getInitialView = (): 'home' | 'signup' | 'privacy' | 'terms' | 'blog-hub' | 'blog-top-5-otas' | 'blog-pms-vs-cm' | 'blog-benefits' | 'blog-how-it-works' | 'blog-why-use' | 'blog-what-is' => {
    const path = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);

    if (isSignUpUrl()) {
      return 'signup';
    }
    if (path === '/terms-of-service' || path.startsWith('/terms')) {
      return 'terms';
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

  const [currentView, setCurrentView] = useState<'home' | 'signup' | 'privacy' | 'terms' | 'blog-hub' | 'blog-top-5-otas' | 'blog-pms-vs-cm' | 'blog-benefits' | 'blog-how-it-works' | 'blog-why-use' | 'blog-what-is'>(() => getInitialView());

  const [activeNav, setActiveNav] = useState(() => {
    const p = window.location.pathname.toLowerCase();
    if (p === '/connectivities' || p === '/connectivities/' || p === '/connectivity' || p === '/channels' || p === '/ota-channels') {
      return 'connectivities';
    }
    return 'home';
  });
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [connectingChannel, setConnectingChannel] = useState<string | undefined>();
  const [signUpType, setSignUpType] = useState<'hotel' | 'villa' | undefined>();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  useEffect(() => {
    // Meta Pixel: only once the visitor accepts advertising cookies (src/consent).
    const stopPixel = startMetaPixelWithConsent();
    // Anonymous cookie banner statistics (src/consent/measure.ts): once per page load.
    measurePageLoad();
    // Where the visitor first came from, kept only with advertising consent (src/tracking/firstTouch.ts).
    captureFirstTouch();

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

    // Listen for browser navigation (back / forward buttons)
    const handlePopState = () => {
      const p = window.location.pathname.toLowerCase();
      if (p === '/terms-of-service' || p.startsWith('/terms')) {
        setCurrentView('terms');
        setActiveNav('terms');
      } else if (p === '/privacy-policy' || p.startsWith('/privacy')) {
        setCurrentView('privacy');
        setActiveNav('privacy');
      } else if (p === '/connectivities' || p === '/connectivities/' || p === '/connectivity' || p === '/channels' || p === '/ota-channels') {
        setCurrentView('home');
        setActiveNav('connectivities');
        setTimeout(() => {
          const el = document.getElementById('connectivities') || document.getElementById('ota-channels');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else if (p.includes('how-to-sign-up-top-5-otas') || p.includes('top-5-otas') || p.includes('sign-up-top-5-otas') || p.includes('otas-southeast-asia-australia')) {
        setCurrentView('blog-top-5-otas');
        setActiveNav('blog');
      } else if (p.includes('hotel-channel-manager-vs-pms') || p.includes('channel-manager-vs-pms') || p.includes('pms-vs-channel-manager')) {
        setCurrentView('blog-pms-vs-cm');
        setActiveNav('blog');
      } else if (p.includes('benefits-of-hotel-channel-manager') || p.includes('benefits')) {
        setCurrentView('blog-benefits');
        setActiveNav('blog');
      } else if (p.includes('how-does-a-hotel-channel-manager-work') || p.includes('how-does-it-work')) {
        setCurrentView('blog-how-it-works');
        setActiveNav('blog');
      } else if (p.includes('what-is-a-hotel-channel-manager')) {
        setCurrentView('blog-what-is');
        setActiveNav('blog');
      } else if (p.includes('why-use-hotel-channel-manager')) {
        setCurrentView('blog-why-use');
        setActiveNav('blog');
      } else if (p === '/blog' || p.startsWith('/blog') || p.startsWith('/insights') || p.startsWith('/article')) {
        setCurrentView('blog-hub');
        setActiveNav('blog');
      } else if (p === '/sign-up' || p.startsWith('/sign-up/success') || p === '/signup' || p === '/register') {
        setCurrentView('signup');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      stopPixel();
    };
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
    setSignUpType(/vacation|villa/i.test(planName) ? 'villa' : 'hotel');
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

  const handleOpenTerms = () => {
    if (window.location.pathname !== '/terms-of-service') {
      window.history.pushState({}, '', '/terms-of-service');
    }
    setCurrentView('terms');
    setActiveNav('terms');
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
    setCurrentView('signup');
    window.scrollTo({ top: 0 });
  };

  const handleCloseSignUp = () => {
    setConnectingChannel(undefined);
    setSignUpType(undefined);
    const path = window.location.pathname.toLowerCase();
    if (path === '/sign-up' || path.startsWith('/sign-up/success') || path === '/signup' || path === '/register') {
      window.history.pushState({}, '', '/');
    }
    setCurrentView('home');
    window.scrollTo({ top: 0 });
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
          {currentView === 'signup' ? (
            <SignUpPage
              onBack={handleCloseSignUp}
              initialChannel={connectingChannel}
              initialPropertyType={signUpType}
            />
          ) : currentView === 'terms' ? (
            <PageTranslate page="terms">
              <TermsOfService onBackToHome={() => handleNavChange('home')} onOpenPrivacy={handleOpenPrivacy} />
            </PageTranslate>
          ) : currentView === 'privacy' ? (
            <PageTranslate page="privacy">
            <PrivacyPolicy onBackToHome={() => handleNavChange('home')} />
            </PageTranslate>
          ) : currentView === 'blog-hub' ? (
            <PageTranslate page="blog-hub">
            <BlogHub
              onBackToHome={() => handleNavChange('home')}
              onSelectArticle={handleSelectArticleBySlug}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
            />
            </PageTranslate>
          ) : currentView === 'blog-top-5-otas' ? (
            <PageTranslate page="top5">
            <BlogTop5OtasArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : currentView === 'blog-pms-vs-cm' ? (
            <PageTranslate page="pms-vs-cm">
            <BlogPmsVsChannelManagerArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : currentView === 'blog-benefits' ? (
            <PageTranslate page="benefits">
            <BlogBenefitsArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : currentView === 'blog-how-it-works' ? (
            <PageTranslate page="how-it-works">
            <BlogHowItWorksArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : currentView === 'blog-what-is' ? (
            <PageTranslate page="what-is">
            <BlogWhatIsArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : currentView === 'blog-why-use' ? (
            <PageTranslate page="why-use">
            <BlogArticle
              onBackToHome={() => handleNavChange('home')}
              onBackToBlog={handleOpenBlogHub}
              onOpenSignUp={handleOpenSignUp}
              onOpenDemo={scrollToDemo}
              onOpenOtherArticle={handleSelectArticleBySlug}
            />
            </PageTranslate>
          ) : (
            <>
              {/* Hero Section */}
              <HeroSync
                onStartTrial={() => handleOpenSignUp()}
                onBookDemo={scrollToDemo}
              />

              <ChannelTicker />

              <FeatureBento />

              <ChannelMetro onAsk={scrollToDemo} />

              <NightShift />

              <ZleepiSection onStart={() => handleOpenSignUp()} />

              <Audience onStartTrial={() => handleOpenSignUp()} />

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
          onOpenTerms={handleOpenTerms}
          onOpenBlog={handleOpenBlog}
          onOpenTop5OtasArticle={handleOpenTop5OtasArticle}
          onOpenPmsVsCmArticle={handleOpenPmsVsCmArticle}
          onOpenBenefitsArticle={handleOpenBenefitsArticle}
          onOpenHowItWorksArticle={handleOpenHowItWorksArticle}
          onOpenWhatIsArticle={handleOpenWhatIsArticle}
          onOpenWhyUseArticle={handleOpenWhyUseArticle}
        />

        {/* Interactive Modals */}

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
      </div>
      <CookieBanner />
      {/* Vercel Web Analytics: page views, no cookies (so no consent needed). Not on hotels'
          reservation pages, which don't load App. */}
      <Analytics />
    </LanguageProvider>
  );
}

export default App;
