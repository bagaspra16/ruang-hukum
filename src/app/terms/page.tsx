'use client';

import Navbar from '@/components/Navbar';
import { useLanguage } from '@/lib/LanguageContext';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-10 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-gray-100 pb-6">
            <div className="inline-flex items-center gap-2 text-[#7a1c1c] text-xs font-semibold uppercase tracking-wider">
              <FileText size={14} />
              <span>{isId ? 'Ketentuan Layanan' : 'Terms of Service'}</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-gray-900">
              {isId ? 'Syarat dan Ketentuan Penggunaan' : 'Terms of Service'}
            </h1>
            <p className="text-xs text-gray-500">
              {isId ? 'Terakhir diperbarui: Desember 2026' : 'Last updated: December 2026'}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                1. {isId ? 'Sifat Edukatif Platform' : 'Educational Nature of the Platform'}
              </h2>
              <p>
                {isId
                  ? 'Ruang Hukum dan asisten AI (LexAI) disediakan semata-mata untuk tujuan pendidikan hukum. Informasi, analisis awal, maupun materi di platform ini bukan merupakan nasihat hukum profesional dan tidak menggantikan konsultasi dengan advokat atau konsultan hukum berlisensi.'
                  : 'Ruang Hukum and LexAI are provided solely for legal education purposes. Information, preliminary analysis, and materials on this platform do not constitute professional legal advice and do not replace consultation with a licensed attorney.'}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                2. {isId ? 'Akun dan Akses Pengguna' : 'User Accounts & Access Levels'}
              </h2>
              <p>
                {isId
                  ? 'Pengguna bertanggung jawab menjaga kerahasiaan kredensial akun. Akses materi, kuota LexAI, Kuis Bab, dan Try Out diatur sesuai status akun (Guest, Free, Premium, atau Admin). Upaya memanipulasi kuota atau melewati pembatasan akses dilarang keras.'
                  : 'Users are responsible for maintaining the confidentiality of their account credentials. Access to materials, LexAI quotas, Chapter Quizzes, and Try Outs is governed by account tier (Guest, Free, Premium, or Admin). Bypassing access controls or manipulating quotas is strictly prohibited.'}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                3. {isId ? 'Langganan Premium & Uji Coba Gratis' : 'Premium Subscriptions & Free Trial'}
              </h2>
              <p>
                {isId
                  ? 'Setiap akun berhak atas satu kali Uji Coba Gratis Premium (7 hari). Setelah masa uji coba atau langganan berakhir, akun otomatis kembali ke status Free tanpa menghapus riwayat belajar, hasil kuis, atau riwayat Try Out. Uji coba tidak akan otomatis ditagih menjadi langganan berbayar tanpa persetujuan eksplisit.'
                  : 'Each account is eligible for one Premium Free Trial (7 days). Upon expiration of a trial or subscription, the account automatically reverts to Free without deleting learning progress, quiz history, or Try Out records. Trials do not auto-convert into paid plans without explicit user consent.'}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                4. {isId ? 'Hak Kekayaan Intelektual' : 'Intellectual Property'}
              </h2>
              <p>
                {isId
                  ? 'Seluruh materi pembelajaran, bank soal kuis, soal Try Out, dan panduan persiapan merupakan milik Ruang Hukum dan dilindungi hukum yang berlaku.'
                  : 'All learning materials, quiz question banks, Try Out assessments, and preparation guides are the intellectual property of Ruang Hukum and protected by applicable law.'}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
