'use client';
import RouteLoading from '@/components/RouteLoading';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  ChevronRight,
  Scale,
  Shield,
  Users,
  Search,
  Briefcase,
  BookMarked,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { moduleContent } from '@/lib/mock-data-i18n';
import type { Chapter } from '@/lib/chapter-data';
import type { Lang } from '@/lib/translations';
import { Lock } from 'lucide-react';
import { useLearningState } from '@/lib/learning-state';
import { useLanguage } from '@/lib/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Scale, BookOpen, Shield, Users, Search, Briefcase,
};

const moduleImages: Record<string, string> = {
  'legal-science': 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1000&q=70',
  'introduction-to-law': 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=1000&q=70',
  'criminal-law': 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=1000&q=70',
  'legal-clinic': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=70',
  'legal-reasoning': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&q=70',
  'career-preparation': 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1000&q=70',
};

function ModuleContent({chapterLists,signedIn}: {chapterLists:Record<Lang,Chapter[]>;signedIn:boolean}) {
  const routeParams = useParams();
  const slug = (routeParams?.slug as string) || '';
  const { t, lang } = useLanguage();
  const currentModule = moduleContent[lang].find((m) => m.slug === slug);
  const {state:learning}=useLearningState(signedIn);
  const completedChapterIds=new Set(learning.completed);
  if (!currentModule) notFound();
  
  const chapters = chapterLists[lang];
  const completedCount = chapters.filter(c => completedChapterIds.has(c.id)).length;
  const progressPercent = chapters.length > 0 ? Math.round((completedCount / chapters.length) * 100) : 0;
  const IconComponent = iconMap[currentModule.icon] || BookOpen;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      <Navbar />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-8">
        {/* Breadcrumb */}
        <Link
          href="/materials"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[#7a1c1c] text-sm mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          {t.chapter.backToMaterials}
        </Link>

        <div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start">
          {/* Subjects Sidebar - Horizontal scroll on mobile, vertical card on desktop */}
          <aside className="w-full lg:w-72 shrink-0">
            <h3 className="font-serif font-bold text-gray-800 text-sm mb-3 px-1">
              {lang === 'id' ? 'Mata Kuliah' : 'Subjects'}
            </h3>
            
            {/* Mobile Horizontal Pills (visible < lg) */}
            <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 scrollbar-none mb-4">
              {moduleContent[lang].map((m) => {
                const MIcon = iconMap[m.icon] || BookOpen;
                const isSelected = m.slug === slug;
                return (
                  <Link
                    key={m.id}
                    href={`/materials/${m.slug}`}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                      isSelected
                        ? 'bg-[#7a1c1c] text-white border-[#7a1c1c] shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <MIcon size={14} className={isSelected ? 'text-[#d4af37]' : 'text-gray-400'} />
                    <span>{m.title}</span>
                  </Link>
                );
              })}
            </div>

            {/* Desktop Vertical Nav (hidden < lg) */}
            <nav className="hidden lg:block bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
              {moduleContent[lang].map((m) => {
                const MIcon = iconMap[m.icon] || BookOpen;
                return (
                  <Link
                    key={m.id}
                    href={`/materials/${m.slug}`}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors ${
                      m.slug === slug ? 'bg-[#7a1c1c]/10 text-[#7a1c1c]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MIcon
                        size={16}
                        className={m.slug === slug ? 'text-[#7a1c1c]' : 'text-gray-400'}
                      />
                      <div>
                        <p className={`text-sm font-semibold leading-tight ${m.slug === slug ? 'text-[#7a1c1c]' : 'text-gray-700'}`}>
                          {m.title}
                        </p>
                        <p className="text-xs text-gray-400">{m.total_chapters} {t.chapter.chapters}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className={m.slug === slug ? 'text-[#7a1c1c]' : 'text-gray-300'} />
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Module Header Banner */}
            <div className="relative rounded-[2px] border border-white/10 overflow-hidden bg-[#2d0606]">
              <div
                className="absolute inset-0 opacity-20 bg-cover bg-right sepia-[.3]"
                style={{ backgroundImage: `url('${moduleImages[slug] || moduleImages['legal-science']}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#240505]/95 via-[#2d0606]/80 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 flex items-center gap-4 sm:gap-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[2px] border border-[#c9a648]/40 bg-[#240505]/80 flex items-center justify-center shrink-0">
                  <IconComponent size={24} className="text-[#c9a648]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[#c9a648] text-[11px] font-semibold tracking-[0.2em] uppercase mb-1">
                    {lang === 'id' ? 'MATERI HUKUM' : 'LEGAL MATERIALS'}
                  </p>
                  <h1 className="text-white font-serif font-semibold text-2xl sm:text-3xl mb-2">
                    {currentModule.title}
                  </h1>
                  <p className="text-white/75 text-sm max-w-2xl leading-relaxed">{currentModule.description}</p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3.5 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-1.5 text-white/75 text-xs">
                      <BookMarked size={13} className="text-[#c9a648]" />
                      <span>{currentModule.total_chapters} {t.chapter.chapters}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/75 text-xs">
                      <Clock size={13} className="text-[#c9a648]" />
                      <span>{lang === 'id' ? 'Estimasi' : 'Estimated'} {currentModule.estimated_duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chapters Section */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-8 space-y-6">
              {/* Chapter header with progress */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dfd5c6] pb-4">
                <h2 className="font-serif font-semibold text-xl text-[#240505]">{t.chapter.chapters}</h2>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-xs uppercase tracking-wider">{t.quiz.yourProgress}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 sm:w-28 h-1.5 bg-[#efe8dc] overflow-hidden">
                      <div
                        className="h-full bg-[#2d0606] transition-all"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <span className="text-[#240505] text-xs font-bold">
                      {completedCount} / {chapters.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Chapter list */}
              <div className="divide-y divide-[#dfd5c6] border border-[#dfd5c6]">
                {chapters.map((chapter) => {
                  const isCompleted = completedChapterIds.has(chapter.id);
                  return (
                    <div
                      key={chapter.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white hover:bg-[#fcfaf6] transition-colors"
                    >
                      <div
                        className={`w-9 h-9 rounded-[2px] flex items-center justify-center shrink-0 font-serif font-bold text-sm ${
                          isCompleted
                            ? 'bg-[#2d0606] text-[#c9a648]'
                            : 'bg-[#f5efe6] border border-[#dfd5c6] text-[#240505]'
                        }`}
                      >
                        {chapter.chapter_number}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif font-semibold text-[#240505] text-base mb-1 leading-tight">
                          {t.chapter.chapter} {chapter.chapter_number} — {chapter.title}
                        </h4>
                        <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                          {chapter.description}
                        </p>
                      </div>

                      <div className="hidden md:flex items-center gap-1.5 text-gray-500 text-xs shrink-0">
                        <BookMarked size={12} className="text-[#7a1c1c]" />
                        <span>{chapter.duration}</span>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {!signedIn && chapter.chapter_number > 1 ? (
                          <Link href={'/login?next='+encodeURIComponent(`/materials/${slug}/chapter/${chapter.id}`)} className="inline-flex items-center gap-2 border border-[#dfd5c6] px-4 py-2 text-xs font-semibold text-[#7a1c1c] rounded-[2px]"><Lock size={14}/>{lang==='id'?'Masuk untuk membuka':'Sign in to unlock'}</Link>
                        ) : isCompleted ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                              <CheckCircle2 size={13} />
                              <span>{t.chapter.completed}</span>
                            </span>
                            <Link
                              href={`/materials/${slug}/chapter/${chapter.id}`}
                              className="border border-[var(--border-hairline)] hover:border-[var(--oxblood)] text-[var(--oxblood)] font-semibold px-3 py-1.5 rounded-[2px] transition-colors text-xs"
                            >
                              {lang === 'id' ? 'Baca' : 'Read'}
                            </Link>
                          </>
                        ) : (
                          <Link
                            href={`/materials/${slug}/chapter/${chapter.id}`}
                            id={`start-chapter-${chapter.id}`}
                            className="bg-[var(--oxblood)] hover:bg-[var(--burgundy)] text-white font-semibold px-4 py-2 rounded-[2px] transition-colors text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
                          >
                            {lang === 'id' ? 'Mulai Bab' : 'Start Chapter'} <ChevronRight size={13} />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ModuleClient({chapterLists,signedIn}: {chapterLists:Record<Lang,Chapter[]>;signedIn:boolean}) {
  return (
    <Suspense fallback={<RouteLoading material/>}>
      <ModuleContent chapterLists={chapterLists} signedIn={signedIn} />
    </Suspense>
  );
}
