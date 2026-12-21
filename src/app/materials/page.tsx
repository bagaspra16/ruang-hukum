'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Scale, BookOpen, Shield, Users, Search, Briefcase, ArrowRight, BookMarked, Crown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { moduleContent } from '@/lib/mock-data-i18n';
import { useLanguage } from '@/lib/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Scale,
  BookOpen,
  Shield,
  Users,
  Search,
  Briefcase,
};

const moduleImages: Record<string, string> = {
  'legal-science': '/wallpapers/wallpaper-1.jpg',
  'introduction-to-law': '/wallpapers/wallpaper-2.jpg',
  'criminal-law': '/wallpapers/wallpaper-3.jpg',
};

export default function MaterialsPage() {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const modules = moduleContent[lang];
  const keyword = query.trim().toLocaleLowerCase(lang);
  const visibleModules = modules.filter((module) =>
    [module.title, module.description].some((value) =>
      value.toLocaleLowerCase(lang).includes(keyword),
    ),
  );
  const searchLabel = lang === 'id' ? 'Cari materi' : 'Search materials';

  return (
    <div className="min-h-screen bg-ivory-surface text-ink flex flex-col">
      <Navbar />

      <PageHeader
        eyebrow={t.materials.exploreOur}
        title={t.materials.heroTitle}
        subtitle={t.materials.heroDesc}
      />

      <main className="mx-auto w-full max-w-6xl px-5 sm:px-10 py-10 sm:py-14 space-y-8">
        <section aria-labelledby="module-heading">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between pb-5 border-b border-[var(--border-hairline)]">
            <div>
              <h2 id="module-heading" className="font-serif text-3xl font-semibold text-oxblood">
                {t.materials.subjectCategories}
              </h2>
              <p className="text-sm text-ink-muted mt-1">{t.materials.chooseSubject}</p>
            </div>
            <div className="w-full sm:max-w-72">
              <label htmlFor="module-search" className="block mb-1.5 text-xs font-semibold text-ink">
                {searchLabel}
              </label>
              <div className="flex items-center gap-2.5 bg-white border border-[var(--border-hairline)] px-3 focus-within:border-burgundy">
                <Search size={16} className="shrink-0 text-burgundy" aria-hidden="true" />
                <input
                  type="search"
                  id="module-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="min-w-0 flex-1 py-3 text-sm focus-visible:outline-none"
                  placeholder={lang === 'id' ? 'Misalnya: hukum pidana' : 'For example: criminal law'}
                />
              </div>
            </div>
          </div>
          <p role="status" className="py-3 text-xs text-ink-muted">
            {lang === 'id'
              ? `${visibleModules.length} dari ${modules.length} modul`
              : `${visibleModules.length} of ${modules.length} modules`}
          </p>
          {visibleModules.length > 0 ? (
            <ul className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              {visibleModules.map((module) => {
                const Icon = iconMap[module.icon] || BookOpen;
                const image = moduleImages[module.slug];
                return (
                  <li key={module.id} id={`material-card-${module.slug}`}>
                    <Link
                      href={`/materials/${module.slug}`}
                      className="group flex items-start sm:items-center gap-4 sm:gap-6 py-5 px-2 sm:px-4 transition-colors hover:bg-white focus-visible:bg-white focus-visible:z-10 relative"
                    >
                      <span aria-hidden="true" className="relative size-10 sm:size-18 overflow-hidden bg-oxblood text-antique-gold shrink-0 grid place-items-center">
                        <Icon size={18} />
                        {image && <Image src={image} alt="" fill sizes="(min-width: 640px) 72px, 40px" className="hidden sm:block object-cover sepia-[.25] group-hover:scale-105 transition-transform duration-300" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif font-semibold text-oxblood text-2xl leading-tight">{module.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted max-w-2xl">{module.description}</p>
                        <span className="inline-flex items-center gap-1.5 mt-3 text-xs text-burgundy font-medium">
                          <BookMarked size={13} aria-hidden="true" />
                          {module.total_chapters} {t.materials.chapters}
                        </span>
                      </div>
                      <ArrowRight size={18} className="shrink-0 mt-1 text-burgundy group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="border border-dashed border-[var(--border-hairline)] px-5 py-9 text-center">
              <h3 className="font-serif text-2xl text-oxblood">
                {lang === 'id' ? 'Materi tidak ditemukan' : 'No matching materials'}
              </h3>
              <button type="button" onClick={() => setQuery('')} className="mt-3 px-2 py-1 text-burgundy text-sm underline underline-offset-4">
                {lang === 'id' ? 'Tampilkan semua materi' : 'Show all materials'}
              </button>
            </div>
          )}
        </section>

        {/* Free Trial Banner */}
        <div className="bg-[#2d0606] text-white border border-[#c9a648]/30 rounded-[2px] p-6 sm:p-8 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Crown size={22} className="text-[#c9a648] shrink-0" />
            <div>
              <h3 className="font-serif font-semibold text-lg text-white">{t.materials.freeTrial}</h3>
              <p className="text-white/75 text-sm">{t.materials.freeTrialDesc}</p>
            </div>
          </div>
          <Link
            href="/subscription"
            className="shrink-0 bg-[#faf7f2] hover:bg-[#ece2d0] text-[#240505] font-semibold px-5 py-2.5 rounded-[2px] transition-colors text-xs uppercase tracking-wider flex items-center gap-2"
          >
            {t.materials.startFreeTrial} <ArrowRight size={14} />
          </Link>
        </div>
      </main>
    </div>
  );
}
