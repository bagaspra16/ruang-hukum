'use client';
import RouteLoading from '@/components/RouteLoading';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { toast } from 'sonner';
import { useLearningState, setLearningComplete } from '@/lib/learning-state';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  ChevronLeft,
  ChevronRight,
  Scale,
  Shield,
  Users,
  Search,
  Briefcase,
  CheckCircle2,
  Lock,
  Download,
  FileText,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import MaterialContent from '@/components/MaterialContent';
import { buildRichChapterContent } from '@/lib/chapter-content';
import { moduleContent } from '@/lib/mock-data-i18n';
import type { Chapter } from '@/lib/chapter-data';
import type { Lang } from '@/lib/translations';
import { useLanguage } from '@/lib/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Scale, BookOpen, Shield, Users, Search, Briefcase,
};

function ChapterContent({ chapterLists, signedIn }: { chapterLists: Record<Lang, Chapter[]>; signedIn:boolean }) {
  const routeParams = useParams();
  const slug = (routeParams?.slug as string) || '';
  const id = (routeParams?.id as string) || '';
  const { t, lang } = useLanguage();
  
  const currentModule = moduleContent[lang].find((m) => m.slug === slug);
  const chapters = chapterLists[lang];
  const chapterIndex = chapters.findIndex((c) => c.id === id);
  
  if (!currentModule || chapterIndex === -1) notFound();
  
  const chapter = chapters[chapterIndex];
  const prevChapter = chapters[chapterIndex - 1];
  const nextChapter = chapters[chapterIndex + 1];
  const IconComponent = iconMap[currentModule.icon] || BookOpen;

  const {state:learning,loading:learningLoading,error:learningError,refresh}=useLearningState(signedIn);
  const [saving,setSaving]=useState(false);
  const isChapterDone=learning.completed.includes(chapter.id);
  const toggleChapterComplete=async()=>{
    if(!signedIn){window.location.assign('/login?next='+encodeURIComponent('/materials/'+slug+'/chapter/'+id));return;}
    if(saving || learningLoading || learningError)return;
    setSaving(true);
    try{await setLearningComplete(chapter.id,!isChapterDone);await refresh();toast.success(lang==='id'?'Progress tersimpan di akun.':'Progress saved to your account.');}
    catch{toast.error(lang==='id'?'Progress belum tersimpan. Coba lagi.':'Progress could not be saved. Try again.');}
    finally{setSaving(false);}
  };

  const handleDownloadNotes = (assetName: string) => {
    const textContent = buildRichChapterContent(
      chapter.title,
      chapter.description,
      chapter.content_body,
      currentModule.title,
      lang
    );
    const blob = new Blob([`${chapter.title}\n\n${textContent}`], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-bab-${chapter.chapter_number}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(
      lang === 'id' ? `Mengunduh ringkasan: ${assetName}` : `Downloading summary: ${assetName}`
    );
  };

  const downloadableAssets = lang === 'id' ? [
    { name: `Bab ${chapter.chapter_number} - ${chapter.title} (PDF)`, type: 'PDF', size: '1.2 MB', icon: FileText },
    { name: 'Ringkasan & Poin Kunci (PPT)', type: 'PPT', size: '850 KB', icon: FileText },
    { name: 'Bacaan Tambahan', type: 'DOC', size: '420 KB', icon: FileText },
  ] : [
    { name: `Chapter ${chapter.chapter_number} - ${chapter.title} (PDF)`, type: 'PDF', size: '1.2 MB', icon: FileText },
    { name: 'Summary & Key Points (PPT)', type: 'PPT', size: '850 KB', icon: FileText },
    { name: 'Additional Reading', type: 'DOC', size: '420 KB', icon: FileText },
  ];

  const learningObjectives = lang === 'id' ? [
    `Memahami konsep ${chapter.title.toLowerCase()}.`,
    `Mengidentifikasi jenis-jenis dan asas utama ${chapter.title.toLowerCase()}.`,
    `Menerapkan pemahaman ${chapter.title.toLowerCase()} dalam permasalahan hukum praktis.`,
  ] : [
    `Understand the concept of ${chapter.title.toLowerCase()}.`,
    `Identify the main types and principles of ${chapter.title.toLowerCase()}.`,
    `Apply ${chapter.title.toLowerCase()} in practical legal problems.`,
  ];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      <Navbar />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-8">
        {/* Breadcrumb */}
        <Link
          href={`/materials/${slug}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[#7a1c1c] text-sm mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          {t.chapter.backToMaterials}
        </Link>

        {/* Mobile Chapter Switcher (visible < lg) */}
        <div className="lg:hidden mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-700">{currentModule.title}</span>
            <span className="text-[11px] text-gray-500">{chapters.length} {t.chapter.chapters}</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {chapters.map((c, idx) => {
              const isActive = c.id === id;
              const isCompleted = learning.completed.includes(c.id);
              return (
                <Link
                  key={c.id}
                  href={`/materials/${slug}/chapter/${c.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                    isActive
                      ? 'bg-[#7a1c1c] text-white border-[#7a1c1c] shadow-xs'
                      : isCompleted
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-white text-gray-700 border-gray-200'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isActive ? 'bg-white text-[#7a1c1c]' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {c.chapter_number}
                  </span>
                  <span>{lang === 'id' ? 'Bab' : 'Ch.'} {c.chapter_number}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start">
          {/* Left Sidebar - Chapter Navigation (hidden on mobile, shown on desktop) */}
          <aside className="hidden lg:block lg:w-64 xl:w-72 shrink-0">
            {/* Module info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden mb-4">
              <div
                className="p-4 flex items-center gap-3"
                style={{ background: 'linear-gradient(135deg, #4a0e0e 0%, #7a1c1c 100%)' }}
              >
                <IconComponent size={18} className="text-[#d4af37]" />
                <div>
                  <p className="text-white font-semibold text-sm">{currentModule.title}</p>
                  <p className="text-white/60 text-xs">{chapters.length} {t.chapter.chapters}</p>
                </div>
              </div>

              {/* Chapter list */}
              <div className="divide-y divide-gray-100">
                {chapters.map((c, idx) => {
                  const isActive = c.id === id;
                  const isCompleted = learning.completed.includes(c.id);
                  return (
                    <Link
                      key={c.id}
                      href={`/materials/${slug}/chapter/${c.id}`}
                      className={`flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors ${
                        isActive ? 'bg-[#7a1c1c]/10 text-[#7a1c1c]' : ''
                      }`}
                    >
                      {/* Number circle */}
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isActive
                            ? 'bg-[#7a1c1c] text-white'
                            : isCompleted
                            ? 'bg-[#7a1c1c]/10 text-[#7a1c1c]'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {c.chapter_number}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-xs font-medium leading-tight line-clamp-2 ${
                            isActive ? 'text-[#7a1c1c]' : 'text-gray-700'
                          }`}
                        >
                          {c.title}
                        </p>
                        {isActive && (
                          <p className="text-[#7a1c1c]/60 text-xs mt-0.5">
                            {lang === 'id' ? 'Bab Saat Ini' : 'Current Chapter'}
                          </p>
                        )}
                      </div>
                      {isCompleted && <CheckCircle2 size={14} className="text-green-500 shrink-0" />}
                      {c.is_locked && <Lock size={14} className="text-gray-300 shrink-0" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Chapter Header Banner */}
            <div className="relative rounded-[2px] border border-white/10 overflow-hidden bg-[#2d0606]">
              <div
                className="absolute inset-0 opacity-20 bg-cover bg-right sepia-[.3]"
                style={{ backgroundImage: `url('/wallpapers/wallpaper-1.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#240505]/95 via-[#2d0606]/80 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8">
                <p className="text-[#c9a648] text-[11px] font-semibold tracking-[0.2em] uppercase mb-2">
                  {currentModule.title.toUpperCase()}
                </p>
                <h1 className="text-white font-serif font-semibold text-2xl md:text-3xl mb-2">
                  {t.chapter.chapter} {chapter.chapter_number} — {chapter.title}
                </h1>
                <p className="text-white/75 text-sm mb-4 max-w-3xl leading-relaxed">{chapter.description}</p>
                <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/75 text-xs">
                    <BookOpen size={13} className="text-[#c9a648]" />
                    <span>{t.chapter.chapter} {chapter.chapter_number} {t.chapter.of} {chapters.length}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white/75 text-xs">
                    <Clock size={13} className="text-[#c9a648]" />
                    <span>{lang === 'id' ? 'Estimasi waktu' : 'Estimated time'}: {chapter.duration}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Left Column */}
              <div className="flex-1 space-y-6">
                {/* Main Text Card */}
                <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#dfd5c6] flex-wrap gap-3">
                    <h3 className="font-serif font-semibold text-[#240505] text-base flex items-center gap-2">
                      <FileText size={17} className="text-[#7a1c1c]" />
                      <span>{lang === 'id' ? 'Pengantar & Pembahasan' : 'Introduction & Explanation'}</span>
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-[#efe8dc] overflow-hidden">
                          <div
                            className="h-full bg-[#2d0606] transition-all"
                            style={{ width: isChapterDone ? '100%' : '0%' }}
                          />
                        </div>
                        <span className="text-[#240505] text-xs font-semibold">
                          {isChapterDone ? '100%' : '0%'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={toggleChapterComplete}
                        disabled={signedIn&&(saving||learningLoading||learningError)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer ${
                          isChapterDone
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : 'bg-[var(--oxblood)] text-white hover:bg-[var(--burgundy)]'
                        }`}
                      >
                        <CheckCircle2 size={13} />
                        <span>
                          {isChapterDone
                            ? lang === 'id'
                              ? 'Selesai'
                              : 'Completed'
                            : lang === 'id'
                            ? 'Tandai Selesai'
                            : 'Mark Complete'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {learningError&&signedIn&&<p role="alert" className="text-sm text-amber-700">{lang==='id'?'Progress akun belum dapat dimuat.':'Account progress unavailable.'} <button onClick={refresh} className="underline">Retry</button></p>}
                  <MaterialContent
                    body={buildRichChapterContent(
                      chapter.title,
                      chapter.description,
                      chapter.content_body,
                      currentModule.title,
                      lang
                    )}
                  />
                </div>

                {/* Key Takeaways & Chapter Summary */}
                <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#dfd5c6] pb-3">
                    <FileText size={17} className="text-[#7a1c1c]" />
                    <h3 className="font-serif font-semibold text-[#240505] text-base">
                      {lang === 'id' ? 'Ringkasan & Poin Kunci' : 'Key Takeaways & Chapter Summary'}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {chapter.description}
                  </p>
                  <div className="bg-[#faf7f2] border border-[#dfd5c6] rounded-[2px] p-5 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7a1c1c]">
                      {lang === 'id' ? 'Poin Penting untuk Diingat' : 'Key Points to Remember'}
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {learningObjectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-[#7a1c1c] mt-0.5 shrink-0" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:w-80 space-y-5">
                {/* Learning Objectives */}
                <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-5 space-y-3">
                  <div className="flex items-center gap-2 border-b border-[#dfd5c6] pb-2.5">
                    <FileText size={15} className="text-[#7a1c1c]" />
                    <h3 className="font-serif font-semibold text-[#240505] text-sm">
                      {lang === 'id' ? 'Tujuan Pembelajaran' : 'Learning Objectives'}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-xs">
                    {lang === 'id' ? 'Setelah menyelesaikan bab ini, Anda akan dapat:' : 'After completing this chapter, you will be able to:'}
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {learningObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-gray-700 leading-snug">
                        <CheckCircle2 size={14} className="text-[#7a1c1c] mt-0.5 shrink-0" strokeWidth={2.5} />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={`/quiz/chapter/${chapter.id}`} className="inline-flex items-center gap-2 bg-[#2d0606] px-5 py-3 text-white rounded-[2px] text-sm font-semibold">{lang==='id'?'Kuis Bab Ini':'Chapter Quiz'}<ChevronRight size={16}/></Link>
                {/* Downloadable Materials */}
                <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-5 space-y-3">
                  <div className="flex items-center gap-2 border-b border-[#dfd5c6] pb-2.5">
                    <BookOpen size={15} className="text-[#7a1c1c]" />
                    <h3 className="font-serif font-semibold text-[#240505] text-sm">
                      {lang === 'id' ? 'Materi Pendukung' : 'Materials'}
                    </h3>
                  </div>
                  <div className="space-y-2 pt-1">
                    {downloadableAssets.map((asset) => (
                      <div
                        key={asset.name}
                        className="flex items-center justify-between p-2.5 rounded-[2px] hover:bg-[#faf7f2] border border-[#dfd5c6] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-[2px] bg-[#2d0606] text-[#c9a648] flex items-center justify-center shrink-0">
                            <span className="text-[10px] font-bold">{asset.type}</span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[#240505] text-xs font-semibold truncate">{asset.name}</p>
                            <p className="text-gray-500 text-[10px]">{lang === 'id' ? 'Unduh' : 'Download'} • {asset.size}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadNotes(asset.name)}
                          className="text-gray-500 hover:text-[#7a1c1c] transition-colors p-1 cursor-pointer"
                          title={lang === 'id' ? 'Unduh Ringkasan Bab' : 'Download Chapter Notes'}
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-1">
                  {prevChapter ? (
                    <Link
                      href={`/materials/${slug}/chapter/${prevChapter.id}`}
                      className="flex-1 flex items-center justify-center gap-1.5 border border-[#2d0606] text-[#2d0606] hover:bg-[#2d0606]/5 font-semibold py-2.5 px-3 rounded-[2px] text-xs transition-colors"
                    >
                      <ChevronLeft size={14} />
                      <span>{lang === 'id' ? 'Sebelumnya' : 'Previous'}</span>
                    </Link>
                  ) : (
                    <div className="flex-1" />
                  )}

                  {nextChapter ? (
                    <Link
                      href={`/materials/${slug}/chapter/${nextChapter.id}`}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-[#2d0606] hover:bg-[#4a0e0e] text-white font-semibold py-2.5 px-3 rounded-[2px] text-xs transition-colors"
                    >
                      <span>{lang === 'id' ? 'Selanjutnya' : 'Next'}</span>
                      <ChevronRight size={14} />
                    </Link>
                  ) : (
                    <Link
                      href={`/materials/${slug}`}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 px-3 rounded-[2px] text-xs transition-colors"
                    >
                      <span>{lang === 'id' ? 'Selesai' : 'Complete'}</span>
                      <CheckCircle2 size={14} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChapterClient({ chapterLists, signedIn }: { chapterLists: Record<Lang, Chapter[]>; signedIn:boolean }) {
  return (
    <Suspense fallback={<RouteLoading material/>}>
      <ChapterContent chapterLists={chapterLists} signedIn={signedIn} />
    </Suspense>
  );
}
