import { useLanguage } from '../context/LanguageContext';
import * as vi from '../i18n/vi';
import * as zh from '../i18n/zh';
import * as es from '../i18n/es';
import * as fr from '../i18n/fr';
import * as de from '../i18n/de';
import * as ja from '../i18n/ja';

// Copy for the redesigned homepage sections. English and Indonesian live here;
// the other languages are in src/i18n/<lang>.ts.
const en = {
  hero: {
    tag: 'Channel manager + front office',
    s1: 'Reservations from',
    s2: '300+ channels?',
    s3: 'One calendar',
    s4: 'keeps them in sync.',
    sub: 'Zleeper connects your property to Booking.com, Agoda, Airbnb, Expedia, Traveloka and hundreds more. A reservation lands on one channel, and every other channel updates in seconds.',
    trial: 'Start 14-day free trial',
    demo: 'See a live demo',
    noCard: 'No credit card needed · Set up in under 10 minutes',
    hubTitle: 'Zleeper calendar',
    live: 'Live',
    newRes: 'New reservation',
    synced: 'Availability sent to {n} channels',
    tapHint: 'Tap any channel to send a test reservation',
    rooms: ['Deluxe', 'Superior', 'Family', 'Villa'],
    nights: '{n} nights',
    night: '1 night',
    oneLess: '−1 room',
    ok: 'synced',
    proof: ['2,500+ properties', '4.9/5 on Capterra & G2', 'Free setup & data migration'],
  },
  ticker: 'Connected to',
  features: {
    k1: 'Front desk chores,',
    k2: 'handled.',
    sub: 'Rates, reservations, direct sales and reports in one place. Try them right here.',
    rate: {
      tag: 'Rate manager',
      title: 'Change a rate once',
      desc: 'Set your base rate and Zleeper sends the right price to every channel, with your markup for each one.',
      base: 'Base rate',
      direct: 'Your website',
      tonight: 'per night',
    },
    cal: {
      tag: 'Front office',
      title: 'Every reservation, one calendar',
      desc: 'Walk-ins, OTA guests and direct guests side by side. Click an empty night to add a walk-in, click a guest to check them in.',
      walkIn: 'Walk-in',
      inHouse: 'In house',
      arriving: 'Arriving',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    direct: {
      tag: 'Booking engine',
      title: 'Keep the commission',
      desc: 'Guests who reserve on your own website pay you directly. No 15–20% cut to an OTA.',
      nights: 'Nights',
      rate: 'Nightly rate',
      viaOta: 'Through an OTA (18%)',
      viaDirect: 'On your website',
      keep: 'You keep {x} more',
    },
    reports: {
      tag: 'Reports',
      title: 'Know which channel pays',
      desc: 'Revenue, room nights and average rate for every channel, updated live.',
      tabs: ['Revenue', 'Room nights', 'Avg. rate'],
    },
  },
  night: {
    k1: 'Zleeper works',
    k2: 'the night shift.',
    sub: "Reservations don't stop at 6 pm. While you sleep, Zleeper accepts them, closes the room everywhere else and has the guest list ready by breakfast.",
    drag: 'Drag through the night',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Reservation · Deluxe, 2 nights', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Cancellation · room reopened on 9 channels', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Reservation · Villa, 4 nights', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Date change · moved to Friday', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Reservation · Superior, 1 night', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Morning report sent · 3 arrivals, 2 departures', kind: 'report' },
    ],
    asleep: 'You: asleep',
    awake: 'You: good morning ☀️',
    stats: ['0 double reservations', '9 channels updated', '0 extranets opened'],
  },
  metro: {
    k1: '300+ channels,',
    k2: 'one connection.',
    sub: 'OTAs, wholesalers, metasearch and GDS, all on the same line. Connect once and Zleeper keeps every one of them up to date.',
    lines: {
      ota: 'OTAs',
      vr: 'Vacation rentals',
      whole: 'Wholesalers & bedbanks',
      meta: 'Metasearch',
      gds: 'GDS & corporate',
    },
    all: 'All lines',
    searchTitle: 'Is your channel connected?',
    searchPh: 'Type a channel, e.g. Traveloka',
    found: 'Connected',
    notFound: "Not on the list yet? We add new connections every month. Tell us which one you need.",
    ask: 'Ask about a channel',
    browse: 'Browse all channels',
    hide: 'Hide the list',
    hub: 'Zleeper',
  },
  audience: {
    k1: 'Who is',
    k2: 'Zleeper for?',
    sub: 'The same system, set up the way your property works.',
    items: [
      {
        title: 'Hotels',
        desc: 'Room types, rate plans and a front desk calendar for 10 to 500 rooms.',
        perks: ['Group & corporate rates', 'Housekeeping status', 'Night audit reports'],
      },
      {
        title: 'Guesthouses & BnBs',
        desc: 'Run every channel from your phone, without an IT person.',
        perks: ['Set up in 10 minutes', 'Simple daily view', 'WhatsApp-ready guest info'],
      },
      {
        title: 'Villas & vacation rentals',
        desc: 'Airbnb, Vrbo and OTAs in sync, whether you have one unit or fifty.',
        perks: ['Per-unit pricing', 'Minimum stay rules', 'Owner statements'],
      },
      {
        title: 'Hotel groups',
        desc: 'Every property in one login, with reports across the whole group.',
        perks: ['Multi-property view', 'User roles', 'Group-wide reports'],
      },
    ],
    cta: 'Start free trial',
  },
};

