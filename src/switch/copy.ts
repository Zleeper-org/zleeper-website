// Words for /alternatif-channel-manager-hotel (Bahasa Indonesia only).
// Facts here must match the product: prices from src/data/pricing.ts, trial and billing
// rules from the CRS billing pages. Don't add claims (sync speed, certifications,
// automatic reservation import, 24/7 human support) that the product doesn't back.
// Prices show in Rupiah at the fixed rate in money.ts; billing stays in USD.

import { PRICES } from '../data/pricing';
import { P, USD_TO_IDR, idrFromUsd, rp } from './money';

export const META = {
  title: 'Alternatif Channel Manager Hotel & Villa di Bali | Harga Jelas, Gratis 14 Hari · Zleeper',
  description:
    `Mau ganti channel manager untuk hotel atau villa di Bali? Zleeper: channel manager + PMS dalam satu aplikasi, terhubung ke Airbnb, Booking.com, Agoda, Traveloka & 300+ channel. Mulai ${P.villaBase}/bulan, coba gratis 14 hari, pindah dibantu gratis.`,
  url: 'https://zleeperglobal.com/alternatif-channel-manager-hotel',
};

/** Shown as information only (no chat link): visitors should know support is local and in Bahasa Indonesia. */
export const SUPPORT = {
  email: 'support@zleeperglobal.com',
  askMailto: 'mailto:support@zleeperglobal.com?subject=' + encodeURIComponent('Pertanyaan tentang Zleeper') + '&body=' + encodeURIComponent('Halo tim Zleeper,\n\nSaya mau tanya dulu sebelum mencoba.\n\nNama properti:\nJumlah kamar / unit:\nChannel manager sekarang:\nPertanyaan saya:\n\nMau dihubungi lewat (WhatsApp / email / telepon):\nNomor WhatsApp atau telepon (kalau pilih itu):\n'),
  moveMailto: 'mailto:support@zleeperglobal.com?subject=' + encodeURIComponent('Minta bantuan pindah ke Zleeper') + '&body=' + encodeURIComponent('Halo tim Zleeper,\n\nSaya mau dibantu pindah ke Zleeper.\n\nNama properti:\nChannel manager sekarang:\nMau dihubungi lewat (WhatsApp / email / telepon):\nNomor WhatsApp atau telepon (kalau pilih itu):\n'),
  line: 'Ada pertanyaan? Tim support lokal kami siap membantu dalam Bahasa Indonesia, 24 jam lewat WhatsApp.',
};

export const NAV = [
  { id: 'harga', label: 'Harga' },
  { id: 'bandingkan', label: 'Fitur' },
  { id: 'cara-pindah', label: 'Cara pindah' },
  { id: 'simulasi', label: 'Simulasi' },
  { id: 'faq', label: 'FAQ' },
];

export const CTA = {
  trial: 'Coba Gratis 14 Hari',
  calc: 'Hitung Biaya',
  login: 'Masuk',
  ask: 'Belum yakin? Tanya tim kami dulu',
  cardNote: 'Perlu kartu untuk aktivasi. Tidak ditagih selama 14 hari, batalkan kapan saja.',
};

export const HERO = {
  tag: 'Untuk hotel & villa di Bali',
  h1a: 'Alternatif channel manager hotel & villa di Bali',
  h1b: 'yang harganya jelas dari awal',
  sub: 'Channel manager dan PMS (sistem untuk mencatat reservasi, check-in dan check-out) dalam satu aplikasi, terhubung ke Airbnb, Booking.com, Agoda, Traveloka dan 300+ channel lain. Lihat harganya, coba gratis 14 hari, dan tim kami bantu pindahkan gratis di hari yang sama. Tanpa telepon sales.',
  priceFrom: 'Mulai',
  priceUnit: '/bulan',
  priceNote: `villa 1–2 unit · hotel dari ${P.hotelBase}`,
  priceBilled: 'ditagih dalam USD',
  photoTag: 'Bali',
  includedTitle: `Semua ini sudah termasuk`,
  includedSub: 'Satu harga per properti. Tidak ada modul tambahan.',
  included: [
    { icon: 'sync_alt', t: 'Channel manager 300+ OTA', d: 'Airbnb, Booking.com, Agoda, Traveloka, tiket.com: harga, kamar kosong dan reservasi otomatis sama di semua OTA.' },
    { icon: 'calendar_month', t: 'PMS & front desk, gratis', d: 'Kalender reservasi, check-in, check-out dan walk-in. Tidak perlu langganan PMS kedua.' },
    { icon: 'smart_toy', t: 'Zleepi, asisten AI', d: 'Cukup chat: "naikkan harga akhir pekan 10%" atau "tutup villa 2 tanggal 20".' },
    { icon: 'forum', t: 'Pesan tamu satu kotak masuk', d: 'Chat tamu dari Airbnb, Booking.com dan Expedia di satu tempat, Zleepi bantu membalas.' },
    { icon: 'language', t: 'Halaman reservasi langsung', d: 'Tamu memesan dari website atau Instagram Anda, 0% komisi.' },
    { icon: 'trending_up', t: 'Harga otomatis', d: 'Harga naik sendiri saat ramai dan turun saat sepi, tidak pernah di luar batas yang Anda tentukan.' },
  ],
  includedMore: 'Bandingkan fitur',
  points: ['Gratis 14 hari', 'Tanpa kontrak', 'Berhenti kapan saja'],
  moveTitle: 'Pindah dibantu gratis, di hari yang sama',
  moveText: 'Cukup email tim kami setelah daftar. Kami siapkan kamar, paket harga dan reservasi mendatang Anda, dan channel manager lama tetap jalan sampai semuanya beres.',
  koala: 'Pindah rumah itu repot. Pindah channel manager? Kita bikin rapi bareng.',
};

