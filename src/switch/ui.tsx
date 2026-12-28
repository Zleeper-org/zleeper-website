import React from 'react';

/** Fills {name} placeholders. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));

/** Rupiah, rounded to the nearest thousand: "Rp 1.500.000". */
export const idr = (n: number) => `${n < 0 ? '−' : ''}Rp${Math.abs(Math.round(n / 1000) * 1000).toLocaleString('id-ID')}`;

export const Icon: React.FC<{ name: string; className?: string }> = ({ name, className = '' }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{name}</span>
);

export const Badge: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] stk-sm ${
      dark ? 'bg-white text-ink' : 'bg-ink text-white'
    }`}
  >
    <span className="w-2 h-2 rounded-full bg-zmoon" />
    {children}
  </span>
);

export const Section: React.FC<{
  id?: string;
  badge?: string;
  title: string;
  sub?: string;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ id, badge, title, sub, dark, className = '', children }) => (
  <section id={id} className={`scroll-mt-20 py-16 sm:py-24 border-b-[3px] border-ink ${className}`}>
    <div className="max-w-[1180px] mx-auto px-4 sm:px-8">
      <div className="max-w-[760px]">
        {badge && <Badge dark={dark}>{badge}</Badge>}
        <h2 className={`mt-5 font-display font-extrabold tracking-tight leading-[1.08] text-[30px] sm:text-[42px] lg:text-[48px] ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
        </h2>
        {sub && <p className={`mt-4 text-[16px] sm:text-[18px] font-medium ${dark ? 'text-white/80' : 'text-ink/70'}`}>{sub}</p>}
      </div>
      <div className="mt-10 sm:mt-12">{children}</div>
    </div>
  </section>
);