export type HomeCopy = typeof en;

const id: HomeCopy = {
  hero: {
    tag: 'Channel manager + front office',
    s1: 'Reservasi dari',
    s2: '300+ channel?',
    s3: 'Satu kalender',
    s4: 'bikin semuanya sinkron.',
    sub: 'Zleeper menghubungkan properti Anda ke Booking.com, Agoda, Airbnb, Expedia, Traveloka dan ratusan channel lainnya. Reservasi masuk di satu channel, semua channel lain langsung ter-update dalam hitungan detik.',
    trial: 'Coba gratis 14 hari',
    demo: 'Lihat demo langsung',
    noCard: 'Tanpa kartu kredit · Siap dalam 10 menit',
    hubTitle: 'Kalender Zleeper',
    live: 'Live',
    newRes: 'Reservasi baru',
    synced: 'Ketersediaan dikirim ke {n} channel',
    tapHint: 'Klik channel mana saja untuk kirim reservasi uji coba',
    rooms: ['Deluxe', 'Superior', 'Family', 'Villa'],
    nights: '{n} malam',
    night: '1 malam',
    oneLess: '−1 kamar',
    ok: 'sinkron',
    proof: ['2.500+ properti', '4,9/5 di Capterra & G2', 'Setup & migrasi data gratis'],
  },
  ticker: 'Terhubung ke',
  features: {
    k1: 'Urusan front desk,',
    k2: 'beres.',
    sub: 'Harga, reservasi, penjualan langsung dan laporan di satu tempat. Coba langsung di sini.',
    rate: {
      tag: 'Rate manager',
      title: 'Ubah harga sekali saja',
      desc: 'Atur harga dasar, Zleeper kirim harga yang pas ke setiap channel, lengkap dengan markup masing-masing.',
      base: 'Harga dasar',
      direct: 'Website Anda',
      tonight: 'per malam',
    },
    cal: {
      tag: 'Front office',
      title: 'Semua reservasi, satu kalender',
      desc: 'Tamu walk-in, tamu OTA dan tamu langsung berdampingan. Klik malam yang kosong untuk tambah walk-in, klik tamu untuk check-in.',
      walkIn: 'Walk-in',
      inHouse: 'Menginap',
      arriving: 'Akan tiba',
      days: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    },
    direct: {
      tag: 'Booking engine',
      title: 'Komisi tetap di kantong Anda',
      desc: 'Tamu yang reservasi di website Anda bayar langsung ke Anda. Tanpa potongan 15–20% untuk OTA.',
      nights: 'Malam',
      rate: 'Harga per malam',
      viaOta: 'Lewat OTA (18%)',
      viaDirect: 'Di website Anda',
      keep: 'Anda simpan {x} lebih banyak',
    },
    reports: {
      tag: 'Laporan',
      title: 'Tahu channel mana yang paling cuan',
      desc: 'Pendapatan, room night dan harga rata-rata tiap channel, ter-update secara live.',
      tabs: ['Pendapatan', 'Room night', 'Harga rata-rata'],
    },
  },
  night: {
    k1: 'Zleeper jaga',
    k2: 'shift malam.',
    sub: 'Reservasi tidak berhenti jam 6 sore. Selagi Anda tidur, Zleeper menerimanya, menutup kamar di semua channel lain, dan daftar tamu siap sebelum sarapan.',
    drag: 'Geser untuk melewati malam',
    events: [
      { t: '22:40', ch: 'Agoda', text: 'Reservasi · Deluxe, 2 malam', kind: 'new' },
      { t: '23:58', ch: 'Booking.com', text: 'Pembatalan · kamar dibuka lagi di 9 channel', kind: 'cancel' },
      { t: '01:17', ch: 'Airbnb', text: 'Reservasi · Villa, 4 malam', kind: 'new' },
      { t: '02:46', ch: 'Expedia', text: 'Ganti tanggal · pindah ke Jumat', kind: 'change' },
      { t: '04:05', ch: 'Traveloka', text: 'Reservasi · Superior, 1 malam', kind: 'new' },
      { t: '06:30', ch: 'Zleeper', text: 'Laporan pagi terkirim · 3 kedatangan, 2 keberangkatan', kind: 'report' },
    ],
    asleep: 'Anda: tidur nyenyak',
    awake: 'Anda: selamat pagi ☀️',
    stats: ['0 reservasi ganda', '9 channel ter-update', '0 extranet dibuka'],
  },
  metro: {
    k1: '300+ channel,',
    k2: 'satu koneksi.',
    sub: 'OTA, wholesaler, metasearch dan GDS, semuanya di jalur yang sama. Hubungkan sekali, Zleeper jaga semuanya tetap ter-update.',
    lines: {
      ota: 'OTA',
      vr: 'Sewa villa',
      whole: 'Wholesaler & bedbank',
      meta: 'Metasearch',
      gds: 'GDS & korporat',
    },
    all: 'Semua jalur',
    searchTitle: 'Channel Anda sudah terhubung?',
    searchPh: 'Ketik nama channel, mis. Traveloka',
    found: 'Terhubung',
    notFound: 'Belum ada di daftar? Kami menambah koneksi baru setiap bulan. Beri tahu kami channel yang Anda butuhkan.',
    ask: 'Tanya soal channel',
    browse: 'Lihat semua channel',
    hide: 'Sembunyikan daftar',
    hub: 'Zleeper',
  },
  audience: {
    k1: 'Zleeper',
    k2: 'cocok untuk siapa?',
    sub: 'Sistem yang sama, diatur sesuai cara kerja properti Anda.',
    items: [
      {
        title: 'Hotel',
        desc: 'Tipe kamar, rate plan dan kalender front desk untuk 10 sampai 500 kamar.',
        perks: ['Harga grup & korporat', 'Status housekeeping', 'Laporan night audit'],
      },
      {
        title: 'Guesthouse & homestay',
        desc: 'Kelola semua channel dari HP, tanpa perlu tim IT.',
        perks: ['Siap dalam 10 menit', 'Tampilan harian simpel', 'Info tamu siap kirim WhatsApp'],
      },
      {
        title: 'Villa & sewa liburan',
        desc: 'Airbnb, Vrbo dan OTA tetap sinkron, mau satu unit atau lima puluh.',
        perks: ['Harga per unit', 'Aturan minimum menginap', 'Laporan untuk pemilik'],
      },
      {
        title: 'Grup hotel',
        desc: 'Semua properti dalam satu login, dengan laporan untuk seluruh grup.',
        perks: ['Tampilan multi-properti', 'Hak akses pengguna', 'Laporan seluruh grup'],
      },
    ],
    cta: 'Mulai coba gratis',
  },
};

const COPY: Record<string, HomeCopy> = {
  en,
  id,
  vi: vi.home,
  'zh-CN': zh.home,
  es: es.home,
  fr: fr.home,
  de: de.home,
  ja: ja.home,
};

export function useHomeCopy(): HomeCopy {
  const { currentLang } = useLanguage();
  return COPY[currentLang] || COPY[currentLang.split('-')[0]] || en;
}

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
