import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { isGuestPage, onOpenCookieSettings, readConsent, saveConsent } from './consent';
import { measureBannerShown, measureChoice } from './measure';

// The cookie banner: asks once (no choice saved yet), and again from "Cookie settings".
// Accept and Reject are equally easy, as EU rules require. Bottom left: the chat button
// floats bottom right.

type Copy = { title: string; text: string; privacy: string; accept: string; reject: string; settings: string };

const COPY: Record<string, Copy> = {
  en: {
    title: 'Cookies',
    text: 'We use essential cookies to run this site. With your OK, we also use Google and Meta advertising cookies to measure our ads. You can change your choice at any time in Cookie settings.',
    privacy: 'Privacy Policy',
    accept: 'Accept',
    reject: 'Reject',
    settings: 'Cookie settings',
  },
  id: {
    title: 'Cookie',
    text: 'Kami memakai cookie penting agar situs ini berjalan. Dengan izin Anda, kami juga memakai cookie iklan Google dan Meta untuk mengukur iklan kami. Anda dapat mengubah pilihan kapan saja di Pengaturan cookie.',
    privacy: 'Kebijakan Privasi',
    accept: 'Terima',
    reject: 'Tolak',
    settings: 'Pengaturan cookie',
  },
  vi: {
    title: 'Cookie',
    text: 'Chúng tôi dùng cookie thiết yếu để trang web hoạt động. Nếu bạn đồng ý, chúng tôi cũng dùng cookie quảng cáo của Google và Meta để đo lường quảng cáo. Bạn có thể thay đổi lựa chọn bất cứ lúc nào trong Cài đặt cookie.',
    privacy: 'Chính sách quyền riêng tư',
    accept: 'Chấp nhận',
    reject: 'Từ chối',
    settings: 'Cài đặt cookie',
  },
  'zh-CN': {
    title: 'Cookie',
    text: '我们使用必要的 Cookie 来运行本网站。经您同意后，我们还会使用 Google 和 Meta 的广告 Cookie 来衡量广告效果。您可以随时在“Cookie 设置”中更改选择。',
    privacy: '隐私政策',
    accept: '接受',
    reject: '拒绝',
    settings: 'Cookie 设置',
  },
  es: {
    title: 'Cookies',
    text: 'Usamos cookies esenciales para que este sitio funcione. Con tu permiso, también usamos cookies publicitarias de Google y Meta para medir nuestros anuncios. Puedes cambiar tu elección en cualquier momento en Configuración de cookies.',
    privacy: 'Política de privacidad',
    accept: 'Aceptar',
    reject: 'Rechazar',
    settings: 'Configuración de cookies',
  },
  fr: {
    title: 'Cookies',
    text: 'Nous utilisons des cookies essentiels au fonctionnement de ce site. Avec votre accord, nous utilisons aussi des cookies publicitaires de Google et Meta pour mesurer nos annonces. Vous pouvez modifier votre choix à tout moment dans Paramètres des cookies.',
    privacy: 'Politique de confidentialité',
    accept: 'Accepter',
    reject: 'Refuser',
    settings: 'Paramètres des cookies',
  },
  de: {
    title: 'Cookies',
    text: 'Wir verwenden notwendige Cookies, damit diese Website funktioniert. Mit Ihrer Zustimmung nutzen wir außerdem Werbe-Cookies von Google und Meta, um unsere Anzeigen zu messen. Sie können Ihre Wahl jederzeit in den Cookie-Einstellungen ändern.',
    privacy: 'Datenschutzerklärung',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
    settings: 'Cookie-Einstellungen',
  },
  ja: {
    title: 'Cookie',
    text: '当サイトの運営には必須の Cookie を使用しています。同意いただいた場合は、広告の効果測定のために Google と Meta の広告 Cookie も使用します。選択は「Cookie 設定」からいつでも変更できます。',
    privacy: 'プライバシーポリシー',
    accept: '同意する',
    reject: '拒否する',
    settings: 'Cookie 設定',
  },
};

export const cookieCopy = (lang: string): Copy => COPY[lang] || COPY[lang.split('-')[0]] || COPY.en;

/** lang: the page's language; by default the site's chosen language. */
export const CookieBanner: React.FC<{ lang?: string }> = ({ lang }) => {
  const { currentLang } = useLanguage();
  const [open, setOpen] = useState(() => !isGuestPage() && readConsent() === null);
  // "new": opened on its own for a visitor with no saved choice; "settings": from Cookie settings.
  const [origin, setOrigin] = useState<'new' | 'settings'>('new');
  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setOrigin('settings');
        setOpen(true);
      }),
    [],
  );
  useEffect(() => {
    if (open) measureBannerShown(origin);
  }, [open, origin]);
  if (!open) return null;

  const c = cookieCopy(lang || currentLang);
  const choose = (consent: 'granted' | 'denied') => {
    saveConsent(consent);
    measureChoice(consent, origin);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={c.title}
      className="fixed z-[70] inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md bg-white text-slate-800 rounded-3xl border border-slate-200 shadow-2xl p-5"
    >
      <p className="font-extrabold text-slate-900 flex items-center gap-2">
        <span className="material-symbols-outlined text-[20px] text-[#0058bc]">cookie</span>
        {c.title}
      </p>
      <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
        {c.text}{' '}
        <a href="/privacy-policy#cookies" className="font-bold text-[#0058bc] hover:underline">
          {c.privacy}
        </a>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => choose('granted')}
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#0058bc] hover:bg-[#004493] text-white text-sm font-extrabold transition-colors"
        >
          {c.accept}
        </button>
        <button
          onClick={() => choose('denied')}
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-700 text-white text-sm font-extrabold transition-colors"
        >
          {c.reject}
        </button>
      </div>
    </div>
  );
};
