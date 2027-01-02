import React, { useEffect, useState } from 'react';
import { CHANNELS, ChannelMark, Koala } from '../home/ui';
import { ZleeperLogo } from '../components/ZleeperLogo';
import { P } from './money';
import { Calculator } from './Calculator';
import { Demo } from './Demo';
import { PropertyArt } from './PropertyArt';
import { Shots } from './Shots';
import { Video } from './Video';
import { ZleepiHelper } from './Zleepi';
import {
  BALI, CALC, COMPARE, PAINS, SUPPORT, CTA, DEMO, FAQ, FINAL, FOOTER, HERO, NAV, OTAS, SHOTS, STEPS, TERMS,
  PHOTO_CREDITS, ABOUT, TESTIMONIALS, TESTIMONIALS_COPY, ZLEEPI, type FeatureState,
} from './copy';
import { FUNNEL_EVENTS, SIGNUP_URL, startSignup, track } from './track';
import { Badge, Icon, Section } from './ui';
import { CookieBanner, cookieCopy } from '../consent/CookieBanner';
import { openCookieSettings } from '../consent/consent';
import { startMetaPixelWithConsent } from '../utils/metaPixel';
import { measurePageLoad } from '../consent/measure';
import { captureFirstTouch } from '../tracking/firstTouch';

const CRS_LOGIN = 'https://crs.zleeperglobal.com/login';

const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  history.replaceState(null, '', `#${id}`);
};

const TrialButton: React.FC<{ placement: string; className?: string; children?: React.ReactNode }> = ({ placement, className = '', children }) => (
  <a href={SIGNUP_URL} onClick={() => startSignup(placement)} className={`stk-btn inline-flex items-center justify-center gap-2 rounded-xl font-extrabold ${className}`}>
    {children || CTA.trial}
  </a>
);

/* ---------- Header ---------- */

/** Low-commitment path for visitors not ready to add a card: a prefilled email to the team. */
const AskLink: React.FC<{ placement: string; dark?: boolean; className?: string }> = ({ placement, dark, className = '' }) => (
  <a
    href={SUPPORT.askMailto}
    onClick={() => track(FUNNEL_EVENTS.askTeam, { placement })}
    className={`inline-flex items-center gap-1.5 text-[14px] font-extrabold underline underline-offset-2 hover:no-underline ${dark ? 'text-white' : 'text-zblue'} ${className}`}
  >
    <Icon name="mail" className="text-[17px]" /> {CTA.ask}
  </a>
);

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-b-[3px] border-ink">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 h-16 flex items-center gap-4">
        <a href="/" className="flex items-center gap-2" aria-label="Zleeper beranda">
          <ZleeperLogo className="w-9 h-9" />
          <span className="font-display font-extrabold text-ink text-[20px]">Zleeper</span>
        </a>
        <nav className="hidden md:flex items-center gap-1 ml-4" aria-label="Navigasi halaman">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className="px-3 py-2 rounded-lg text-[14px] font-bold text-ink/75 hover:text-ink hover:bg-[#eaf2ff]">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={CRS_LOGIN} className="hidden sm:inline-flex px-3 py-2 text-[14px] font-bold text-ink/75 hover:text-ink">{CTA.login}</a>
          <TrialButton placement="header" className="hidden sm:inline-flex bg-zblue text-white px-4 py-2 text-[14px]" />
          <button type="button" className="md:hidden w-10 h-10 rounded-lg stk-sm flex items-center justify-center" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t-2 border-ink/10 bg-white px-4 py-3 grid grid-cols-2 gap-2" aria-label="Navigasi halaman">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { go(n.id)(e); setOpen(false); }} className="px-3 py-2.5 rounded-xl border-2 border-ink/15 text-[15px] font-bold text-ink">
              {n.label}
            </a>
          ))}
          <a href={CRS_LOGIN} className="px-3 py-2.5 rounded-xl border-2 border-ink/15 text-[15px] font-bold text-ink">{CTA.login}</a>
        </nav>
      )}
    </header>
  );
};

/* ---------- Hero ---------- */

const MOVING = [
  { icon: 'event_note', label: 'Reservasi' },
  { icon: 'sell', label: 'Harga' },
  { icon: 'bed', label: 'Kamar' },
];

