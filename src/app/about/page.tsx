'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/lib/LanguageContext';
import { BookOpen, Brain, ShieldCheck, Users, Target, Eye, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const pillars = [
    {
      num: '01',
      icon: BookOpen,
      title: isId ? 'Materi Terstruktur' : 'Structured Learning',
      desc: isId
        ? '18 bab terkurasi di Pengantar Ilmu Hukum, Hukum Pidana, dan Riset Hukum dengan bahasa yang mudah dipahami.'
        : '18 curated chapters across Introduction to Law, Criminal Law, and Legal Research written in accessible language.',
    },
    {
      num: '02',
      icon: Brain,
      title: isId ? 'Asisten Hukum LexAI' : 'LexAI Legal Assistant',
      desc: isId
        ? 'Kecerdasan buatan yang membantu memahami konsep hukum, riset regulasi, hingga analisis dokumen dengan rujukan yang jelas.'
        : 'AI-powered assistant helping you understand legal concepts, research regulations, and analyze documents with clear citations.',
    },
    {
      num: '03',
      icon: ShieldCheck,
      title: isId ? 'Evaluasi & Try Out' : 'Assessments & Try Outs',
      desc: isId
        ? 'Kuis Bab bertingkat dan Try Out komprehensif untuk menguji pemahaman Anda secara terukur.'
        : 'Tiered Chapter Quizzes and comprehensive Try Outs to measure your legal understanding.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      <Navbar />

      <PageHeader
        eyebrow={isId ? 'Tentang Ruang Hukum' : 'About Ruang Hukum'}
        title={
          isId
            ? 'Satu Ruang, Kemungkinan Hukum Tanpa Batas.'
            : 'One Space, Endless Legal Possibilities.'
        }
        subtitle={
          isId
            ? 'Ruang Hukum adalah platform pendidikan hukum digital yang dirancang untuk membantu mahasiswa hukum—khususnya mahasiswa tahun pertama—serta masyarakat umum memahami konsep hukum secara sistematis.'
            : 'Ruang Hukum is a digital legal education platform designed to help law students and the general public understand legal concepts through structured materials, assessments, and AI.'
        }
      />

      <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-12 lg:py-16 space-y-14">
        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
          <div className="bg-white p-8 lg:p-10 space-y-4">
            <div className="flex items-center gap-3 text-[#7a1c1c]">
              <Eye size={18} />
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                {isId ? 'Visi' : 'Vision'}
              </span>
            </div>
            <h2 className="text-2xl font-serif font-semibold text-[#240505]">
              {isId ? 'Visi Kami' : 'Our Vision'}
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-[15px]">
              {isId
                ? 'Menjadi platform pendidikan hukum digital terdepan di Indonesia yang menjadikan ilmu hukum inklusif, terstruktur, akurat, dan mudah diakses oleh siapa saja.'
                : 'To become the leading digital legal education platform that makes legal knowledge inclusive, structured, accurate, and accessible to everyone.'}
            </p>
          </div>

          <div className="bg-white p-8 lg:p-10 space-y-4">
            <div className="flex items-center gap-3 text-[#7a1c1c]">
              <Target size={18} />
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                {isId ? 'Misi' : 'Mission'}
              </span>
            </div>
            <h2 className="text-2xl font-serif font-semibold text-[#240505]">
              {isId ? 'Misi Kami' : 'Our Mission'}
            </h2>
            <ul className="space-y-2.5 text-gray-600 text-sm sm:text-[15px]">
              <li className="flex items-start gap-2.5">
                <span className="text-[#7a1c1c] font-bold">—</span>
                <span>
                  {isId
                    ? 'Menyajikan materi hukum dasar dengan bahasa yang jernih dan contoh praktis.'
                    : 'Deliver foundational legal materials with clear language and practical examples.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#7a1c1c] font-bold">—</span>
                <span>
                  {isId
                    ? 'Membangun kebiasaan belajar konsisten melalui streak harian, target belajar, dan pencapaian.'
                    : 'Encourage consistent learning habits through daily streaks, goals, and achievement badges.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#7a1c1c] font-bold">—</span>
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
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#7a1c1c] font-semibold">
              {isId ? 'Pilar Pembelajaran' : 'Learning Pillars'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#240505]">
              {isId ? 'Pilar Utama Platform' : 'Our Core Learning Pillars'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white p-7 space-y-4">
                  <div className="flex items-center justify-between text-[#7a1c1c]">
                    <Icon size={18} />
                    <span className="text-[11px] font-semibold tracking-widest text-[#9c8b76]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[#240505]">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team CTA */}
        <section className="bg-[#2d0606] text-white p-8 lg:p-10 rounded-[2px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#c9a648] text-[11px] font-semibold uppercase tracking-[0.18em]">
              <Users size={14} />
              <span>{isId ? 'Tim Pengembang & Akademik' : 'Academic & Product Team'}</span>
            </div>
            <h2 className="text-2xl font-serif font-semibold text-white">
              {isId
                ? 'Dibangun oleh Praktisi & Pembelajar Hukum'
                : 'Built by Legal Educators & Technologists'}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {isId
                ? 'Tim Ruang Hukum terdiri dari akademisi hukum, peneliti, dan pengembang teknologi pendidikan yang berkomitmen menjaga akurasi materi serta keamanan data pengguna.'
                : 'The Ruang Hukum team brings together legal academics, researchers, and ed-tech engineers committed to legal accuracy and user data protection.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/materials"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#faf7f2] text-[#240505] text-sm font-semibold hover:bg-[#ece2d0] transition-colors"
            >
              <span>{isId ? 'Jelajahi Materi' : 'Explore Materials'}</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/lex-ai"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <span>{isId ? 'Coba LexAI' : 'Try LexAI'}</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