export const OTAS = {
  title: 'Terhubung ke OTA yang dipakai tamu Bali',
  sub: 'Harga, kamar kosong dan reservasi otomatis sama di semua OTA, diatur dari satu kalender.',
  more: '+300 channel lainnya',
  extra: ['Air Asia', 'Klook', 'Bookcabin', 'Hoterip', 'Rakuten Travel', 'Fliggy', 'Meituan', 'HeyTrip'],
  note: 'Setiap OTA disambungkan sekali saja per properti. Tim kami bantu menyambungkan setiap OTA; beberapa OTA perlu menyetujui koneksinya dari sisi mereka.',
};

export const PAINS = {
  badge: 'Kenapa ganti?',
  title: 'Pernah ngalamin masalah ini? Ini alasan kenapa pemilik villa di Bali beralih ke Zleeper',
  sub: 'Orang jarang ganti channel manager tanpa alasan. Biasanya karena salah satu dari ini.',
  answer: 'Di Zleeper',
  items: [
    { icon: 'receipt_long', pain: 'Tagihannya terus naik, ada biaya ini-itu.', fix: 'Harga tertulis di halaman ini. Tanpa kontrak, biaya setup atau komisi, PMS-nya gratis, dan bisa berhenti kapan saja.' },
    { icon: 'swap_horiz', pain: 'Mau ganti, tapi takut ribet dan overbooking saat pindah.', fix: 'Tim kami bantu pindahkan gratis di hari yang sama: kamar, paket harga dan reservasi mendatang disiapkan dulu, lalu OTA dipindah satu per satu.' },
    { icon: 'event_busy', pain: 'Pernah overbooking pas musim ramai.', fix: 'Satu kalender untuk semua channel. Kamar yang terjual di satu OTA langsung ditutup di OTA lain.' },
    { icon: 'support_agent', pain: 'Support-nya lambat dan susah dihubungi.', fix: 'Tim lokal di Indonesia, siap 24 jam lewat WhatsApp, dalam Bahasa Indonesia. Plus Zleepi di dalam aplikasi.' },
    { icon: 'school', pain: 'Staf baru susah belajar sistemnya.', fix: 'Tampilan sederhana, Zleepi yang menjawab dalam Bahasa Indonesia, dan tambah staf tanpa biaya.' },
    { icon: 'villa', pain: 'Sistemnya dibuat untuk hotel besar, bukan villa.', fix: `Harga villa per unit, mulai ${P.villaBase}/bulan, dan beberapa villa dikelola dari satu akun.` },
    { icon: 'touch_app', pain: 'Masih balas chat dan ubah harga satu per satu.', fix: 'Chat Airbnb, Booking.com dan Expedia di satu kotak masuk. Harga diubah sekali, semua channel ikut.' },
  ],
};

export const BALI = {
  badge: 'Dibuat untuk Bali',
  title: 'Channel manager villa & hotel Bali, dari Canggu sampai Nusa Penida',
  sub: 'Villa di Ubud, guesthouse di Canggu atau hotel di Nusa Dua: tamu Anda datang dari Airbnb, Booking.com, Agoda dan OTA lokal sekaligus. Zleeper menjaga harga dan kamar kosong tetap sama di semua OTA.',
  areas: ['Canggu', 'Seminyak', 'Kuta', 'Ubud', 'Uluwatu', 'Jimbaran', 'Nusa Dua', 'Sanur', 'Nusa Penida', 'Amed', 'Lovina', 'Munduk'],
  points: [
    { icon: 'villa', t: 'Villa, Airbnb dan OTA sekaligus', d: `Satu villa dijual di Airbnb, Booking.com dan Agoda? Reservasi di satu tempat menutup tanggalnya di tempat lain. Harga villa mulai ${P.villaBase}/bulan untuk 1–2 unit.` },
    { icon: 'translate', t: 'Tamu dari seluruh dunia', d: 'Chat tamu dari Airbnb, Booking.com dan Expedia masuk ke satu kotak masuk, dan Zleepi membantu Anda membalas, juga dalam bahasa Inggris.' },
    { icon: 'trending_up', t: 'Musim ramai tanpa repot', d: 'Juli–Agustus dan akhir tahun: atur harga musim ramai sekali untuk semua channel, atau biarkan harga otomatis mengikuti permintaan dalam batas Anda.' },
    { icon: 'holiday_village', t: 'Beberapa villa, satu akun', d: 'Kelola semua villa dan properti Anda dari satu login, dengan tim tanpa batas. Tagihan per properti, sesuai jumlah unitnya.' },
  ],
  photos: [
    { src: 'canggu', place: 'Canggu' },
    { src: 'ubud', place: 'Ubud' },
    { src: 'nusa-penida', place: 'Nusa Penida' },
    { src: 'jatiluwih', place: 'Jatiluwih, Tabanan' },
    { src: 'ulun-danu', place: 'Bedugul' },
    { src: 'penglipuran', place: 'Penglipuran, Bangli' },
  ],
  photoNote: 'Foto suasana Bali, bukan foto properti pelanggan.',
};

