'use client';

import Navbar from '@/components/Navbar';
import { useLanguage } from '@/lib/LanguageContext';
import { Shield } from 'lucide-react';

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-10 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-gray-100 pb-6">
            <div className="inline-flex items-center gap-2 text-[#7a1c1c] text-xs font-semibold uppercase tracking-wider">
              <Shield size={14} />
              <span>{isId ? 'Kebijakan Privasi' : 'Privacy Policy'}</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-gray-900">
              {isId ? 'Kebijakan Privasi & Perlindungan Data' : 'Privacy Policy & Data Protection'}
            </h1>
            <p className="text-xs text-gray-500">
              {isId ? 'Terakhir diperbarui: Desember 2026' : 'Last updated: December 2026'}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                1. {isId ? 'Data yang Kami Kumpulkan' : 'Data We Collect'}
              </h2>
              <p>
                {isId
                  ? 'Kami mengumpulkan data akun (nama lengkap, alamat email, kata sandi terenkripsi), progres pembelajaran, riwayat Kuis Bab dan Try Out, riwayat percakapan LexAI, serta dokumen yang Anda unggah secara sukarela untuk analisis dokumen.'
                  : 'We collect account details (full name, email address, hashed password), learning progress, Chapter Quiz and Try Out history, LexAI conversation history, and documents you voluntarily upload for analysis.'}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                2. {isId ? 'Perlindungan Dokumen & Percakapan AI' : 'AI Conversation & Document Protection'}
              </h2>
              <p>
                {isId
                  ? 'Percakapan LexAI dan dokumen PDF/DOCX yang diunggah bersifat pribadi dan hanya dapat diakses oleh pemilik akun yang sah. Dokumen divalidasi ukuran dan formatnya serta disimpan secara aman tanpa tautan publik yang dapat ditebak.'
                  : 'LexAI conversations and uploaded PDF/DOCX documents are private and restricted to the authorized account owner. Uploaded files are validated for format and size and stored securely without predictable public URLs.'}
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                3. {isId ? 'Penghapusan Akun & Retensi Data' : 'Account Deletion & Data Retention'}
              </h2>
              <p>
                {isId
                  ? 'Pengguna dapat mengajukan penghapusan akun melalui halaman Pengaturan. Penghapusan akun mengikuti kebijakan retensi data yang berlaku dan tetap menjaga catatan transaksi keuangan yang wajib disimpan sesuai ketentuan hukum.'
                  : 'Users may request account deletion through the Settings page. Account deletion follows our data-retention policy while preserving financial transaction records required by law.'}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
