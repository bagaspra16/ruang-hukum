'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  HelpCircle,
  Scale,
  ArrowRight,
  Crown,
  BookMarked,
  Target,
  Award,
  Check,
  User,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useUser } from '@/lib/useUser';
import { moduleContent } from '@/lib/mock-data-i18n';
import { useLanguage } from '@/lib/LanguageContext';

const moduleImages = [
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80',
  'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&q=80',
  'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=400&q=80',
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80',
  'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&q=80',
];

export default function DashboardPage() {
  const { t, lang } = useLanguage();
  const { firstName, displayName, initials, email, university, major, learningGoal, loading } =
    useUser();
  const isId = lang === 'id';
  const modules = moduleContent[lang] || moduleContent.en;

  const [completedChaptersCount, setCompletedChaptersCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rh_completed_chapters');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompletedChaptersCount(parsed.length);
      }
    } catch {
      // ignore
    }
  }, []);

  const primaryActions = [
    {
      icon: BookOpen,
      label: t.quickMenu.legalMaterials,
      description: t.quickMenu.legalMaterialsDesc,
      href: '/materials',
    },
    {
      icon: HelpCircle,
      label: t.quickMenu.interactiveQuiz,
      description: t.quickMenu.interactiveQuizDesc,
      href: '/quiz',
    },
    {
      icon: Award,
      label: 'Try Out',
      description: isId ? 'Evaluasi pemahaman lintas bab' : 'Cross-chapter assessment',
      href: '/tryout',
    },
    {
      icon: Scale,
      label: 'Lex AI',
      description: t.quickMenu.expertContentDesc,
      href: '/lex-ai',
    },
  ];

  const totalChapters = modules.reduce((acc, m) => acc + (m.total_chapters || 0), 0);

  return (
    <div className="min-h-screen bg-[var(--ivory-surface)] text-[var(--ink)] pb-16">
      <Navbar />

      <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Left Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Editorial Welcome Header */}
            <section className="bg-[var(--oxblood)] text-white rounded-[2px] border border-white/10 p-7 sm:p-9 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 bg-cover bg-right sepia-[.3]"
                style={{ backgroundImage: `url('/wallpapers/wallpaper-1.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--oxblood-deep)]/95 via-[var(--oxblood)]/80 to-transparent" />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--antique-gold)] font-semibold">
                    {isId ? 'Dasbor Pembelajaran' : 'Learning Dashboard'}
                  </span>
                  <h1 className="text-white font-serif font-semibold text-3xl sm:text-4xl leading-tight">
                    {t.dashboard.greeting}, {loading ? '…' : firstName || (isId ? 'Pembelajar' : 'Learner')}!
                  </h1>
                  <p className="text-white/75 text-sm max-w-xl">{t.dashboard.subtitle}</p>
                </div>

                <Link
                  href="/materials"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[var(--ivory-surface)] text-[var(--oxblood-deep)] text-xs uppercase tracking-wider font-semibold hover:bg-[var(--ivory)] transition-colors shrink-0"
                >
                  <span>{isId ? 'Lanjut Belajar' : 'Continue Learning'}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </section>

            {/* 4 Primary Actions */}
            <section className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--burgundy)] font-semibold">
                {t.dashboard.continueLearning}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)]">
                {primaryActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group bg-white hover:bg-[var(--ivory-surface)] p-5 transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="w-9 h-9 bg-[var(--oxblood)] group-hover:bg-[var(--burgundy)] rounded-[2px] flex items-center justify-center transition-colors">
                          <Icon size={16} className="text-[var(--antique-gold)]" />
                        </div>
                        <h3 className="font-serif font-semibold text-[var(--oxblood)] text-base leading-snug">
                          {item.label}
                        </h3>
                        <p className="text-[var(--ink-muted)] text-xs leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--burgundy)]">
                        <span>{isId ? 'Buka' : 'Open'}</span>
                        <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Learning Categories */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div className="flex items-center gap-2">
                  <BookMarked size={16} className="text-[var(--burgundy)]" />
                  <h2 className="text-[var(--oxblood)] font-serif font-semibold text-xl">
                    {t.dashboard.featuredResources}
                  </h2>
                </div>
                <Link
                  href="/materials"
                  className="inline-flex items-center gap-1.5 text-[var(--burgundy)] text-xs font-semibold uppercase tracking-wider hover:underline"
                >
                  {t.dashboard.viewAll} <ArrowRight size={12} />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)]">
                {modules.map((module, index) => (
                  <Link
                    key={module.id}
                    href={`/materials/${module.slug}`}
                    className="group bg-white hover:bg-[var(--ivory-surface)] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-32 w-full overflow-hidden bg-[var(--oxblood-deep)]">
                        <Image
                          src={moduleImages[index]}
                          alt={module.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          className="object-cover opacity-85 sepia-[.3] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--oxblood-deep)]/75 to-transparent" />
                        <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--antique-gold)]">
                          0{index + 1} · {module.total_chapters} {t.dashboard.chapters}
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5">
                        <h3 className="font-serif font-semibold text-[var(--oxblood)] text-base leading-snug group-hover:text-[var(--burgundy)] transition-colors">
                          {module.title}
                        </h3>
                        <p className="text-[var(--ink-muted)] text-xs line-clamp-2 leading-relaxed">
                          {module.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-4 pt-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--burgundy)]">
                      <span>{t.dashboard.explore}</span>
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar — Clean Profile, Real Progress & Upgrade */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Student Summary & Progress Card */}
            <div className="bg-white rounded-[2px] border border-[var(--border-hairline)] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-[2px] bg-[var(--oxblood)] text-[var(--antique-gold)] font-serif font-bold text-sm flex items-center justify-center shrink-0">
                    {loading ? '…' : initials || <User size={16} />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif font-semibold text-[var(--oxblood)] text-base truncate">
                      {loading ? '—' : displayName}
                    </h3>
                    <p className="text-[var(--ink-muted)] text-xs truncate">{loading ? '' : email}</p>
                  </div>
                </div>
                <Link
                  href="/profile"
                  className="text-xs font-semibold text-[var(--burgundy)] hover:underline shrink-0"
                >
                  {t.dashboard.editProfile}
                </Link>
              </div>

              {/* Recorded Progress */}
              <div className="bg-[var(--ivory)] border border-[var(--border-hairline)] rounded-[2px] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--oxblood)] flex items-center gap-1.5">
                    <Target size={13} className="text-[var(--burgundy)]" />
                    {isId ? 'Progres Materi' : 'Material Progress'}
                  </span>
                  <span className="font-serif font-bold text-[var(--oxblood)]">
                    {completedChaptersCount} / {totalChapters} {t.dashboard.chapters}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white overflow-hidden">
                  <div
                    className="h-full bg-[var(--oxblood)] transition-all"
                    style={{
                      width: `${totalChapters > 0 ? Math.min(100, Math.round((completedChaptersCount / totalChapters) * 100)) : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">{t.dashboard.university}</span>
                  <span className="font-medium text-[var(--ink)]">{loading ? '—' : university || '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">{t.dashboard.programMajor}</span>
                  <span className="font-medium text-[var(--ink)]">{loading ? '—' : major || '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">{t.dashboard.learningGoal}</span>
                  <span className="font-medium text-[var(--ink)]">{loading ? '—' : learningGoal || '—'}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs">
                <Link href="/progress" className="font-semibold text-[var(--burgundy)] hover:underline">
                  {isId ? 'Lihat Statistik Lengkap' : 'View Full Progress'}
                </Link>
                <Link href="/preparation-guide" className="font-semibold text-[var(--oxblood)] hover:underline">
                  {isId ? 'Panduan Try Out →' : 'Prep Guide →'}
                </Link>
              </div>
            </div>

            {/* Single Clean Premium Card */}
            <div className="bg-[var(--oxblood)] text-white rounded-[2px] border border-[var(--antique-gold)]/30 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-[var(--antique-gold)]">
                <Crown size={16} />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Premium Access
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-semibold text-white text-xl">{t.dashboard.freeTrial}</h3>
                <p className="text-white/75 text-xs leading-relaxed">{t.dashboard.freeTrialDesc}</p>
              </div>
              <ul className="space-y-2 text-xs text-white/90 pt-2 border-t border-white/10">
                <li className="flex items-center gap-2">
                  <Check size={13} className="text-[var(--antique-gold)] shrink-0" />
                  <span>{t.dashboard.unlockAllMaterials}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={13} className="text-[var(--antique-gold)] shrink-0" />
                  <span>{t.dashboard.unlockQuizzes}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={13} className="text-[var(--antique-gold)] shrink-0" />
                  <span>{t.dashboard.unlockExpert}</span>
                </li>
              </ul>
              <Link
                href="/subscription"
                className="block text-center w-full py-2.5 px-4 bg-[var(--ivory-surface)] hover:bg-[var(--ivory)] text-[var(--oxblood-deep)] font-semibold uppercase tracking-wider rounded-[2px] text-xs transition-colors"
              >
                {t.dashboard.startFreeTrialArrow}
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
