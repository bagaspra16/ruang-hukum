'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/lib/LanguageContext';
import {
  Users,
  BookOpen,
  HelpCircle,
  Brain,
  Scale,
  CreditCard,
  Flame,
  BarChart3,
  ShieldCheck,
  Plus,
} from 'lucide-react';

type AdminTab =
  | 'analytics'
  | 'users'
  | 'materials'
  | 'assessments'
  | 'lexai'
  | 'payments'
  | 'gamification';

export default function AdminDashboardPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');

  const tabs: { id: AdminTab; labelId: string; labelEn: string; icon: React.ElementType }[] = [
    { id: 'analytics', labelId: 'Analitik', labelEn: 'Analytics', icon: BarChart3 },
    { id: 'users', labelId: 'Pengguna', labelEn: 'Users', icon: Users },
    { id: 'materials', labelId: 'Materi', labelEn: 'Materials', icon: BookOpen },
    { id: 'assessments', labelId: 'Kuis & Try Out', labelEn: 'Quizzes & Try Out', icon: HelpCircle },
    { id: 'lexai', labelId: 'LexAI & DB Hukum', labelEn: 'LexAI & Legal DB', icon: Brain },
    { id: 'payments', labelId: 'Langganan & Bayar', labelEn: 'Subscriptions', icon: CreditCard },
    { id: 'gamification', labelId: 'Gamifikasi', labelEn: 'Gamification', icon: Flame },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1300px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7a1c1c]/10 text-[#7a1c1c] text-xs font-semibold">
              <ShieldCheck size={14} />
              <span>{isId ? 'Panel Administrator' : 'Administrator Panel'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
              {isId ? 'Admin Dashboard Ruang Hukum' : 'Ruang Hukum Admin Dashboard'}
            </h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#7a1c1c] text-white shadow-xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <Icon size={16} />
                <span>{isId ? tab.labelId : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: isId ? 'Total Pengguna' : 'Total Users', value: '1,284' },
              { label: isId ? 'Pengguna Premium' : 'Premium Users', value: '342' },
              { label: isId ? 'Kuis Diselesaikan' : 'Quizzes Completed', value: '4,910' },
              { label: isId ? 'Pertanyaan LexAI Hari Ini' : 'LexAI Queries Today', value: '865' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
                <div className="text-xs text-gray-500">{stat.label}</div>
                <div className="text-2xl font-serif font-bold text-gray-900 mt-1">{stat.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-serif font-bold text-gray-900">
              {isId ? 'Manajemen Pengguna & Peran' : 'User & Role Management'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase border-b border-gray-100">
                  <tr>
                    <th className="py-3 pr-4">{isId ? 'Nama' : 'Name'}</th>
                    <th className="py-3 pr-4">Email</th>
                    <th className="py-3 pr-4">{isId ? 'Peran' : 'Role'}</th>
                    <th className="py-3">{isId ? 'Status' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-gray-900">Alya Putri</td>
                    <td className="py-3 pr-4 text-gray-600">alya@ruanghukum.id</td>
                    <td className="py-3 pr-4"><span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold">Premium</span></td>
                    <td className="py-3 text-emerald-700 font-medium">Active</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-gray-900">Budi Santoso</td>
                    <td className="py-3 pr-4 text-gray-600">budi@ruanghukum.id</td>
                    <td className="py-3 pr-4"><span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">Free</span></td>
                    <td className="py-3 text-emerald-700 font-medium">Active</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif font-bold text-gray-900">
                {isId ? 'Manajemen Materi (18 Bab)' : 'Learning Materials (18 Chapters)'}
              </h2>
              <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7a1c1c] text-white text-xs font-semibold">
                <Plus size={14} />
                <span>{isId ? 'Tambah Bab' : 'Add Chapter'}</span>
              </button>
            </div>
            <p className="text-sm text-gray-600">
              {isId
                ? 'Kelola kategori Pengantar Ilmu Hukum, Hukum Pidana, dan Riset Hukum serta level akses (Preview, Free, Premium).'
                : 'Manage Introduction to Law, Criminal Law, and Legal Research chapters and access levels (Preview, Free, Premium).'}
            </p>
          </div>
        )}

        {activeTab === 'assessments' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-serif font-bold text-gray-900">
              {isId ? 'Bank Soal Kuis Bab, Try Out & Panduan Persiapan' : 'Chapter Quizzes, Try Outs & Prep Guides'}
            </h2>
            <p className="text-sm text-gray-600">
              {isId
                ? 'Konfigurasi jumlah soal (Easy 20, Medium 35, Hard 50), durasi Try Out, nilai kelulusan (75), dan Panduan Persiapan.'
                : 'Configure question counts (Easy 20, Medium 35, Hard 50), Try Out durations, passing grades (75), and Preparation Guides.'}
            </p>
          </div>
        )}

        {activeTab === 'lexai' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Scale size={18} className="text-[#7a1c1c]" />
              <h2 className="text-lg font-serif font-bold text-gray-900">
                {isId ? 'Konfigurasi LexAI & Database Hukum (RAG)' : 'LexAI & Legal Database (RAG)'}
              </h2>
            </div>
            <p className="text-sm text-gray-600">
              {isId
                ? 'Atur kuota harian (Guest: 3, Free: 10/hari WIB), mode lanjutan Premium, serta status regulasi pada basis data hukum.'
                : 'Configure daily quotas (Guest: 3, Free: 10/day WIB), Premium modes, and regulation statuses in the legal database.'}
            </p>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-serif font-bold text-gray-900">
              {isId ? 'Paket Langganan & Riwayat Pembayaran' : 'Subscription Packages & Payments'}
            </h2>
            <p className="text-sm text-gray-600">
              {isId
                ? 'Paket aktif: Free (Rp0), 3 Bulan (Rp28.000), 6 Bulan (Rp50.000), 1 Tahun (Rp80.000). Uji Coba Gratis: 7 Hari.'
                : 'Active plans: Free (Rp0), 3 Months (Rp28,000), 6 Months (Rp50,000), 1 Year (Rp80,000). Free Trial: 7 Days.'}
            </p>
          </div>
        )}

        {activeTab === 'gamification' && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-serif font-bold text-gray-900">
              {isId ? 'Fokus Hukum Harian, Kutipan & Lencana' : 'Daily Legal Focus, Quotes & Badges'}
            </h2>
            <p className="text-sm text-gray-600">
              {isId
                ? 'Kelola topik Daily Legal Focus, kutipan motivasi harian, aturan lencana pencapaian, dan pengingat belajar.'
                : 'Manage Daily Legal Focus topics, rotating motivational quotes, achievement badge rules, and learning reminders.'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
