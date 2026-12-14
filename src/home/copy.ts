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
    trial: 'Get started free',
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
  zleepi: {
    "hi": "Hi! I'm Zleepi 👋",
    "tag": "AI assistant",
    "k1": "Meet Zleepi,",
    "k2": "your AI assistant.",
    "sub": "Zleepi lives inside Zleeper CRS. Ask in your own words and your own language: it shows you how, does the work for you, and finds ways to fill more rooms. It always checks with you before it changes anything.",
    "modes": [
      {
        "title": "Show me how",
        "text": "Clear answers about any screen, from rate plans to room mapping."
      },
      {
        "title": "Do it for me",
        "text": "Sets special prices, stops sales, blocks rooms, and sets up your rooms and rates from a chat."
      },
      {
        "title": "Give me ideas",
        "text": "Spots quiet nights ahead and suggests how to fill them."
      }
    ],
    "langs": "Chats in 10 languages",
    "chat": {
      "status": "Online",
      "you1": "Set a special price for Christmas Eve on the Deluxe room",
      "z1": "Here's the change. Shall I save it?",
      "cardTitle": "Custom rate",
      "cardPlan": "Deluxe · Room Only · 24 Dec",
      "cardNote": "per night",
      "from": "$85",
      "to": "$110",
      "confirm": "Save it",
      "saved": "Saved. Live on your connected channels.",
      "you2": "Who's arriving tomorrow?",
      "z2": "3 arrivals tomorrow: Sari (Deluxe, 2 nights), Tom & Emma (Villa, 4 nights), Kenji (Superior, 1 night)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Let Zleepi run your property while you focus on your guests.",
      "text": "Turn on the work you want Zleepi to take over. It works around the clock inside the limits you set, and shows you every move it makes.",
      "live": "Live",
      "soon": "Coming soon",
      "sp": {
        "name": "Smart pricing",
        "text": "Raises and lowers your room rates with demand, reservation pace, occupancy and the market, to earn the most from every night."
      },
      "limits": {
        "bottom": "Bottom",
        "base": "Base",
        "max": "Max"
      },
      "safe": [
        "Never below your bottom price or above your maximum",
        "Checks three times a day and whenever reservations come in",
        "Leaves prices you set by hand and stop sells alone",
        "Pause or turn it off any time"
      ],
      "nextTitle": "Next on Autopilot",
      "next": [
        {
          "name": "Guest communication",
          "text": "Answers guest messages and sends check-in details."
        },
        {
          "name": "Upselling agent",
          "text": "Offers upgrades, early check-in and late check-out."
        },
        {
          "name": "Cancellation recovery",
          "text": "Re-sells cancelled nights fast, at the right price."
        },
        {
          "name": "Channel optimisation",
          "text": "Puts your rooms where they earn the most after commission."
        }
      ]
    },
    "cta": "Try Zleepi free"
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
    cta: 'Get started free',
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
    trial: 'Mulai gratis',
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
  zleepi: {
    "hi": "Halo! Aku Zleepi 👋",
    "tag": "Asisten AI",
    "k1": "Kenalan dengan Zleepi,",
    "k2": "asisten AI Anda.",
    "sub": "Zleepi ada di dalam Zleeper CRS. Tanya dengan kata-kata dan bahasa Anda sendiri: Zleepi menunjukkan caranya, mengerjakannya untuk Anda, dan mencari cara mengisi lebih banyak kamar. Zleepi selalu bertanya dulu sebelum mengubah apa pun.",
    "modes": [
      {
        "title": "Tunjukkan caranya",
        "text": "Jawaban jelas tentang setiap halaman, dari rate plan sampai room mapping."
      },
      {
        "title": "Kerjakan untuk saya",
        "text": "Mengatur harga khusus, stop sell, memblokir kamar, dan menyiapkan kamar serta harga lewat chat."
      },
      {
        "title": "Beri saya ide",
        "text": "Melihat malam-malam sepi ke depan dan menyarankan cara mengisinya."
      }
    ],
    "langs": "Bisa chat dalam 10 bahasa",
    "chat": {
      "status": "Online",
      "you1": "Atur harga khusus untuk malam Natal di kamar Deluxe",
      "z1": "Ini perubahannya. Simpan sekarang?",
      "cardTitle": "Harga khusus",
      "cardPlan": "Deluxe · Room Only · 24 Des",
      "cardNote": "per malam",
      "from": "$85",
      "to": "$110",
      "confirm": "Simpan",
      "saved": "Tersimpan. Langsung aktif di channel yang terhubung.",
      "you2": "Siapa yang datang besok?",
      "z2": "3 tamu datang besok: Sari (Deluxe, 2 malam), Tom & Emma (Villa, 4 malam), Kenji (Superior, 1 malam)."
    },
    "auto": {
      "badge": "Zleepi Autopilot",
      "title": "Biarkan Zleepi menjalankan properti Anda, sementara Anda fokus pada tamu.",
      "text": "Nyalakan pekerjaan yang ingin Anda serahkan ke Zleepi. Zleepi bekerja 24 jam dalam batas yang Anda tentukan, dan menunjukkan setiap langkahnya.",
      "live": "Aktif",
      "soon": "Segera hadir",
      "sp": {
        "name": "Smart pricing",
        "text": "Menaikkan dan menurunkan harga kamar sesuai permintaan, laju reservasi, okupansi, dan pasar, agar setiap malam menghasilkan pendapatan terbaik."
      },
      "limits": {
        "bottom": "Terendah",
        "base": "Dasar",
        "max": "Maks"
      },
      "safe": [
        "Tidak pernah di bawah harga terendah atau di atas harga maksimum Anda",
        "Mengecek tiga kali sehari dan setiap ada reservasi baru",
        "Tidak mengubah harga yang Anda atur sendiri dan stop sell",
        "Jeda atau matikan kapan saja"
      ],
      "nextTitle": "Berikutnya di Autopilot",
      "next": [
        {
          "name": "Komunikasi tamu",
          "text": "Menjawab pesan tamu dan mengirim info check-in."
        },
        {
          "name": "Agen upselling",
          "text": "Menawarkan upgrade kamar, early check-in, dan late check-out."
        },
        {
          "name": "Pemulihan pembatalan",
          "text": "Menjual kembali malam yang dibatalkan dengan cepat, di harga yang tepat."
        },
        {
          "name": "Optimasi channel",
          "text": "Menempatkan kamar Anda di channel yang paling menguntungkan setelah komisi."
        }
      ]
    },
    "cta": "Coba Zleepi gratis"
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
    cta: 'Mulai gratis',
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
