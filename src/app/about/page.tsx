'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/lib/LanguageContext';
import { Scale, BookOpen, Brain, ShieldCheck, Users, Target, Eye, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const { lang } = useLanguage();

  const isId = lang === 'id';

  const pillars = [
    {
      icon: BookOpen,
      title: isId ? 'Materi Terstruktur' : 'Structured Learning',
      desc: isId
        ? '18 bab terkurasi di Pengantar Ilmu Hukum, Hukum Pidana, dan Riset Hukum dengan bahasa yang mudah dipahami.'
        : '18 curated chapters across Introduction to Law, Criminal Law, and Legal Research written in accessible language.',
    },
    {
      icon: Brain,
      title: isId ? 'Asisten Hukum LexAI' : 'LexAI Legal Assistant',
      desc: isId
        ? 'Kecerdasan buatan yang membantu memahami konsep hukum, riset regulasi, hingga analisis dokumen dengan rujukan yang jelas.'
        : 'AI-powered assistant helping you understand legal concepts, research regulations, and analyze documents with clear citations.',
    },
    {
      icon: ShieldCheck,
      title: isId ? 'Evaluasi & Try Out' : 'Assessments & Try Outs',
      desc: isId
        ? 'Kuis Bab bertingkat dan Try Out komprehensif untuk menguji pemahaman Anda secara terukur.'
        : 'Tiered Chapter Quizzes and comprehensive Try Outs to measure your legal understanding.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7a1c1c]/10 text-[#7a1c1c] text-xs font-semibold tracking-wide uppercase">
            <Scale size={14} />
            <span>{isId ? 'Tentang Ruang Hukum' : 'About Ruang Hukum'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-gray-900 leading-tight">
            {isId
              ? 'Satu Ruang, Kemungkinan Hukum Tanpa Batas.'
              : 'One Space, Endless Legal Possibilities.'}
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            {isId
              ? 'Ruang Hukum adalah platform pendidikan hukum digital yang dirancang untuk membantu mahasiswa hukum—khususnya mahasiswa tahun pertama—serta masyarakat umum memahami konsep hukum melalui materi terstruktur, evaluasi interaktif, dan asisten AI.'
              : 'Ruang Hukum is a digital legal education platform designed to help law students—especially first-year students—and the general public understand legal concepts through structured materials, interactive assessments, and AI-powered assistance.'}
          </p>
        </section>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-xs space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#7a1c1c]/10 flex items-center justify-center text-[#7a1c1c]">
              <Eye size={22} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              {isId ? 'Visi Kami' : 'Our Vision'}
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {isId
                ? 'Menjadi platform pendidikan hukum digital terdepan di Indonesia yang menjadikan ilmu hukum inklusif, terstruktur, akurat, dan mudah diakses oleh siapa saja.'
                : 'To become the leading digital legal education platform that makes legal knowledge inclusive, structured, accurate, and accessible to everyone.'}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-xs space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#d4af37]/15 flex items-center justify-center text-[#9a7b1c]">
              <Target size={22} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              {isId ? 'Misi Kami' : 'Our Mission'}
            </h2>
            <ul className="space-y-2.5 text-gray-600 text-sm sm:text-base">
              <li className="flex items-start gap-2">
                <span className="text-[#7a1c1c] font-bold">•</span>
                <span>
                  {isId
                    ? 'Menyajikan materi hukum dasar dengan bahasa yang jernih dan contoh praktis.'
                    : 'Deliver foundational legal materials with clear language and practical examples.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7a1c1c] font-bold">•</span>
                <span>
                  {isId
                    ? 'Membangun kebiasaan belajar konsisten melalui streak harian, target belajar, dan pencapaian.'
                    : 'Encourage consistent learning habits through daily streaks, goals, and achievement badges.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7a1c1c] font-bold">•</span>
                <span>
                  {isId
                    ? 'Menghadirkan LexAI yang bertanggung jawab, transparan, dan berbasis sumber hukum terverifikasi.'
                    : 'Provide responsible, transparent LexAI assistance grounded in verified legal sources.'}
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Pillars */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
              {isId ? 'Pilar Pembelajaran Kami' : 'Our Learning Pillars'}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {isId
                ? 'Dirancang khusus untuk menjembatani teori hukum dan pemahaman praktis.'
                : 'Purpose-built to bridge legal theory and practical understanding.'}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#7a1c1c] text-white flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[#7a1c1c] text-xs font-semibold uppercase tracking-wider">
              <Users size={14} />
              <span>{isId ? 'Tim Pengembang & Akademik' : 'Academic & Product Team'}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              {isId ? 'Dibangun oleh Praktisi & Pembelajar Hukum' : 'Built by Legal Educators & Technologists'}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {isId
                ? 'Tim Ruang Hukum terdiri dari akademisi hukum, peneliti, dan pengembang teknologi pendidikan yang berkomitmen menjaga akurasi materi serta keamanan data pengguna.'
                : 'The Ruang Hukum team brings together legal academics, researchers, and ed-tech engineers committed to legal accuracy and user data protection.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/materials"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7a1c1c] text-white text-sm font-semibold hover:bg-[#661616] transition-colors"
            >
              <span>{isId ? 'Jelajahi Materi' : 'Explore Materials'}</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/lex-ai"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              <span>{isId ? 'Coba LexAI' : 'Try LexAI'}</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
