'use client';

import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/lib/LanguageContext';

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const sections = [
    {
      num: '01',
      title: isId ? 'Data yang Kami Kumpulkan' : 'Data We Collect',
      body: isId
        ? 'Kami mengumpulkan data akun (nama lengkap, alamat email, kata sandi terenkripsi), progres pembelajaran, riwayat Kuis Bab dan Try Out, riwayat percakapan LexAI, serta dokumen yang Anda unggah secara sukarela untuk analisis dokumen.'
        : 'We collect account details (full name, email address, hashed password), learning progress, Chapter Quiz and Try Out history, LexAI conversation history, and documents you voluntarily upload for analysis.',
    },
    {
      num: '02',
      title: isId ? 'Perlindungan Dokumen & Percakapan AI' : 'AI Conversation & Document Protection',
      body: isId
        ? 'Percakapan LexAI dan dokumen PDF/DOCX yang diunggah bersifat pribadi dan hanya dapat diakses oleh pemilik akun yang sah. Dokumen divalidasi ukuran dan formatnya serta disimpan secara aman tanpa tautan publik yang dapat ditebak.'
        : 'LexAI conversations and uploaded PDF/DOCX documents are private and restricted to the authorized account owner. Uploaded files are validated for format and size and stored securely without predictable public URLs.',
    },
    {
      num: '03',
      title: isId ? 'Penghapusan Akun & Retensi Data' : 'Account Deletion & Data Retention',
      body: isId
        ? 'Pengguna dapat mengajukan penghapusan akun melalui halaman Pengaturan. Penghapusan akun mengikuti kebijakan retensi data yang berlaku dan tetap menjaga catatan transaksi keuangan yang wajib disimpan sesuai ketentuan hukum.'
        : 'Users may request account deletion through the Settings page. Account deletion follows our data-retention policy while preserving financial transaction records required by law.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      <Navbar />
      <PageHeader
        eyebrow={isId ? 'Kebijakan Privasi' : 'Privacy Policy'}
        title={isId ? 'Kebijakan Privasi & Perlindungan Data' : 'Privacy Policy & Data Protection'}
        subtitle={isId ? 'Terakhir diperbarui: Desember 2026' : 'Last updated: December 2026'}
      />

      <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-12">
        <div className="bg-white border border-[#dfd5c6] rounded-[2px] divide-y divide-[#dfd5c6]">
          {sections.map((s) => (
            <section key={s.num} className="p-6 sm:p-8 lg:p-10 grid md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7a1c1c] uppercase">
                  Bagian {s.num}
                </span>
              </div>
              <div className="md:col-span-9 space-y-2">
                <h2 className="text-xl font-serif font-semibold text-[#240505]">{s.title}</h2>
                <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed">{s.body}</p>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
