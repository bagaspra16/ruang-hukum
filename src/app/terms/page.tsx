'use client';

import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/lib/LanguageContext';

export default function TermsPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const sections = [
    {
      num: '01',
      title: isId ? 'Sifat Edukatif Platform' : 'Educational Nature of the Platform',
      body: isId
        ? 'Ruang Hukum dan asisten AI (LexAI) disediakan semata-mata untuk tujuan pendidikan hukum. Informasi, analisis awal, maupun materi di platform ini bukan merupakan nasihat hukum profesional dan tidak menggantikan konsultasi dengan advokat atau konsultan hukum berlisensi.'
        : 'Ruang Hukum and LexAI are provided solely for legal education purposes. Information, preliminary analysis, and materials on this platform do not constitute professional legal advice and do not replace consultation with a licensed attorney.',
    },
    {
      num: '02',
      title: isId ? 'Akun dan Akses Pengguna' : 'User Accounts & Access Levels',
      body: isId
        ? 'Pengguna bertanggung jawab menjaga kerahasiaan kredensial akun. Akses materi, kuota LexAI, Kuis Bab, dan Try Out diatur sesuai status akun (Guest, Free, Premium, atau Admin). Upaya memanipulasi kuota atau melewati pembatasan akses dilarang keras.'
        : 'Users are responsible for maintaining the confidentiality of their account credentials. Access to materials, LexAI quotas, Chapter Quizzes, and Try Outs is governed by account tier (Guest, Free, Premium, or Admin). Bypassing access controls or manipulating quotas is strictly prohibited.',
    },
    {
      num: '03',
      title: isId ? 'Langganan Premium & Uji Coba Gratis' : 'Premium Subscriptions & Free Trial',
      body: isId
        ? 'Setiap akun berhak atas satu kali Uji Coba Gratis Premium (7 hari). Setelah masa uji coba atau langganan berakhir, akun otomatis kembali ke status Free tanpa menghapus riwayat belajar, hasil kuis, atau riwayat Try Out. Uji coba tidak akan otomatis ditagih menjadi langganan berbayar tanpa persetujuan eksplisit.'
        : 'Each account is eligible for one Premium Free Trial (7 days). Upon expiration of a trial or subscription, the account automatically reverts to Free without deleting learning progress, quiz history, or Try Out records. Trials do not auto-convert into paid plans without explicit user consent.',
    },
    {
      num: '04',
      title: isId ? 'Hak Kekayaan Intelektual' : 'Intellectual Property',
      body: isId
        ? 'Seluruh materi pembelajaran, bank soal kuis, soal Try Out, dan panduan persiapan merupakan milik Ruang Hukum dan dilindungi hukum yang berlaku.'
        : 'All learning materials, quiz question banks, Try Out assessments, and preparation guides are the intellectual property of Ruang Hukum and protected by applicable law.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      <Navbar />
      <PageHeader
        eyebrow={isId ? 'Ketentuan Layanan' : 'Terms of Service'}
        title={isId ? 'Syarat dan Ketentuan Penggunaan' : 'Terms of Service'}
        subtitle={isId ? 'Terakhir diperbarui: Desember 2026' : 'Last updated: December 2026'}
      />

      <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-12">
        <div className="bg-white border border-[#dfd5c6] rounded-[2px] divide-y divide-[#dfd5c6]">
          {sections.map((s) => (
            <section key={s.num} className="p-6 sm:p-8 lg:p-10 grid md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7a1c1c] uppercase">
                  Pasal {s.num}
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