/** The old channel manager's boxes hop over to Zleeper. */
const MoveScene: React.FC = () => (
  <div className="relative bg-white rounded-3xl stk-lg p-5 sm:p-6 overflow-hidden" aria-hidden="true">
    <div className="flex items-center justify-between gap-3">
      <div className="text-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-[3px] border-dashed border-ink/30 bg-[#f0f4f7] flex items-center justify-center">
          <Icon name="inventory_2" className="text-[38px] text-ink/30" />
        </div>
        <p className="mt-2 text-[12px] font-extrabold text-ink/45">CM lama</p>
      </div>
      <div className="relative flex-1 h-24">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 96" preserveAspectRatio="none">
          <path d="M4 70 Q100 -10 196 70" fill="none" stroke="#0a1f44" strokeOpacity=".25" strokeWidth="3" className="road-flow" />
        </svg>
        {MOVING.map((m, i) => (
          <span key={m.label} className="lp-hop absolute left-0 top-[52px] flex items-center gap-1 bg-zmoon border-2 border-ink rounded-lg px-1.5 py-0.5 text-[11px] font-extrabold text-ink shadow-[2px_2px_0_#0a1f44]" style={{ animationDelay: `${i * 1.1}s` }}>
            <Icon name={m.icon} className="text-[14px]" />
            {m.label}
          </span>
        ))}
      </div>
      <div className="text-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl stk bg-zblue flex items-center justify-center">
          <Koala mood="happy" className="w-14 h-14 sm:w-16 sm:h-16" />
        </div>
        <p className="mt-2 text-[12px] font-extrabold text-ink">Zleeper</p>
      </div>
    </div>
    <div className="mt-5 grid grid-cols-4 gap-2">
      {[4, 6, 1, 0, 2, 5, 3, 7].map((i, n) => (
        <div key={i} className="lp-flash flex items-center gap-1.5 rounded-lg border-2 border-ink/15 px-1.5 py-1" style={{ animationDelay: `${n * 0.25}s`, animationIterationCount: 'infinite', animationDuration: '4s' }}>
          <ChannelMark ch={CHANNELS[i]} className="w-6 h-6 rounded-md shrink-0" />
          <Icon name="check_circle" className="text-[16px] text-zmint ml-auto" />
        </div>
      ))}
    </div>
    <div className="mt-4 flex items-end gap-2">
      <Koala mood="wow" className="w-10 h-10 shrink-0 animate-bob" />
      <p className="bg-[#eaf2ff] border-2 border-ink rounded-2xl rounded-bl-md px-3 py-2 text-[13px] font-semibold text-ink">{HERO.koala}</p>
    </div>
  </div>
);

