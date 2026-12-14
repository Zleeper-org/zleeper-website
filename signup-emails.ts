// Branded emails for the free sign-up flow (verification code + account ready).
// Built with tables and inline styles so they render the same in Gmail, Outlook and Apple Mail.
// Every email also has a plain-text version for apps that block HTML.

export type EmailLang = "en" | "id";
export type Email = { subject: string; text: string; html: string };

const CRS_URL = "https://crs.zleeperglobal.com";
const SALES = "sales@zleeperglobal.com";

const C = { ink: "#0a1f44", blue: "#0058bc", moon: "#ffc83d", mint: "#2fd99a", page: "#eaf1fb", muted: "#5b6b86" };
const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Site address used for the logo image. Override with SITE_URL (e.g. for local previews). */
const siteUrl = (override?: string) => (override || process.env.SITE_URL || "https://zleeperglobal.com").replace(/\/$/, "");

const T = {
  en: {
    code: {
      subject: (c: string) => `Your Zleeper code: ${c}`,
      preheader: "Enter this code on the sign-up page. It's valid for 10 minutes.",
      tag: "Verify your email",
      title: "Here's your code",
      titleName: (n: string) => `Hi ${n}, here's your code`,
      intro: "Enter this code on the Zleeper sign-up page to verify your email.",
      valid: "Valid for 10 minutes",
      ignore: "Didn't try to sign up? You can safely ignore this email. Nobody can use your email without this code.",
    },
    welcome: {
      subject: "Your Zleeper account is ready",
      preheader: "Log in now with the email and password you just created.",
      tag: "Account created",
      title: "You're all set!",
      titleName: (n: string) => `You're all set, ${n}!`,
      intro: "Your free Zleeper account is ready. Log in with the email below and the password you created.",
      loginEmail: "Login email",
      password: "Password",
      passwordValue: "The one you created",
      button: "Log in to Zleeper CRS",
      forgot: "Forgot your password?",
      reset: "Reset it here",
      stepsTitle: "What to do first",
      steps: [
        ["Add your property", "Rooms, rates and photos, in a few minutes."],
        ["Connect your channels", "Booking.com, Agoda, Airbnb and more, all in one calendar."],
        ["Get free setup help", "Reply to this email and our team will set it up with you."],
      ] as [string, string][],
      help: "Questions? Just reply to this email.",
    },
    footer: "Zleeper · Channel manager and front office",
    why: "You're receiving this because this email was used to sign up at zleeperglobal.com.",
  },
  id: {
    code: {
      subject: (c: string) => `Kode Zleeper Anda: ${c}`,
      preheader: "Masukkan kode ini di halaman pendaftaran. Berlaku 10 menit.",
      tag: "Verifikasi email Anda",
      title: "Ini kode Anda",
      titleName: (n: string) => `Halo ${n}, ini kode Anda`,
      intro: "Masukkan kode ini di halaman pendaftaran Zleeper untuk memverifikasi email Anda.",
      valid: "Berlaku 10 menit",
      ignore: "Tidak merasa mendaftar? Abaikan saja email ini. Tidak ada yang bisa memakai email Anda tanpa kode ini.",
    },
    welcome: {
      subject: "Akun Zleeper Anda sudah siap",
      preheader: "Masuk sekarang dengan email dan kata sandi yang baru Anda buat.",
      tag: "Akun berhasil dibuat",
      title: "Semua sudah siap!",
      titleName: (n: string) => `Semua sudah siap, ${n}!`,
      intro: "Akun Zleeper gratis Anda sudah siap. Masuk dengan email di bawah ini dan kata sandi yang Anda buat.",
      loginEmail: "Email login",
      password: "Kata sandi",
      passwordValue: "Yang Anda buat saat mendaftar",
      button: "Masuk ke Zleeper CRS",
      forgot: "Lupa kata sandi?",
      reset: "Atur ulang di sini",
      stepsTitle: "Langkah pertama",
      steps: [
        ["Tambahkan properti Anda", "Kamar, harga dan foto, hanya beberapa menit."],
        ["Hubungkan channel Anda", "Booking.com, Agoda, Airbnb dan lainnya, dalam satu kalender."],
        ["Dapatkan bantuan setup gratis", "Balas email ini dan tim kami akan membantu Anda."],
      ] as [string, string][],
      help: "Ada pertanyaan? Cukup balas email ini.",
    },
    footer: "Zleeper · Channel manager dan front office",
    why: "Anda menerima email ini karena email ini dipakai untuk mendaftar di zleeperglobal.com.",
  },
};

