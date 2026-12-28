# Collecting real testimonials (Bali landing page)

The testimonial section on `/alternatif-channel-manager-hotel` stays hidden until
`TESTIMONIALS` in `src/switch/copy.ts` has at least one entry. Only real customers, with their
written OK (a WhatsApp reply is fine; keep a screenshot).

## WhatsApp message to send (Bahasa Indonesia)

> Halo Pak/Bu {nama}, terima kasih sudah memakai Zleeper untuk {properti} 🙏
> Kami sedang membuat halaman untuk pemilik hotel & villa di Bali. Boleh kami minta 2–3 kalimat
> tentang pengalaman Anda? Misalnya: kenapa pindah ke Zleeper, apa yang paling membantu, dan
> apa yang berubah sejak memakai Zleeper.
>
> Kalau berkenan, kami akan menampilkan nama, jabatan, nama properti dan area (mis. Canggu) di
> zleeperglobal.com. Foto Anda atau foto properti juga boleh, tapi tidak wajib.
> Cukup balas "Setuju" bersama ceritanya. Terima kasih banyak!

## What to put in copy.ts

```ts
{
  quote: 'Their words, lightly edited for length only. Send them the edited version to check.',
  name: 'Made Wirawan',
  role: 'Pemilik', // optional
  property: 'Villa ...',
  city: 'Canggu, Bali', // cities containing "Bali" also appear in the hero proof line
  kind: 'villa', // illustration fallback: villa | beachVilla | pondok | residence | heritage
  area: { img: 'canggu', name: 'Pantai Canggu' }, // real photo of the area (file in public/switch/bali/ or 'area/x' for public/switch/area/x-640.webp + -1200.webp); add its credit to PHOTO_CREDITS
  link: 'https://www.google.com/maps/...', // optional: listing or Google profile, lets visitors check
},
```

Bali quotes go first. The grid is three wide and ends with a "Properti Anda berikutnya?" trial card, so 2, 5 or 8 quotes fill it evenly. Specific numbers ("2 jam per hari lebih
hemat", "tidak ada reservasi ganda sejak Maret") only if the customer says them.