/** What the price includes, right next to it, so visitors see the value before scrolling. */
const Included: React.FC = () => (
  <div className="bg-white rounded-3xl stk-lg overflow-hidden">
    <div className="relative h-28 sm:h-32">
      <Photo name="jatiluwih-wide" alt="Sawah terasering Jatiluwih, Bali" eager className="w-full h-full object-cover" />
      <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white stk-sm rounded-lg px-2 py-0.5 text-[12px] font-extrabold text-ink">
        <Icon name="location_on" className="text-[15px] text-zcoral" /> {HERO.photoTag}
      </span>
      <div className="absolute -bottom-5 right-4 bg-zmoon stk rounded-xl px-3 py-1.5 rotate-2">
        <span className="font-display font-extrabold text-ink text-[18px]">{P.villaBase}</span>
        <span className="text-[12px] font-bold text-ink/70">{HERO.priceUnit}</span>
      </div>
    </div>
    <div className="p-5 sm:p-6 pt-6">
      <h2 className="font-display font-extrabold text-ink text-[22px] leading-tight">{HERO.includedTitle}</h2>
      <p className="text-[13px] text-ink/60 font-semibold">{HERO.includedSub}</p>
      <ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-3">
        {HERO.included.map((f) => (
          <li key={f.t} className="flex items-start gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-zblue border-2 border-ink flex items-center justify-center shrink-0">
              <Icon name={f.icon} className="text-[17px] text-white" />
            </span>
            <div>
              <p className="font-bold text-ink text-[14px] leading-tight">{f.t}</p>
              <p className="text-[12.5px] text-ink/60 font-medium leading-snug mt-0.5">{f.d}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-4 border-t-2 border-dashed border-ink/15 flex items-center gap-2 flex-wrap">
        {[2, 0, 1, 4, 6, 3].map((i) => (
          <ChannelMark key={i} ch={CHANNELS[i]} className="w-7 h-7 rounded-md border-2 border-ink" />
        ))}
        <span className="text-[12px] font-bold text-ink/55">+300</span>
        <a href="#bandingkan" onClick={go('bandingkan')} className="ml-auto text-[13px] font-extrabold text-zblue hover:underline">{HERO.includedMore} →</a>
      </div>
    </div>
  </div>
);

const Hero: React.FC = () => (
  <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-20 bg-[#eaf2ff] dots-blue border-b-[3px] border-ink overflow-hidden">
    <div className="max-w-[1180px] mx-auto px-4 sm:px-8 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center">
      <div>
        <Badge>{HERO.tag}</Badge>
        <h1 className="mt-5 font-display font-extrabold tracking-tight text-ink leading-[1.04] text-[36px] sm:text-[48px] lg:text-[52px]">
          {HERO.h1a}{' '}
          <span className="inline-block bg-zmoon stk rounded-2xl px-3 pb-1 -rotate-[1.2deg]">{HERO.h1b}</span>
        </h1>
        <p className="mt-5 text-[17px] sm:text-[19px] text-ink/75 font-medium max-w-[600px]">{HERO.sub}</p>

        <div className="mt-6 inline-flex items-end gap-3 bg-white stk rounded-2xl px-4 py-3">
          <span className="text-[13px] font-bold text-ink/60 pb-1">{HERO.priceFrom}</span>
          <span className="font-display font-extrabold text-ink text-[36px] sm:text-[40px] leading-none">{P.villaBase}</span>
          <span className="text-[13px] font-bold text-ink/60 pb-1 leading-tight">{HERO.priceUnit}<br />{HERO.priceNote}</span>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3 [&>a]:whitespace-nowrap">
          <TrialButton placement="hero" className="bg-zblue text-white px-5 py-4 text-[16px]">
            {CTA.trial} <Icon name="arrow_forward" className="text-[20px]" />
          </TrialButton>
          <a href="#harga" onClick={go('harga')} className="stk-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white text-ink px-4 py-4 text-[15px] font-extrabold">
            <Icon name="calculate" className="text-[20px]" /> {CTA.calc}
          </a>
        </div>
        <p className="mt-2.5 text-[12.5px] font-semibold text-ink/60">{CTA.cardNote}</p>
        <AskLink placement="hero" className="mt-2" />
        <a href="#cara-pindah" onClick={go('cara-pindah')} className="mt-5 flex items-start gap-3 bg-zmint/25 border-[2.5px] border-ink rounded-2xl px-4 py-3 max-w-[560px] group">
          <span className="w-9 h-9 rounded-xl bg-zmint border-2 border-ink flex items-center justify-center shrink-0">
            <Icon name="swap_horiz" className="text-[20px] text-ink" />
          </span>
          <span>
            <span className="block font-display font-extrabold text-ink text-[16px] leading-tight group-hover:underline">{HERO.moveTitle}</span>
            <span className="block mt-0.5 text-[13.5px] font-semibold text-ink/70 leading-snug">{HERO.moveText}</span>
          </span>
        </a>
        <HeroProof />
        <p className="mt-4 flex items-center gap-2 text-[14px] font-bold text-ink/75">
          <span className="w-7 h-7 rounded-lg bg-zmint border-2 border-ink flex items-center justify-center shrink-0">
            <Icon name="support_agent" className="text-[16px] text-ink" />
          </span>
          {SUPPORT.line}
        </p>
      </div>
      <div className="flex flex-col gap-6">
        <Video />
        <Included />
      </div>
    </div>
  </section>
);

/* ---------- Photos ---------- */

/** A Bali photo from /public/switch/bali, 640px on phones and 1200px on wide screens. */
/** `name` is a file in /switch/bali/, or a path like "area/solo" under /switch/. */
const Photo: React.FC<{ name: string; alt: string; className?: string; eager?: boolean; sizes?: string }> = ({ name, alt, className = '', eager, sizes = '(min-width: 1024px) 560px, 100vw' }) => {
  const base = name.includes('/') ? `/switch/${name}` : `/switch/bali/${name}`;
  return (
  <img
    src={`${base}-1200.webp`}
    srcSet={`${base}-640.webp 640w, ${base}-1200.webp 1200w`}
    sizes={sizes}
    alt={alt}
    width={1200}
    height={800}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    fetchPriority={eager ? 'high' : 'auto'}
    className={className}
  />
  );
};

const Pains: React.FC = () => (
  <Section id="kenapa-ganti" badge={PAINS.badge} title={PAINS.title} sub={PAINS.sub} className="bg-white">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {PAINS.items.map((it) => (
        <div key={it.pain} className="rounded-2xl sm:rounded-3xl stk sm:stk-lg bg-white overflow-hidden flex flex-col">
          <div className="bg-[#fff1ef] border-b-2 border-ink px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-zcoral border-2 border-ink flex items-center justify-center shrink-0">
              <Icon name={it.icon} className="text-[18px] text-white" />
            </span>
            <p className="font-display font-extrabold text-ink text-[16px] sm:text-[17px] leading-snug">“{it.pain}”</p>
          </div>
          <div className="px-4 sm:px-5 py-3 sm:py-4 flex items-start gap-3 flex-1">
            <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-zmint border-2 border-ink flex items-center justify-center shrink-0">
              <Icon name="check" className="text-[18px] text-ink" />
            </span>
            <p className="text-[14px] sm:text-[14.5px] text-ink/80 font-medium leading-relaxed">
              <span className="font-extrabold text-ink">{PAINS.answer}: </span>{it.fix}
            </p>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-8 flex flex-col sm:flex-row gap-3">
      <TrialButton placement="pains" className="bg-zblue text-white px-6 py-3.5 text-[16px]" />
      <a href="#harga" onClick={go('harga')} className="stk-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white text-ink px-5 py-3.5 text-[15px] font-extrabold">
        <Icon name="calculate" className="text-[20px]" /> {CTA.calc}
      </a>
    </div>
  </Section>
);

const Bali: React.FC = () => (
  <Section id="bali" badge={BALI.badge} title={BALI.title} sub={BALI.sub} className="bg-[#fffaf0]">
    <div className="flex flex-wrap gap-2 -mt-4 mb-8">
      {BALI.areas.map((a) => (
        <span key={a} className="inline-flex items-center gap-1 bg-white border-2 border-ink rounded-full px-2.5 py-1 text-[13px] font-bold text-ink">
          <Icon name="location_on" className="text-[15px] text-zcoral" /> {a}
        </span>
      ))}
    </div>
    <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-4 pb-2 sm:pb-0">
      {BALI.photos.map((p, i) => (
        <figure key={p.src} className={`snap-start shrink-0 w-[72%] sm:w-auto relative rounded-2xl stk overflow-hidden bg-white ${i % 2 ? 'sm:rotate-[0.8deg]' : 'sm:-rotate-[0.8deg]'}`}>
          <Photo name={p.src} alt={`Suasana ${p.place}, Bali`} className="w-full aspect-[3/2] object-cover" />
          <figcaption className="absolute bottom-2 left-2 inline-flex items-center gap-1 bg-white/95 border-2 border-ink rounded-lg px-2 py-0.5 text-[12px] font-extrabold text-ink">
            <Icon name="location_on" className="text-[14px] text-zcoral" /> {p.place}
          </figcaption>
        </figure>
      ))}
    </div>
    <p className="mt-3 text-[12px] text-ink/45 font-medium">{BALI.photoNote}</p>
    <div className="mt-8 flex flex-col sm:flex-row gap-3">
      <TrialButton placement="bali" className="bg-zblue text-white px-6 py-3.5 text-[16px]" />
      <a href="#harga" onClick={go('harga')} className="stk-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white text-ink px-5 py-3.5 text-[15px] font-extrabold">
        <Icon name="calculate" className="text-[20px]" /> {CTA.calc}
      </a>
    </div>
  </Section>
);

/* ---------- OTA strip ---------- */

const OtaStrip: React.FC = () => (
  <section className="py-12 sm:py-14 bg-white border-b-[3px] border-ink" aria-labelledby="ota-title">
    <div className="max-w-[1180px] mx-auto px-4 sm:px-8">
      <div className="md:flex md:items-end md:justify-between gap-6">
        <div>
          <h2 id="ota-title" className="font-display font-extrabold text-ink text-[24px] sm:text-[30px] leading-tight">{OTAS.title}</h2>
          <p className="mt-2 text-ink/65 font-medium">{OTAS.sub}</p>
        </div>
      </div>
      <ul className="mt-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[0, 1, 2, 3, 4, 6, 5, 7].map((i) => (
          <li key={i} className="flex items-center gap-2 rounded-xl stk-sm bg-white px-2 py-2">
            <ChannelMark ch={CHANNELS[i]} className="w-8 h-8 rounded-lg border-2 border-ink" />
            <span className="text-[13px] font-bold text-ink truncate">{CHANNELS[i].name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {OTAS.extra.map((x) => (
          <span key={x} className="text-[12.5px] font-bold text-ink/70 bg-[#f0f4f7] rounded-lg px-2.5 py-1">{x}</span>
        ))}
        <a href="/connectivities" className="text-[12.5px] font-extrabold text-white bg-ink rounded-lg px-2.5 py-1">{OTAS.more} →</a>
      </div>
    </div>
  </section>
);

/* ---------- Features & comparison ---------- */

const STATE_STYLE: Record<FeatureState, { icon: string; cls: string }> = {
  yes: { icon: 'check', cls: 'bg-zmint text-ink' },
  soon: { icon: 'schedule', cls: 'bg-zmoon text-ink' },
  no: { icon: 'close', cls: 'bg-[#f0f4f7] text-ink/50' },
  paid: { icon: 'payments', cls: 'bg-[#ffd9d5] text-ink' },
  varies: { icon: 'help', cls: 'bg-[#f0f4f7] text-ink/70' },
};

const Cell: React.FC<{ s: FeatureState; text?: string }> = ({ s, text }) => (
  <span className="inline-flex items-center gap-1.5">
    <span className={`w-6 h-6 rounded-md border-2 border-ink flex items-center justify-center shrink-0 ${STATE_STYLE[s].cls}`}>
      <Icon name={STATE_STYLE[s].icon} className="text-[15px]" />
    </span>
    <span className="text-[13px] font-bold text-ink">{text || COMPARE.legend[s]}</span>
  </span>
);

/** Compact cell for the phone table: icon on top, short label under it. */
const MiniCell: React.FC<{ s: FeatureState; text?: string }> = ({ s, text }) => (
  <>
    <span className={`w-6 h-6 rounded-md border-2 border-ink flex items-center justify-center ${STATE_STYLE[s].cls}`}>
      <Icon name={STATE_STYLE[s].icon} className="text-[15px]" />
    </span>
    <span className="mt-0.5 text-[10.5px] font-bold text-ink/80 leading-tight">{text || COMPARE.legend[s]}</span>
  </>
);


const Compare: React.FC = () => (
  <Section id="bandingkan" badge={COMPARE.badge} title={COMPARE.title} sub={COMPARE.sub} className="bg-[#f6fafd]">
    <div className="sm:hidden bg-white rounded-3xl stk-lg overflow-hidden">
      <div className="grid grid-cols-[1fr_84px_84px] bg-ink text-white text-[10.5px] font-extrabold uppercase tracking-wider">
        <span className="px-3 py-2.5">{COMPARE.col[0]}</span>
        <span className="px-2 py-2.5 bg-zblue text-center">{COMPARE.col[1]}</span>
        <span className="px-2 py-2.5 text-center text-white/70">{COMPARE.colShort}</span>
      </div>
      <ul className="divide-y divide-ink/10">
        {COMPARE.rows.map((r) => (
          <li key={r.f} className="grid grid-cols-[1fr_84px_84px] items-center">
            <span className="px-3 py-2.5 text-[13px] font-bold text-ink leading-snug">{r.f}</span>
            <span className="h-full px-1 py-2 bg-[#eaf2ff]/70 flex flex-col items-center justify-center text-center"><MiniCell s={r.z} text={r.zText} /></span>
            <span className="px-1 py-2 flex flex-col items-center justify-center text-center"><MiniCell s={r.o} /></span>
          </li>
        ))}
      </ul>
    </div>
    <div className="hidden sm:block bg-white rounded-3xl stk-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left">
          <thead>
            <tr className="bg-ink text-white">
              <th scope="col" className="px-4 sm:px-6 py-3.5 text-[13px] font-extrabold uppercase tracking-wider">{COMPARE.col[0]}</th>
              <th scope="col" className="px-4 py-3.5 text-[13px] font-extrabold uppercase tracking-wider bg-zblue">{COMPARE.col[1]}</th>
              <th scope="col" className="px-4 py-3.5 text-[13px] font-extrabold uppercase tracking-wider text-white/70">{COMPARE.col[2]}</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.rows.map((r, i) => (
              <tr key={r.f} className={i % 2 ? 'bg-[#fbfdff]' : 'bg-white'}>
                <th scope="row" className="px-4 sm:px-6 py-3 text-[14px] font-bold text-ink">{r.f}</th>
                <td className="px-4 py-3 bg-[#eaf2ff]/60"><Cell s={r.z} text={r.zText} /></td>
                <td className="px-4 py-3"><Cell s={r.o} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </Section>
);

/* ---------- Switching guide ---------- */

const Steps: React.FC = () => (
  <Section id="cara-pindah" badge={STEPS.badge} title={STEPS.title} sub={STEPS.sub} className="bg-zblue dots-light" dark>
    <div className="grid lg:grid-cols-[1fr_320px] gap-8">
      <ol className="relative space-y-4">
        {STEPS.items.map((s, i) => (
          <li key={s.t} className="relative bg-white rounded-2xl stk-lg p-5 sm:p-6 flex gap-4">
            <span className="w-12 h-12 rounded-xl bg-zmoon border-[2.5px] border-ink flex items-center justify-center font-display font-extrabold text-ink text-[22px] shrink-0">{i + 1}</span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-extrabold text-ink text-[19px] leading-tight">{s.t}</h3>
                <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#eaf2ff] border-2 border-ink rounded-md px-1.5 py-0.5 text-ink">{s.time}</span>
                <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider border-2 border-ink rounded-md px-1.5 py-0.5 text-ink ${s.who === 'us' ? 'bg-zmint' : 'bg-white'}`}>
                  <Icon name={s.who === 'us' ? 'support_agent' : 'person'} className="text-[14px]" /> {s.who === 'us' ? STEPS.us : STEPS.you}
                </span>
              </div>
              <p className="mt-2 text-[14.5px] text-ink/70 font-medium leading-relaxed">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <aside className="space-y-5">
        <div className="hidden lg:block"><MoveScene /></div>
        <div className="bg-zmint rounded-2xl stk-lg p-5">
          <h3 className="font-display font-extrabold text-ink text-[18px] flex items-center gap-2">
            <Icon name="support_agent" /> {STEPS.contactTitle}
          </h3>
          <p className="mt-2 text-[14px] text-ink/80 font-semibold leading-relaxed">{STEPS.contactText}</p>
          <a
            href={SUPPORT.moveMailto}
            onClick={() => track(FUNNEL_EVENTS.migrationHelp, { placement: 'guide' })}
            className="stk-btn mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-ink px-4 py-3 text-[15px] font-extrabold"
          >
            <Icon name="mail" className="text-[18px]" /> {STEPS.contactButton}
          </a>
          <p className="mt-2 text-center text-[12.5px] font-bold text-ink/70">{SUPPORT.email}</p>
        </div>
        <div className="bg-white rounded-2xl stk-lg p-5">
          <h3 className="font-display font-extrabold text-ink text-[18px] flex items-center gap-2">
            <Icon name="checklist" /> {STEPS.checklistTitle}
          </h3>
          <ul className="mt-3 space-y-2">
            {STEPS.checklist.map((c) => (
              <li key={c} className="flex items-start gap-2 text-[14px] font-semibold text-ink">
                <span className="w-5 h-5 rounded border-2 border-ink mt-0.5 shrink-0" /> {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-ink rounded-2xl p-5 border-[3px] border-white/20">
          <div className="flex items-center gap-2">
            <Koala mood="happy" className="w-10 h-10" />
            <span className="font-display font-extrabold text-white">{STEPS.calmTitle}</span>
          </div>
          <p className="mt-2 text-[14px] text-white/80 font-medium leading-relaxed">{STEPS.calm}</p>
        </div>
        <TrialButton placement="guide" className="w-full bg-zmoon text-ink px-5 py-3.5 text-[16px]" />
      </aside>
    </div>
  </Section>
);

/* ---------- Terms ---------- */

const Terms: React.FC = () => (
  <Section id="ketentuan" badge={TERMS.badge} title={TERMS.title} className="bg-white">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
      {TERMS.items.map((t) => (
        <div key={t.t} className="flex gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#eaf2ff] border-2 border-ink flex items-center justify-center shrink-0">
            <Icon name={t.icon} className="text-[20px] text-zblue" />
          </span>
          <div>
            <h3 className="font-display font-extrabold text-ink text-[17px]">{t.t}</h3>
            <p className="mt-1 text-[14px] text-ink/70 font-medium leading-relaxed">{t.d}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

/* ---------- Testimonials (real quotes only; hidden while the list is empty) ---------- */

const Testimonials: React.FC = () =>
  TESTIMONIALS.length ? (
    <Section id="cerita" badge={TESTIMONIALS_COPY.badge} title={TESTIMONIALS_COPY.title} sub={TESTIMONIALS_COPY.sub} className="bg-[#f6fafd]">
      <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-pl-4 pb-3 sm:pb-0">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="snap-start shrink-0 w-[84%] sm:w-auto bg-white rounded-3xl stk-lg overflow-hidden flex flex-col">
            <div className="relative border-b-[3px] border-ink">
              {t.area
                ? <Photo name={t.area.img} alt={t.area.name} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 84vw" className="w-full aspect-[2/1] object-cover block" />
                : <PropertyArt kind={t.kind} className="w-full aspect-[2/1] block" />}
              {t.area && (
                <span className="absolute right-2 bottom-2 rounded-md bg-ink/60 px-1.5 py-0.5 text-[10.5px] font-semibold text-white">{t.area.name}</span>
              )}
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-white stk-sm rounded-full px-2.5 py-0.5 text-[12px] font-extrabold text-ink">
                <Icon name="location_on" className="text-[14px] text-zcoral" /> {t.city}
              </span>
            </div>
            <div className="p-5 flex flex-col flex-1">
<span aria-hidden="true" className="font-display font-extrabold text-zblue text-[44px] leading-[0.6] h-5">“</span>
              <blockquote className="mt-2 text-ink text-[15px] font-semibold leading-relaxed flex-1">{t.quote}</blockquote>
              <figcaption className="mt-4 pt-3 border-t-2 border-dashed border-ink/20">
                <p className="font-display font-extrabold text-ink">{t.name}</p>
                <p className="text-[13px] text-ink/60 font-semibold">{t.role ? `${t.role}, ` : ''}{t.property}</p>
                {t.link && <a href={t.link} target="_blank" rel="noopener noreferrer" className="text-[12.5px] font-bold text-zblue underline">Lihat properti</a>}
              </figcaption>
            </div>
          </figure>
        ))}
        <div className="snap-start shrink-0 w-[84%] sm:w-auto relative rounded-3xl stk-lg overflow-hidden min-h-[380px] flex">
          <Photo name={TESTIMONIALS_COPY.nextPhoto} alt="" sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 84vw" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/5" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-white stk-sm rounded-full px-2.5 py-0.5 text-[12px] font-extrabold text-ink">
            <Icon name="location_on" className="text-[14px] text-zcoral" /> {TESTIMONIALS_COPY.nextPlace}
          </span>
          <div className="relative mt-auto p-6 flex flex-col items-start gap-3">
            <p className="font-display font-extrabold text-white text-[24px] leading-tight">{TESTIMONIALS_COPY.nextTitle}</p>
            <p className="text-[14.5px] text-white/85 font-medium">{TESTIMONIALS_COPY.nextSub}</p>
            <TrialButton placement="testimonials" className="mt-1 bg-zmoon text-ink px-5 py-3.5 text-[15px]">
              {CTA.trial} <Icon name="arrow_forward" className="text-[18px]" />
            </TrialButton>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[12px] text-ink/45 font-semibold">{TESTIMONIALS_COPY.artNote}</p>
      <div className="mt-8 bg-ink rounded-3xl p-5 sm:p-6">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-zmoon">{ABOUT.title}</p>
        <ul className="mt-3 grid sm:grid-cols-3 gap-4">
          {ABOUT.facts.map((f) => (
            <li key={f.big} className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-white/10 border-2 border-white/25 flex items-center justify-center shrink-0">
                <Icon name={f.icon} className="text-[20px] text-white" />
              </span>
              <span>
                <span className="block font-display font-extrabold text-white text-[17px] leading-tight">{f.big}</span>
                <span className="block mt-0.5 text-[13px] font-semibold text-white/65">{f.small}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 pt-3 border-t border-white/15 text-[12px] font-semibold text-white/55">{ABOUT.legal}</p>
      </div>
    </Section>
  ) : null;

/** One line under the hero buttons: who already uses Zleeper, with a jump to their stories. */
const HeroProof: React.FC = () =>
  TESTIMONIALS.length ? (
    <a href="#cerita" onClick={go('cerita')} className="mt-5 flex items-center gap-3 group w-fit">
      <span className="flex -space-x-3 shrink-0">
        {TESTIMONIALS.filter((t) => t.city.includes('Bali')).map((t) => (
          <span key={t.name} className="w-10 h-10 rounded-full border-[2.5px] border-ink overflow-hidden bg-white">
            {t.area
              ? <Photo name={t.area.img} alt="" sizes="40px" className="w-full h-full object-cover block" />
              : <PropertyArt kind={t.kind} className="w-full h-full block" />}
          </span>
        ))}
      </span>
      <span className="text-[14px] font-bold text-ink/80 leading-snug">
        {TESTIMONIALS_COPY.proof}{' '}
        <span className="text-zblue underline group-hover:no-underline whitespace-nowrap">{TESTIMONIALS_COPY.proofLink} →</span>
      </span>
    </a>
  ) : null;

/* ---------- FAQ ---------- */

const Faq: React.FC = () => (
  <Section id="faq" badge={FAQ.badge} title={FAQ.title} className="bg-[#f6fafd]">
    <div className="grid md:grid-cols-2 gap-3 items-start">
      {FAQ.items.map((f, i) => (
        <details
          key={f.q}
          className="group bg-white rounded-2xl stk p-0 open:shadow-[5px_5px_0_#0058bc]"
          onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track(FUNNEL_EVENTS.faqOpened, { question: i }, `faq${i}`)}
        >
          <summary className="cursor-pointer list-none flex items-start gap-3 px-5 py-4 font-bold text-ink text-[15.5px]">
            <span className="flex-1">{f.q}</span>
            <Icon name="add" className="text-[22px] transition-transform group-open:rotate-45" />
          </summary>
          <p className="px-5 pb-5 -mt-1 text-[14.5px] text-ink/70 font-medium leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  </Section>
);

/* ---------- Final CTA, footer, mobile bar ---------- */

const Final: React.FC = () => (
  <section className="relative py-16 sm:py-24 bg-ink stars-bg overflow-hidden">
    <div className="max-w-[900px] mx-auto px-4 sm:px-8 text-center">
      <Koala mood="happy" className="w-20 h-20 mx-auto animate-bob" />
      <h2 className="mt-5 font-display font-extrabold text-white text-[32px] sm:text-[48px] leading-[1.08] tracking-tight">{FINAL.title}</h2>
      <p className="mt-4 text-white/75 text-[17px] font-medium">{FINAL.sub}</p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <TrialButton placement="final" className="bg-zmoon text-ink px-7 py-4 text-[17px]" />
        <a href="#harga" onClick={go('harga')} className="stk-btn inline-flex items-center justify-center rounded-xl bg-white text-ink px-6 py-4 text-[16px] font-extrabold">{CTA.calc}</a>
      </div>
      <p className="mt-3 text-white/60 text-[12.5px] font-semibold">{CTA.cardNote}</p>
      <AskLink placement="final" dark className="mt-3" />
      <p className="mt-5 text-white/55 text-[13px] font-bold">{FINAL.small}</p>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t-[3px] border-ink pb-24 md:pb-0">
    <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row gap-4 sm:items-center">
      <div className="flex items-center gap-2">
        <ZleeperLogo className="w-8 h-8" />
        <span className="text-[14px] font-bold text-ink/70">{FOOTER.line}</span>
      </div>
      <nav className="sm:ml-auto flex flex-wrap gap-4 text-[14px] font-bold text-ink/70">
        <a href="/" className="hover:text-ink">{FOOTER.home}</a>
        <a href="/blog/hotel-channel-manager-vs-pms/" className="hover:text-ink">{FOOTER.blog}</a>
        <a href="/privacy-policy" className="hover:text-ink">{FOOTER.privacy}</a>
        <a href="/terms-of-service" className="hover:text-ink">{FOOTER.terms}</a>
        <button onClick={openCookieSettings} className="hover:text-ink">{cookieCopy('id').settings}</button>
        <a href="mailto:support@zleeperglobal.com" className="hover:text-ink">support@zleeperglobal.com</a>
      </nav>
    </div>
    <p className="max-w-[1180px] mx-auto px-4 sm:px-8 pb-2 text-[12px] text-ink/55 font-semibold">{FOOTER.legal}</p>
    <p className="max-w-[1180px] mx-auto px-4 sm:px-8 pb-6 text-[11px] text-ink/40 font-medium">
      Foto: {PHOTO_CREDITS.map((c, i) => (
        <React.Fragment key={c.place}>
          {i ? ' · ' : ''}
          <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{c.place}, {c.author} ({c.license})</a>
        </React.Fragment>
      ))}, via Wikimedia Commons.
    </p>
  </footer>
);

/** Phones: trial CTA always in reach, plus the optional Zleepi helper. */
const MobileBar: React.FC<{ onZleepi: () => void }> = ({ onZleepi }) => (
  <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-[3px] border-ink px-3 py-2.5 flex gap-2">
    <TrialButton placement="mobile_bar" className="flex-1 bg-zblue text-white py-3 text-[15px]" />
    <a href="#harga" onClick={go('harga')} className="stk-btn rounded-xl bg-white text-ink px-3 py-3 text-[14px] font-extrabold flex items-center" aria-label={CTA.calc}>
      <Icon name="calculate" />
    </a>
    <button type="button" onClick={onZleepi} className="stk-btn rounded-xl bg-zmoon px-2 flex items-center" aria-label={ZLEEPI.open}>
      <Koala className="w-8 h-8" />
    </button>
  </div>
);

export const SwitchPage: React.FC = () => {
  const [zleepi, setZleepi] = useState(false);

  // Meta Pixel only after the visitor accepts advertising cookies (src/consent).
  useEffect(
    () =>
      startMetaPixelWithConsent(() =>
        window.fbq?.('track', 'ViewContent', { content_name: 'Alternatif channel manager hotel' }),
      ),
    [],
  );

  // Anonymous cookie banner statistics (src/consent/measure.ts): once per page load.
  useEffect(measurePageLoad, []);
  // Where the visitor first came from, kept only with advertising consent (src/tracking/firstTouch.ts).
  useEffect(captureFirstTouch, []);

  // Hash links from ads or other pages (e.g. #harga) land on the right section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6fafd] text-ink font-sans">
      <Header />
      <main>
        <Hero />
        <OtaStrip />
        <Pains />
        <Testimonials />
        <Section id="harga" badge={CALC.badge} title={CALC.title} sub={CALC.sub} className="bg-white">
          <Calculator />
        </Section>
        <Compare />
        <Section id="tampilan" badge={SHOTS.badge} title={SHOTS.title} sub={SHOTS.sub} className="bg-[#eaf2ff] dots-blue">
          <Shots />
        </Section>
        <Steps />
        <Bali />
        <Section id="simulasi" badge={DEMO.badge} title={DEMO.title} sub={DEMO.sub} className="bg-white dots-ink">
          <Demo />
        </Section>
        <Terms />
        <Faq />
        <Final />
      </main>
      <Footer />
      <MobileBar onZleepi={() => setZleepi(true)} />
      {!zleepi && (
        <button
          type="button"
          onClick={() => setZleepi(true)}
          className="hidden md:flex fixed z-40 right-6 bottom-6 items-center gap-2 stk-btn bg-white rounded-full pl-1.5 pr-4 py-1.5 font-extrabold text-ink text-[14px]"
        >
          <Koala className="w-9 h-9" /> {ZLEEPI.open}
        </button>
      )}
      <ZleepiHelper open={zleepi} onClose={() => setZleepi(false)} />
      <CookieBanner lang="id" />
    </div>
  );
};