/** Photo credits (Wikimedia Commons). CC BY / BY-SA licences require these to stay on the page. */
export const PHOTO_CREDITS = [
  { place: 'Canggu', author: 'Mx. Granger', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Canggu_beach_1.jpg' },
  { place: 'Ubud', author: 'Michelle Maria', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Downtown_Ubud_Bali_Indonesia_-_panoramio_(32).jpg' },
  { place: 'Nusa Penida', author: 'Chainwit.', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Kelingking_Beach_(T-Rex_Bay)_of_Nusa_Penida,_Bali_(2025)_-_img_01.jpg' },
  { place: 'Jatiluwih', author: 'Jorge Franganillo', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bali-_Jatiluwih_rice_terraces_-_50281829456.jpg' },
  { place: 'Jatiluwih (hero)', author: 'Jorge Franganillo', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bali-_Jatiluwih_rice_terraces_-_50281829296.jpg' },
  { place: 'Bedugul', author: 'Anandajoti Bhikkhu', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:007_Iconic_View_of_Temple,_Pura_Ulun_Danu_Beratan,_Bali,_photograph_by_Anandajoti_Bhikkhu.jpg' },
  { place: 'Tegallalang, Gianyar', author: 'Philip Nalangan', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Tegallalang_Rice_Terraces_Bali_1.jpg' },
  { place: 'Monas, Jakarta', author: 'Gunawan Kartapranata', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Jakarta_Panorama.jpg' },
  { place: 'Keraton Surakarta', author: 'Gunarta', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Keraton_Surakarta.jpg' },
  { place: 'Penglipuran', author: 'Festus Nathanael Simanullang', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Desa_Penglipuran_01.jpg' },
];

export const CALC = {
  badge: 'Harga channel manager hotel',
  title: 'Hitung biayanya sendiri, dalam 10 detik',
  sub: 'Satu harga per properti, sesuai jumlah kamar. Tanpa komisi per reservasi, tanpa biaya setup.',
  type: 'Jenis properti',
  hotel: 'Hotel / guesthouse',
  villa: 'Villa / sewa liburan',
  rooms: 'Jumlah kamar',
  units: 'Jumlah unit',
  current: 'Tagihan channel manager Anda sekarang',
  currentHint: 'per bulan. Isi angka dari tagihan terakhir Anda.',
  zleeper: 'Zleeper per bulan',
  billedUsd: 'ditagih dalam USD, setara ${usd}',
  rateNote: `Harga Rupiah di halaman ini memakai kurs tetap Rp${USD_TO_IDR.toLocaleString('id-ID')}/USD. Tagihan diproses dalam USD; jumlah di kartu Anda mengikuti kurs bank.`,
  approx: '≈',
  save: 'Perkiraan hemat per bulan',
  saveYear: 'atau ≈ {x} per tahun',
  noSave: 'Dengan angka ini biayanya mirip. Bedanya: PMS, kalender, mesin reservasi dan Zleepi sudah termasuk.',
  breakdown: '{base} untuk {baseRooms} {unit} pertama + {extra} × {extraRooms} {unit} berikutnya',
  breakdownBase: '{base} untuk {baseRooms} {unit} pertama',
  trialLine: 'Perlu kartu untuk aktivasi. Tidak ditagih selama 14 hari pertama, batalkan kapan saja.',
  included: 'Sudah termasuk',
  includedList: ['Channel manager 300+ channel', 'PMS & kalender front desk', 'Halaman reservasi langsung', 'Kotak masuk pesan tamu', 'Zleepi, asisten AI', 'Pengguna tanpa batas'],
};

export const VIDEO = {
  // Title for screen readers; the video itself is the YouTube upload "Double Booking Pas Galungan? Tenang, Ada Zleepi".
  title: 'Video Zleeper: double booking pas Galungan? Tenang, ada Zleepi',
  youtubeId: 'wdc0unORjcI',
  unmute: 'Nyalakan suara',
};

export const DEMO = {
  badge: 'Simulasi, tanpa daftar',
  title: 'Coba sendiri: satu kalender, semua channel ikut',
  sub: 'Ini simulasi di browser Anda. Klik tombolnya dan lihat apa yang terjadi di setiap OTA.',
  rooms: ['Villa Kamboja', 'Villa Jepun', 'Villa Teratai', 'Villa Padi'],
  days: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  newRes: 'Reservasi masuk dari',
  rateLabel: 'Harga Villa 1 Kamar malam ini',
  closeRoom: 'Tutup Villa 1 Kamar malam ini',
  openRoom: 'Buka lagi',
  reset: 'Ulangi',
  channels: 'Di setiap channel',
  left: 'sisa {n}',
  soldOut: 'habis',
  closed: 'ditutup',
  log: 'Yang baru terjadi',
  empty: 'Klik salah satu tombol di atas untuk mulai.',
  logRes: '{ch}: reservasi {room}, {n} malam. Kamar ditutup di channel lain.',
  logFull: 'Kalender penuh untuk minggu ini. Klik Ulangi untuk mulai lagi.',
  logRate: 'Harga Villa 1 Kamar jadi {p}. Semua channel mengikuti.',
  logClose: 'Villa 1 Kamar ditutup malam ini di semua channel.',
  logOpen: 'Villa 1 Kamar dibuka lagi di semua channel.',
  zleepi: [
    'Halo! Saya Zleepi 🐨 Coba klik "Reservasi masuk" di atas.',
    'Lihat? Satu reservasi, dan stok di semua OTA langsung ikut berkurang.',
    'Mau naikkan harga akhir pekan? Ubah sekali di sini, semua channel ikut.',
    'Mantap. Di aplikasi aslinya, Anda juga bisa minta saya yang mengatur ini.',
  ],
  after: 'Suka? Akun asli Anda siap dalam kurang dari semenit.',
};

export const SHOTS = {
  badge: 'Tampilan produk',
  title: 'PMS dan channel manager hotel, satu aplikasi',
  sub: 'Tidak perlu lagi buka-tutup dashboard OTA satu per satu.',
  items: [
    {
      key: 'calendar',
      title: 'Kalender reservasi',
      desc: 'Reservasi dari Airbnb, Booking.com, Agoda, Traveloka dan lainnya di satu kalender, lengkap dengan harga dan tingkat hunian per hari.',
      alt: 'Kalender Zleeper berisi reservasi dari beberapa OTA untuk tiga tipe villa',
    },
    {
      key: 'inbox',
      title: 'Pesan tamu',
      desc: 'Chat tamu dari Airbnb, Booking.com dan Expedia di satu kotak masuk, dengan detail menginap di sampingnya.',
      alt: 'Kotak masuk pesan tamu Zleeper dengan percakapan dari Airbnb, Booking.com dan Expedia',
    },
    {
      key: 'zleepi',
      title: 'Zleepi, asisten AI',
      desc: 'Tanya atau minta tolong dalam Bahasa Indonesia, misalnya "Siapa yang datang besok?" atau blokir kamar untuk maintenance.',
      alt: 'Panel Zleepi, asisten AI, terbuka di samping kalender Zleeper',
    },
  ],
  label: 'Tampilan asli aplikasi Zleeper, dengan data contoh.',
  zoom: 'Ketuk untuk memperbesar',
};

export type FeatureState = 'yes' | 'soon' | 'no' | 'paid' | 'varies';

export const COMPARE = {
  badge: 'Bandingkan',
  title: 'Apa yang Anda dapat, tanpa biaya tersembunyi',
  sub: 'Kolom kanan adalah hal yang sering kami dengar dari hotel yang pindah. Cek kontrak penyedia Anda sendiri untuk angka pastinya.',
  col: ['Fitur', 'Zleeper', 'Penyedia lain'],
  colShort: 'Penyedia lain',
  legend: { yes: 'Tersedia', soon: 'Segera hadir', no: 'Tidak ada', paid: 'Biaya tambahan', varies: 'Tergantung paket' },
  rows: [
    { f: 'Harga tampil di website, hitung sendiri', z: 'yes', o: 'no' },
    { f: 'Coba gratis tanpa bicara dengan sales', z: 'yes', o: 'no' },
    { f: 'Dibantu pindah gratis di hari yang sama', z: 'yes', o: 'varies' },
    { f: 'Kontrak', z: 'yes', zText: 'Tanpa kontrak', o: 'varies' },
    { f: 'Biaya setup / aktivasi', z: 'yes', zText: 'Rp0', o: 'paid' },
    { f: 'Komisi per reservasi', z: 'yes', zText: '0%', o: 'varies' },
    { f: 'Harga, kamar kosong dan reservasi sama di semua OTA', z: 'yes', o: 'yes' },
    { f: 'PMS & kalender front desk', z: 'yes', zText: 'Gratis', o: 'paid' },
    { f: 'Halaman reservasi langsung untuk website Anda', z: 'yes', o: 'paid' },
    { f: 'Kotak masuk chat tamu (Airbnb, Booking.com, Expedia)', z: 'yes', o: 'varies' },
    { f: 'Asisten AI (Zleepi) dalam Bahasa Indonesia', z: 'yes', o: 'no' },
    { f: 'Harga otomatis naik saat ramai, turun saat sepi', z: 'yes', o: 'paid' },
    { f: 'Laporan pendapatan, pengeluaran & laba', z: 'yes', o: 'varies' },
    { f: 'Jumlah pengguna', z: 'yes', zText: 'Tanpa batas', o: 'varies' },
    { f: 'Support tim lokal 24 jam lewat WhatsApp', z: 'yes', o: 'varies' },
  ] as Array<{ f: string; z: FeatureState; zText?: string; o: FeatureState }>,
};

export const STEPS = {
  badge: 'Panduan pindah',
  title: 'Pindah dibantu gratis oleh tim kami, di hari yang sama',
  sub: 'Anda cukup daftar dan kirim satu email. Tim kami yang menyiapkan kamar, paket harga dan reservasi mendatang, lalu memindahkan OTA satu per satu supaya tidak ada kamar ganda.',
  you: 'Anda',
  us: 'Tim Zleeper',
  items: [
    {
      t: 'Daftar dan mulai masa coba',
      d: 'Buat akun dan tambahkan kartu untuk memulai 14 hari gratis. Lalu email support@zleeperglobal.com dan pilih mau dihubungi lewat WhatsApp, email atau telepon. Channel manager lama tetap jalan seperti biasa.',
      time: '±5 menit',
      who: 'you',
      icon: 'apartment',
    },
    {
      t: 'Kami siapkan properti Anda',
      d: 'Tim kami memasukkan tipe kamar, unit dan paket harga seperti di sistem lama, plus reservasi mendatang, supaya kamar yang sudah terisi tidak dijual lagi.',
      time: 'Hari yang sama',
      who: 'us',
      icon: 'event_note',
    },
    {
      t: 'Kami pindahkan OTA satu per satu',
      d: 'Untuk setiap OTA, kami cocokkan kamar dan paket harga lalu matikan koneksi lama di saat yang sama, jadi tidak pernah ada dua channel manager mengatur OTA yang sama. OTA yang perlu menyetujui koneksi dari sisi mereka mengikuti jadwal OTA tersebut.',
      time: 'Mulai hari yang sama',
      who: 'us',
      icon: 'swap_horiz',
    },
    {
      t: 'Cek, lalu hentikan langganan lama',
      d: 'Setelah reservasi baru masuk dengan benar di Zleeper, hentikan langganan channel manager lama Anda.',
      time: 'Setelah semua OTA pindah',
      who: 'you',
      icon: 'task_alt',
    },
  ] as Array<{ t: string; d: string; time: string; who: 'you' | 'us'; icon: string }>,
  contactTitle: 'Minta bantuan pindah',
  contactText: 'Setelah daftar, kirim email ke tim kami. Tulis nama properti Anda dan mau dihubungi lewat WhatsApp, email atau telepon. Gratis.',
  contactButton: 'Email tim kami',
  calmTitle: 'Selama pindah, kamar tetap terjaga',
  calm: 'Channel manager lama tetap jalan sampai OTA terakhir pindah, dan reservasi mendatang sudah tercatat sebelum OTA pertama disambungkan.',
  checklistTitle: 'Yang perlu Anda siapkan',
  checklist: [
    'Login dashboard setiap OTA',
    'Daftar tipe kamar dan paket harga dari sistem lama',
    'Daftar reservasi mendatang (ekspor CSV kalau bisa)',
    'Kartu kredit atau debit untuk memulai masa coba',
  ],
};

export const TERMS = {
  badge: 'Tanpa kejutan',
  title: 'Aktivasi, pembayaran dan berhenti langganan',
  items: [
    { icon: 'bolt', t: 'Aktivasi', d: 'Akun dan PMS siap dalam kurang dari semenit. Channel manager aktif begitu kartu ditambahkan. Waktu sambung tiap OTA tergantung OTA tersebut.' },
    { icon: 'credit_card', t: 'Metode pembayaran', d: 'Kartu kredit atau debit, diproses aman oleh Stripe. Masa coba dimulai saat kartu ditambahkan; tidak ada tagihan sampai 14 hari berakhir.' },
    { icon: 'receipt_long', t: 'Langganan', d: 'Bulanan, per properti, sesuai jumlah kamar. Harga di halaman ini dalam Rupiah; tagihan diproses dalam USD. Tanpa kontrak, tanpa biaya setup, tanpa komisi.' },
    { icon: 'logout', t: 'Berhenti langganan', d: 'Batalkan kapan saja dari halaman Billing. Channel manager tetap aktif sampai akhir periode yang sudah dibayar; PMS tetap bisa Anda pakai gratis.' },
    { icon: 'support_agent', t: 'Bantuan', d: 'Tim support lokal dalam Bahasa Indonesia, Zleepi di dalam aplikasi, dan bantuan pindah gratis dari channel manager lama.' },
    { icon: 'lock', t: 'Keamanan data', d: 'Koneksi terenkripsi (HTTPS), kata sandi disimpan terenkripsi, dan data kartu dikelola Stripe: Zleeper tidak menyimpan nomor kartu Anda. Hak akses diatur per pengguna.' },
  ],
};

export const TESTIMONIALS_COPY = {
  badge: 'Cerita pelanggan',
  title: 'Kata pemilik properti yang sudah pakai Zleeper',
  sub: 'Dari villa di Ubud dan Canggu sampai penginapan di Jakarta dan Solo.',
  artNote: 'Foto suasana daerah masing-masing, bukan foto properti pelanggan.',
  proof: 'Dipakai ribuan properti di Indonesia, Australia dan Vietnam, termasuk villa di Ubud, Canggu dan Gianyar',
  proofLink: 'Baca ceritanya',
  nextTitle: 'Giliran properti Anda?',
  nextPhoto: 'ulun-danu',
  nextPlace: 'Bedugul, Bali',
  nextSub: 'Coba 14 hari gratis, lihat sendiri bedanya, dan berhenti kapan saja.',
};

export type PropertyKind = 'villa' | 'pondok' | 'residence' | 'heritage' | 'beachVilla';

/**
 * Real customer quotes only, with the customer's permission, kept word for word.
 * No photos yet: each card shows an illustration of the kind of property instead.
 */
export const TESTIMONIALS: Array<{
  quote: string;
  name: string;
  role?: string;
  property: string;
  /** City or area, e.g. "Ubud, Bali". */
  city: string;
  kind: PropertyKind;
  /** Real photo of the area (not the property), shown instead of the illustration. Credit it in PHOTO_CREDITS. */
  area?: { img: string; name: string };
  /** Optional link to the property's public listing or Google review, so visitors can check it's real. */
  link?: string;
}> = [
  {
    name: 'Rena',
    property: 'Villa Ranuvela',
    city: 'Ubud, Bali',
    kind: 'villa',
    area: { img: 'ubud', name: 'Ubud' },
    quote:
      'Dulu kalau ada booking masuk dari Airbnb, saya harus langsung buka Booking.com dan Agoda untuk tutup tanggal. Kadang kalau lagi sibuk suka kelupaan. Sekarang sudah otomatis lewat Zleeper, jadi lebih tenang kalau ada booking masuk malam-malam.',
  },
  {
    name: 'Ayu',
    property: 'Villa Senavira',
    city: 'Canggu, Bali',
    kind: 'beachVilla',
    area: { img: 'canggu', name: 'Pantai Canggu' },
    quote:
      'Paling membantu buat saya itu bisa balas chat tamu dari beberapa aplikasi di satu tempat. Dulu suka ada pesan yang kelewat karena jarang buka salah satu aplikasi. Sekarang sambil urus villa pun masih bisa pantau dan balas pesan tamu.',
  },
  {
    name: 'Sari',
    property: 'Pondok Suralumi',
    city: 'Gianyar, Bali',
    kind: 'pondok',
    area: { img: 'area/gianyar', name: 'Tegallalang, Gianyar' },
    quote:
      'Awalnya saya pikir pakai channel manager itu mahal dan ribet, apalagi penginapan saya cuma 6 kamar. Ternyata Zleeper cukup terjangkau dan gampang dipelajari. Sekarang saya sudah bisa atur semuanya sendiri dari HP.',
  },
  {
    name: 'Steven',
    property: 'Avelora Lane Residence',
    city: 'Jakarta',
    kind: 'residence',
    area: { img: 'area/jakarta', name: 'Monas, Jakarta' },
    quote:
      'Yang paling saya suka itu kemudahan mengatur harga. Biasanya menjelang weekend atau tanggal merah, saya harus update harga di masing-masing OTA. Sekarang cukup dari satu dashboard. Lumayan menghemat waktu, terutama kalau banyak tanggal yang perlu diubah.',
  },
  {
    name: 'Jesica',
    property: 'Laraswening Heritage Stay',
    city: 'Solo, Jawa Tengah',
    kind: 'heritage',
    area: { img: 'area/solo', name: 'Keraton Surakarta' },
    quote:
      'Sebelumnya kami masih pakai Excel untuk mencatat reservasi, termasuk tamu yang booking langsung lewat WhatsApp. Sekarang semuanya bisa masuk ke satu kalender. Staf juga tinggal lihat siapa yang check-in dan check-out hari itu. Jauh lebih rapi.',
  },
];

export const FAQ = {
  badge: 'FAQ',
  title: 'Pertanyaan sebelum pindah',
  items: [
    {
      q: 'Berapa harga channel manager hotel di Zleeper?',
      a: `Hotel dan guesthouse: ${P.hotelBase} per bulan untuk 1–3 kamar, lalu ${P.hotelExtra} per kamar berikutnya. Villa dan sewa liburan: ${P.villaBase} per bulan untuk 1–2 unit, lalu ${P.villaExtra} per unit berikutnya. Per properti, tanpa komisi dan tanpa biaya setup. Tagihan diproses dalam USD (Rupiah di sini memakai kurs Rp${USD_TO_IDR.toLocaleString('id-ID')}/USD).`,
    },
    {
      q: 'Apakah Zleeper cocok untuk villa di Bali?',
      a: `Ya. Harga villa dan sewa liburan ${P.villaBase} per bulan untuk 1–2 unit, lalu ${P.villaExtra} per unit berikutnya. Airbnb, Booking.com, Agoda, Expedia, Traveloka dan channel lain diatur dari satu kalender, dan beberapa villa bisa dikelola dari satu akun.`,
    },
    {
      q: 'Apakah benar gratis 14 hari? Kenapa perlu kartu?',
      a: 'Ya. Masa coba 14 hari dimulai saat Anda menambahkan kartu kredit atau debit, dan tidak ada tagihan sampai masa coba berakhir. Kartu diperlukan supaya channel manager bisa langsung aktif dan tetap jalan setelah masa coba tanpa jeda. Batalkan sebelum hari ke-14 dan Anda tidak ditagih.',
    },
    {
      q: 'Apakah PMS-nya juga berbayar?',
      a: 'Tidak. Kalender reservasi, front desk dan fitur Zleeper lainnya gratis. Langganan hanya untuk menghubungkan properti ke channel online (channel manager).',
    },
    {
      q: 'Apakah tim Zleeper bisa bantu pindahkan?',
      a: 'Bisa, dan gratis. Setelah daftar, email support@zleeperglobal.com dan pilih mau dihubungi lewat WhatsApp, email atau telepon. Tim lokal kami bantu pindahkan di hari yang sama: menyiapkan tipe kamar, paket harga dan reservasi mendatang dari sistem lama, lalu memindahkan OTA satu per satu. Channel manager lama tetap jalan sampai semua OTA pindah.',
    },
    {
      q: 'Berapa lama sampai semua OTA tersambung?',
      a: 'Akun aktif dalam semenit, dan tim kami mulai memindahkan properti Anda di hari yang sama. Sebagian OTA bisa langsung disambungkan; untuk OTA yang perlu menyetujui koneksi dari sisi mereka, waktunya mengikuti tim OTA tersebut.',
    },
    {
      q: 'Apakah reservasi yang sudah ada ikut pindah?',
      a: 'OTA umumnya tidak mengirim ulang reservasi lama ke channel manager baru, jadi tim kami bantu memasukkan reservasi mendatang dari sistem lama ke kalender Zleeper sebelum OTA disambungkan. Kamar yang sudah terisi tidak dijual lagi, dan reservasi baru setelah tersambung masuk ke kalender dengan sendirinya.',
    },
    {
      q: 'Apakah ada kamar ganda (overbooking) saat masa transisi?',
      a: 'Risikonya muncul kalau dua channel manager mengatur OTA yang sama, atau reservasi mendatang belum tercatat. Karena itu tim kami mencatat reservasi mendatang dulu, lalu memindahkan satu OTA sekali jalan dan mematikan koneksi lama untuk OTA itu di saat yang sama.',
    },
    {
      q: 'Apakah ada kontrak? Bagaimana cara berhenti?',
      a: 'Tidak ada kontrak. Langganan bulanan, dan bisa dibatalkan kapan saja dari halaman Billing. Channel manager tetap aktif sampai akhir periode yang sudah dibayar.',
    },
    {
      q: 'Bisa bayar dengan transfer bank?',
      a: 'Pendaftaran mandiri memakai kartu kredit atau debit. Untuk pembayaran lewat transfer bank, email support@zleeperglobal.com dan kami bantu atur.',
    },
    {
      q: 'Punya beberapa villa atau properti, bagaimana tagihannya?',
      a: 'Setiap properti berlangganan sendiri sesuai jumlah kamarnya, jadi Anda hanya membayar properti yang disambungkan. Semua properti dikelola dari satu akun.',
    },
    {
      q: 'Siapa Zleepi?',
      a: 'Zleepi adalah asisten AI di dalam Zleeper. Tanya dalam Bahasa Indonesia, dan Zleepi bisa mengatur harga, menutup kamar dan memandu Anda menyambungkan OTA. Memakai Zleepi sepenuhnya opsional.',
    },
    {
      q: 'Bagaimana dengan keamanan data saya?',
      a: 'Semua koneksi terenkripsi (HTTPS), kata sandi disimpan terenkripsi, dan data kartu dikelola Stripe sehingga Zleeper tidak menyimpan nomor kartu Anda. Anda mengatur siapa saja di tim yang bisa masuk dan apa yang bisa mereka lakukan.',
    },
    {
      q: 'Bantuan seperti apa yang saya dapat?',
      a: 'Tim support lokal kami di Indonesia siap 24 jam lewat WhatsApp, dalam Bahasa Indonesia. Zleepi juga menjawab di dalam aplikasi, dan tim kami bantu pindahkan dari channel manager lama secara gratis.',
    },
  ],
};

export const FINAL = {
  title: 'Siap pindah ke channel manager yang harganya jelas?',
  sub: 'Daftar sekarang, coba 14 hari gratis, dan tim kami bantu pindahkan gratis di hari yang sama.',
  small: 'Pindah dibantu gratis · Tanpa kontrak · Tanpa komisi',
};

export const ZLEEPI = {
  open: 'Tanya Zleepi',
  close: 'Tutup',
  hello: ['Halo! Saya Zleepi 🐨, asisten AI Zleeper.', 'Biasanya pemilik villa dan hotel di Bali tanya ini dulu sebelum pindah. Mau mulai dari mana?'],
  typing: 'Zleepi sedang mengetik',
  more: 'Pertanyaan lain? Email support@zleeperglobal.com. Tim support lokal kami membantu dalam Bahasa Indonesia, 24 jam.',
  ctaLead: 'Mau lihat sendiri? Coba 14 hari, tidak ada tagihan selama masa coba.',
};

/**
 * The Zleepi helper's chat: questions owners actually ask before switching, answered like a
 * chat (short bubbles). `next` are the follow-ups offered after the answer.
 * Answers must stay true to the product, like the rest of this page.
 */
export const ZLEEPI_CHAT: Array<{ id: string; q: string; a: string[]; next: string[] }> = [
  {
    id: 'help',
    q: 'Bisa dibantu pindahin nggak? Saya nggak sempat.',
    a: [
      'Bisa banget, dan gratis 🙌 Tim lokal kami bantu pindahkan di hari yang sama.',
      'Kami siapkan tipe kamar, paket harga dan reservasi mendatang dari sistem lama, lalu pindahkan OTA satu per satu. Channel manager lama tetap jalan sampai semuanya beres.',
      'Caranya: setelah daftar, email support@zleeperglobal.com, lalu pilih mau dihubungi lewat WhatsApp, email atau telepon.',
    ],
    next: ['existing', 'howlong', 'card'],
  },
  {
    id: 'existing',
    q: 'Kalau pindah, reservasi yang sudah masuk gimana?',
    a: [
      'Pertanyaan penting! OTA umumnya tidak mengirim ulang reservasi lama ke channel manager baru.',
      'Tenang, tim kami bantu memasukkan reservasi yang check-in-nya setelah hari ini ke kalender Zleeper sebelum OTA disambungkan. Begitu tercatat, kamar yang sudah terisi tidak akan dijual lagi.',
    ],
    next: ['help', 'oldcm', 'night'],
  },
  {
    id: 'oldcm',
    q: 'Channel manager lama harus dimatikan dulu?',
    a: [
      'Jangan dulu 🙂 Biarkan tetap jalan selama tim kami menyiapkan Zleeper.',
      'Kami pindahkan satu OTA sekali jalan: begitu koneksi Zleeper untuk OTA itu siap, koneksi lama untuk OTA yang sama dimatikan. Langganan lama baru Anda hentikan setelah semua OTA pindah.',
    ],
    next: ['existing', 'howlong', 'forgot'],
  },
  {
    id: 'night',
    q: 'Kalau ada masalah tengah malam, saya hubungi siapa?',
    a: [
      'Tim support lokal kami di Indonesia siap 24 jam lewat WhatsApp, dalam Bahasa Indonesia.',
      'Untuk hal sehari-hari seperti ubah harga atau tutup kamar, saya juga ada di dalam aplikasi kapan saja.',
    ],
    next: ['staff', 'commission', 'airbnb'],
  },
  {
    id: 'forgot',
    q: 'Kalau trial selesai dan saya lupa batalin?',
    a: [
      'Setelah 14 hari, langganan bulanan berjalan otomatis. Tanggal berakhirnya masa coba tampil di aplikasi, jadi tidak ada kejutan.',
      'Kalau tidak lanjut, batalkan kapan saja dari halaman Billing. Tanpa telepon, tanpa kontrak, dan PMS-nya tetap bisa dipakai gratis.',
    ],
    next: ['card', 'commission', 'price3'],
  },
  {
    id: 'commission',
    q: 'Ada potongan per reservasi atau biaya tersembunyi?',
    a: [
      'Tidak ada. 0% komisi, tanpa biaya setup, tanpa kontrak.',
      'Yang Anda bayar hanya langganan bulanan per properti, sesuai jumlah kamar atau unit. Semua fitur sudah termasuk.',
    ],
    next: ['price3', 'forgot', 'diff'],
  },
  {
    id: 'price3',
    q: 'Villa saya 3 unit, jadi sebulan berapa?',
    a: [
      `Untuk 3 unit villa: ${P.villaBase} untuk 2 unit pertama + ${P.villaExtra} untuk unit ketiga = ${rp(idrFromUsd(PRICES.villa.base) + idrFromUsd(PRICES.villa.extra))} per bulan.`,
      'Coba juga kalkulator di halaman ini untuk jumlah unit Anda dan selisihnya dengan tagihan sekarang.',
    ],
    next: ['commission', 'card', 'diff'],
  },
  {
    id: 'card',
    q: 'Kenapa trial perlu kartu?',
    a: [
      'Supaya channel manager bisa langsung aktif, dan tetap jalan tanpa jeda setelah masa coba. Kalau koneksi OTA putus di tengah jalan, kamar Anda di OTA bisa tidak sesuai lagi.',
      'Tidak ada tagihan selama 14 hari, dan kartu diproses aman oleh Stripe. Zleeper tidak menyimpan nomor kartu Anda.',
    ],
    next: ['forgot', 'howlong', 'existing'],
  },
  {
    id: 'airbnb',
    q: 'Airbnb beneran nyambung?',
    a: [
      'Ya. Harga, ketersediaan dan reservasi Airbnb otomatis sama dengan kalender Zleeper, bersama Booking.com, Agoda, Expedia, Traveloka dan channel lain.',
      'Chat tamu dari Airbnb, Booking.com dan Expedia juga masuk ke satu kotak masuk, dan saya bantu membalas.',
    ],
    next: ['existing', 'howlong', 'diff'],
  },
  {
    id: 'staff',
    q: 'Staf saya bukan orang IT, susah nggak?',
    a: [
      'Tampilannya dibuat sederhana: satu kalender untuk semua channel. Staf bisa langsung tanya saya dalam Bahasa Indonesia, misalnya "tutup villa 2 tanggal 20".',
      'Tambah staf sebanyak yang Anda perlu tanpa biaya, masing-masing dengan hak aksesnya sendiri.',
    ],
    next: ['night', 'diff', 'airbnb'],
  },
  {
    id: 'howlong',
    q: 'Berapa lama sampai semuanya jalan?',
    a: [
      'Akun siap dalam kurang dari semenit, dan tim kami bantu pindahkan gratis di hari yang sama.',
      'Sebagian OTA langsung tersambung. Yang perlu persetujuan dari sisi OTA mengikuti jadwal OTA tersebut, dan kami pandu langkahnya.',
    ],
    next: ['existing', 'oldcm', 'night'],
  },
  {
    id: 'diff',
    q: 'Bedanya sama channel manager saya sekarang apa?',
    a: [
      'Tiga hal yang paling sering disebut: PMS sudah termasuk gratis (tidak perlu dua langganan), harganya tertulis jelas tanpa kontrak, dan ada saya, asisten AI yang ikut mengerjakan.',
      'Plus tim support lokal 24 jam dalam Bahasa Indonesia.',
    ],
    next: ['commission', 'staff', 'existing'],
  },
];

/** The questions offered first: the ones that make owners think "oh, iya juga ya". */
export const ZLEEPI_STARTERS = ['help', 'existing', 'commission', 'night'];

export const ABOUT = {
  title: 'Tentang Zleeper',
  facts: [
    { icon: 'calendar_month', big: 'Sejak 2020', small: 'membantu hotel dan villa berjualan online' },
    { icon: 'apartment', big: 'Ribuan properti', small: 'di Indonesia, Australia dan Vietnam' },
    { icon: 'group', big: 'Tim di Indonesia & Australia', small: 'support lokal dalam Bahasa Indonesia' },
  ],
  legal: 'Terdaftar sebagai PT Zleeper Global Teknologi (Indonesia) dan Zleeper Global (Australia).',
};

export const FOOTER = {
  legal: '© PT Zleeper Global Teknologi (Indonesia) · Zleeper Global (Australia)',
  line: 'Zleeper · Channel manager & PMS hotel',
  home: 'Beranda',
  privacy: 'Kebijakan Privasi',
  terms: 'Syarat Layanan',
  blog: 'Channel manager vs PMS',
};
