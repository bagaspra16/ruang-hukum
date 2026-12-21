This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Build produksi lokal (`npm run build`, lalu `npm run start`) menggunakan `.next-local-build`, terpisah dari cache dev di `.next/dev`. Vercel tetap memakai output bawaan. Folder output ini dikelola Next.js; jangan membukanya di Finder saat build berjalan karena Finder dapat membuat `.DS_Store`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Ruang Hukum: desain editorial

- Landing page: oxblood, ivory, aksen emas, fotografi hukum, dan Lex AI tepat setelah hero. Navigasi memakai scroll bawaan browser; animasi bersifat opsional lewat preferensi reduced motion.
- Katalog: pencarian judul/deskripsi dan daftar modul dari data yang sudah ada. Halaman modul dan bab tetap memakai rute asal.
- Lex AI: contoh pertanyaan mengisi kolom tanpa langsung mengirim. Chat tamu hanya berlaku selama sesi halaman; riwayat pengguna masuk memakai Supabase. Scroll mengikuti jawaban hanya saat pembaca berada dekat bagian terbaru. Respons AI tidak diverifikasi sebagai rujukan resmi.
- Halaman masuk, daftar, pemulihan sandi, dan area belajar tetap memakai auth/API yang sudah ada. Tidak ada migrasi data atau framework pada revisi ini.

Jalankan `npm run dev` untuk pratinjau. Di Node.js 24, jalankan `node --test tests/lex-stream.test.mjs` untuk menguji potongan data streaming, UTF-8, dan respons error Lex AI.

### Aktifkan riwayat Lex AI

**Status proyek Ruang Hukum:** migrasi riwayat diterapkan pada 21 Desember 2026. Tabel `lex_threads` dan `lex_messages` sudah aktif dengan RLS; akses anonim ditolak. Uji simpan, baca berurutan, pengiriman ulang tanpa duplikasi, isolasi dua akun, dan hapus lulus di transaksi verifikasi yang di-rollback. Langkah di bawah berlaku untuk database baru atau staging, bukan untuk menjalankan ulang migrasi di database yang sudah aktif.

1. Jalankan `supabase/migrations/20261221090000_lex_history.sql` di project Supabase staging yang dipakai aplikasi.
2. Gunakan dua akun uji, kirim pertanyaan dengan akun A, muat ulang, buka percakapan, lalu masuk dengan akun B. Riwayat A tidak boleh muncul. Coba hapus satu percakapan sebagai A.
3. Setelah verifikasi staging, terapkan migrasi yang sama sebelum merilis frontend. Jangan gunakan service-role key di browser.

Riwayat menyimpan setiap pesan yang berhasil disinkronkan, termasuk respons yang dihentikan bila sudah ada teks. Pengguna dapat menghapus percakapannya; chat tamu tidak tersimpan setelah halaman ditutup. Konteks yang diteruskan ke layanan AI dibatasi pada 24 pesan terakhir yang lengkap, terpisah dari seluruh riwayat yang dapat dibuka. Pesan yang gagal tersinkron ditandai di UI dan dapat dicoba ulang sebelum meninggalkan halaman.

Foto editorial:
- [Law library at Umich](https://commons.wikimedia.org/wiki/File:Law_library_at_Umich.jpg) oleh Cadop (CC0).
- [Trialcourtroom](https://commons.wikimedia.org/wiki/File:Trialcourtroom.JPG) oleh Cstpierre (public domain).
- [Indonesian Supreme Court](https://commons.wikimedia.org/wiki/File:IndonesianSupremeCourt.jpg) oleh Davidelit (public domain; foto arsip untuk ilustrasi, bukan afiliasi).