/** The shared frame: page background, logo, white card with an ink border, footer. */
function frame(opts: { lang: EmailLang; preheader: string; body: string; site?: string }) {
  const t = T[opts.lang];
  const logo = `${siteUrl(opts.site)}/email/zleeper-logo.png`;
  return `<!DOCTYPE html>
<html lang="${opts.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Zleeper</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;">
    <tr><td style="padding:0 4px 20px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td style="vertical-align:middle;"><img src="${logo}" width="44" height="44" alt="" style="display:block;border:0;border-radius:12px;"></td>
        <td style="vertical-align:middle;padding-left:10px;font-family:${FONT};font-size:24px;font-weight:800;color:${C.ink};letter-spacing:-0.5px;">Zleeper</td>
      </tr></table>
    </td></tr>
    <tr><td style="background:#ffffff;border:3px solid ${C.ink};border-radius:24px;padding:32px 28px;font-family:${FONT};color:${C.ink};">
${opts.body}
    </td></tr>
    <tr><td style="padding:22px 8px 0;font-family:${FONT};font-size:12px;line-height:18px;color:${C.muted};text-align:center;">
      <strong style="color:${C.ink};">${esc(t.footer)}</strong><br>${esc(t.why)}
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

const tag = (text: string, bg: string) =>
  `<span style="display:inline-block;background:${bg};border:2px solid ${C.ink};border-radius:8px;padding:4px 10px;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${C.ink};">${esc(text)}</span>`;

export function codeEmail(lang: EmailLang, code: string, site?: string, firstName?: string): Email {
  const t = T[lang].code;
  const title = firstName ? t.titleName(firstName) : t.title;
  const spaced = code.split("").join(" ");
  const body = `
      ${tag(t.tag, C.mint)}
      <h1 style="margin:18px 0 8px;font-size:30px;line-height:36px;font-weight:800;color:${C.ink};">${esc(title)}</h1>
      <p style="margin:0 0 24px;font-size:16px;line-height:24px;color:${C.muted};">${esc(t.intro)}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td align="center" style="background:${C.moon};border:3px solid ${C.ink};border-radius:18px;padding:22px 12px;">
          <div style="font-family:'Courier New',Courier,monospace;font-size:40px;line-height:44px;font-weight:800;letter-spacing:6px;color:${C.ink};">${esc(spaced)}</div>
          <div style="margin-top:8px;font-size:13px;font-weight:700;color:${C.ink};">&#9201; ${esc(t.valid)}</div>
        </td></tr>
      </table>
      <p style="margin:24px 0 0;padding-top:18px;border-top:2px dashed #d5deeb;font-size:13px;line-height:20px;color:${C.muted};">${esc(t.ignore)}</p>`;
  return {
    subject: t.subject(code),
    html: frame({ lang, preheader: t.preheader, body, site }),
    text: [title, "", `${t.intro}`, "", code, `(${t.valid})`, "", t.ignore, "", "Zleeper"].join("\n"),
  };
}

export function welcomeEmail(lang: EmailLang, email: string, site?: string, firstName?: string): Email {
  const t = T[lang].welcome;
  const title = firstName ? t.titleName(firstName) : t.title;
  const loginUrl = `${CRS_URL}/login`;
  const resetUrl = `${CRS_URL}/forgot-password`;
  const row = (label: string, value: string, last = false, breakAll = false) => `
        <tr><td style="padding:12px 16px;${last ? "" : "border-bottom:2px solid #e3e9f3;"}font-size:13px;color:${C.muted};white-space:nowrap;">${esc(label)}</td>
            <td align="right" style="padding:12px 16px;${last ? "" : "border-bottom:2px solid #e3e9f3;"}font-size:14px;font-weight:800;color:${C.ink};${breakAll ? "word-break:break-all;" : ""}">${value}</td></tr>`;
  const steps = t.steps
    .map(
      ([title, desc], i) => `
        <tr>
          <td style="vertical-align:top;padding:0 12px 14px 0;width:32px;">
            <div style="width:30px;height:30px;line-height:30px;text-align:center;background:${i === 0 ? C.moon : "#ffffff"};border:2px solid ${C.ink};border-radius:9px;font-size:14px;font-weight:800;color:${C.ink};">${i + 1}</div>
          </td>
          <td style="vertical-align:top;padding:0 0 14px;">
            <div style="font-size:15px;font-weight:800;color:${C.ink};">${esc(title)}</div>
            <div style="font-size:13px;line-height:19px;color:${C.muted};">${esc(desc)}</div>
          </td>
        </tr>`,
    )
    .join("");
  const body = `
      ${tag(t.tag, C.mint)}
      <h1 style="margin:18px 0 8px;font-size:30px;line-height:36px;font-weight:800;color:${C.ink};">${esc(title)}</h1>
      <p style="margin:0 0 22px;font-size:16px;line-height:24px;color:${C.muted};">${esc(t.intro)}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px solid ${C.ink};border-radius:14px;border-collapse:separate;">
        ${row(t.loginEmail, `<a href="mailto:${esc(email)}" style="color:${C.ink};text-decoration:none;">${esc(email)}</a>`, false, true)}
        ${row(t.password, esc(t.passwordValue), true)}
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
        <tr><td align="center" style="background:${C.moon};border:3px solid ${C.ink};border-radius:14px;">
          <a href="${loginUrl}" style="display:block;padding:16px 20px;font-size:17px;font-weight:800;color:${C.ink};text-decoration:none;">${esc(t.button)} &rarr;</a>
        </td></tr>
      </table>
      <p style="margin:12px 0 0;text-align:center;font-size:13px;color:${C.muted};">${esc(t.forgot)} <a href="${resetUrl}" style="color:${C.blue};font-weight:700;">${esc(t.reset)}</a></p>
      <div style="margin:28px 0 16px;border-top:2px dashed #d5deeb;"></div>
      <div style="margin:0 0 14px;font-size:13px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${C.blue};">${esc(t.stepsTitle)}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}
      </table>
      <p style="margin:6px 0 0;font-size:14px;line-height:21px;color:${C.ink};font-weight:700;">${esc(t.help)}</p>`;
  return {
    subject: t.subject,
    html: frame({ lang, preheader: t.preheader, body, site }),
    text: [
      title,
      "",
      t.intro,
      "",
      `${t.loginEmail}: ${email}`,
      `${t.password}: ${t.passwordValue}`,
      "",
      `${t.button}: ${loginUrl}`,
      `${t.forgot} ${resetUrl}`,
      "",
      `${t.stepsTitle}:`,
      ...t.steps.map(([a, b], i) => `${i + 1}. ${a}: ${b}`),
      "",
      t.help,
      `${SALES}`,
      "",
      "Zleeper",
    ].join("\n"),
  };
}
