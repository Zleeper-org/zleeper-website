import React from 'react';
import { StickerHeading } from '../home/ui';
import { useSiteCopy, useLocale } from '../i18n';
import { fill } from '../home/copy';

interface BlogPreviewSectionProps {
  onOpenTop5OtasArticle?: () => void;
  onOpenPmsVsCmArticle?: () => void;
  onOpenBenefitsArticle?: () => void;
  onOpenHowItWorksArticle?: () => void;
  onOpenWhatIsArticle: () => void;
  onOpenWhyUseArticle: () => void;
  onOpenBlogHub?: () => void;
}

export const BlogPreviewSection: React.FC<BlogPreviewSectionProps> = ({
  onOpenTop5OtasArticle,
  onOpenPmsVsCmArticle,
  onOpenBenefitsArticle,
  onOpenHowItWorksArticle,
  onOpenWhatIsArticle,
  onOpenWhyUseArticle,
  onOpenBlogHub,
}) => {
  const B = useSiteCopy().blog;
  const locale = useLocale();
  const fmtDate = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  const articles = [
    {
      onClick: onOpenTop5OtasArticle || onOpenBlogHub,
      label: B.articles[0].label,
      read: fill(B.minRead, { n: 8 }),
      title: B.articles[0].title,
      desc: B.articles[0].desc,
      icon: 'travel_explore',
      chip: B.articles[0].chip,
      date: fmtDate('2026-02-26'),
      band: 'bg-zmoon',
    },
    {
      onClick: onOpenPmsVsCmArticle || onOpenBlogHub,
      label: B.articles[1].label,
      read: fill(B.minRead, { n: 8 }),
      title: B.articles[1].title,
      desc: B.articles[1].desc,
      icon: 'compare_arrows',
      chip: B.articles[1].chip,
      date: fmtDate('2026-02-23'),
      band: 'bg-zblue',
    },
    {
      onClick: onOpenBenefitsArticle || onOpenBlogHub,
      label: B.articles[2].label,
      read: fill(B.minRead, { n: 9 }),
      title: B.articles[2].title,
      desc: B.articles[2].desc,
      icon: 'verified',
      chip: B.articles[2].chip,
      date: fmtDate('2026-02-22'),
      band: 'bg-zmint',
    },
    {
      onClick: onOpenHowItWorksArticle || onOpenWhatIsArticle,
      label: B.articles[3].label,
      read: fill(B.minRead, { n: 8 }),
      title: B.articles[3].title,
      desc: B.articles[3].desc,
      icon: 'device_hub',
      chip: B.articles[3].chip,
      date: fmtDate('2026-02-21'),
      band: 'bg-[#ffb3c7]',
    },
    {
      onClick: onOpenWhatIsArticle,
      label: B.articles[4].label,
      read: fill(B.minRead, { n: 7 }),
      title: B.articles[4].title,
      desc: B.articles[4].desc,
      icon: 'schema',
      chip: B.articles[4].chip,
      date: fmtDate('2026-02-10'),
      band: 'bg-[#b9a6ff]',
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 bg-[#fff7e0] dots-ink border-b-[3px] border-ink" id="insights">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] stk-sm mb-5 bg-ink text-white">
              <span className="w-2 h-2 rounded-full bg-zmoon" />
              {B.badge}
            </span>
            <StickerHeading lead={B.lead} pop={B.pop} />
            <p className="mt-4 text-ink/70 text-[16px] sm:text-[17px] font-medium leading-relaxed">
              {B.sub}
            </p>
          </div>
          <button
            onClick={onOpenBlogHub || onOpenTop5OtasArticle || onOpenPmsVsCmArticle}
            className="stk-btn self-start md:self-auto bg-white text-ink rounded-xl px-4 py-2.5 text-[14px] font-extrabold inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">auto_stories</span>
            {fill(B.all, { n: 6 })}
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <button
              key={a.title}
              type="button"
              onClick={a.onClick}
              className={`group text-left bg-white rounded-3xl stk-lg overflow-hidden flex flex-col transition-transform hover:-translate-y-1.5 ${i === 0 ? 'md:col-span-2' : ''} ${i % 2 ? 'lg:rotate-[0.5deg]' : 'lg:-rotate-[0.5deg]'}`}
            >
              <div className={`${a.band} dots-light h-24 border-b-[3px] border-ink flex items-center justify-between px-4`}>
                <span className="w-12 h-12 rounded-xl bg-white stk-sm flex items-center justify-center group-hover:animate-wiggle">
                  <span className="material-symbols-outlined text-[26px] text-ink">{a.icon}</span>
                </span>
                <span className="bg-white stk-sm rounded-md px-2 py-0.5 text-[11px] font-extrabold text-ink flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">timer</span>
                  {a.read}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="self-start bg-ink text-white rounded-md px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider">{a.label}</span>
                <h3 className={`mt-3 font-display font-extrabold text-ink leading-snug ${i === 0 ? 'text-[22px] sm:text-[28px]' : 'text-[19px]'} group-hover:text-zblue transition-colors`}>{a.title}</h3>
                <p className="mt-2 text-ink/65 text-[13.5px] font-medium leading-relaxed line-clamp-3">{a.desc}</p>
                <div className="mt-auto pt-5 flex items-center justify-between gap-2">
                  <span className="text-[13px] font-extrabold text-zblue flex items-center gap-1">
                    {B.read}
                    <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </span>
                  <span className="text-[11px] text-ink/45 font-bold">{a.date}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
