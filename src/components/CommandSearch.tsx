'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import {
  BookOpen,
  Scale,
  Shield,
  Users,
  Search,
  Briefcase,
  Award,
  BarChart2,
  HelpCircle,
  Home,
  FileText,
  Crown,
  Settings,
  Info,
  X,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function CommandSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { lang } = useLanguage();
  const isId = lang === 'id';

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const openHandler = () => setOpen(true);

    document.addEventListener('keydown', down);
    window.addEventListener('rh-open-command', openHandler);
    return () => {
      document.removeEventListener('keydown', down);
      window.removeEventListener('rh-open-command', openHandler);
    };
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  if (!open) return null;

  const learningItems = [
    {
      label: isId ? 'Pengantar Ilmu Hukum (PIH)' : 'Introduction to Legal Science',
      href: '/materials/legal-science',
      icon: Scale,
    },
    {
      label: isId ? 'Pengantar Hukum' : 'Introduction to Law',
      href: '/materials/introduction-to-law',
      icon: BookOpen,
    },
    {
      label: isId ? 'Hukum Pidana' : 'Criminal Law',
      href: '/materials/criminal-law',
      icon: Shield,
    },
    {
      label: isId ? 'Klinik Hukum' : 'Legal Clinic',
      href: '/materials/legal-clinic',
      icon: Users,
    },
    {
      label: isId ? 'Penalaran & Riset Hukum' : 'Legal Reasoning & Research',
      href: '/materials/legal-reasoning',
      icon: Search,
    },
    {
      label: isId ? 'Persiapan Karier Hukum' : 'Legal Career Preparation',
      href: '/materials/career-preparation',
      icon: Briefcase,
    },
  ];

  const navigationItems = [
    { label: isId ? 'Dashboard Belajar' : 'Learning Dashboard', href: '/dashboard', icon: Home },
    { label: isId ? 'Semua Materi' : 'All Materials', href: '/materials', icon: BookOpen },
    { label: isId ? 'Kuis Bab' : 'Chapter Quizzes', href: '/quiz', icon: HelpCircle },
    { label: 'Try Out 01 & 02', href: '/tryout', icon: Award },
    { label: isId ? 'Panduan Persiapan' : 'Preparation Guide', href: '/preparation-guide', icon: FileText },
    { label: 'LexAI — Asisten Hukum', href: '/lex-ai', icon: Scale },
    { label: isId ? 'Progres & Lencana' : 'Progress & Badges', href: '/progress', icon: BarChart2 },
    { label: isId ? 'Langganan Premium' : 'Premium Subscription', href: '/subscription', icon: Crown },
    { label: isId ? 'Tentang Kami' : 'About Us', href: '/about', icon: Info },
    { label: isId ? 'Pengaturan Akun' : 'Account Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#140202]/70 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#faf7f2] border border-[#dfd5c6] rounded-[2px] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Navigasi Cepat Ruang Hukum" className="w-full">
          <div className="flex items-center border-b border-[#dfd5c6] px-4 bg-white">
            <Search size={16} className="text-[#7a1c1c] shrink-0" />
            <Command.Input
              autoFocus
              placeholder={
                isId
                  ? 'Cari materi hukum, kuis, Try Out, atau halaman...'
                  : 'Search legal topics, quizzes, Try Out, or pages...'
              }
              className="w-full px-3 py-3.5 text-sm text-[#1c1917] placeholder:text-gray-400 bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup pencarian"
              className="p-1.5 text-gray-400 hover:text-gray-700"
            >
              <X size={16} />
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-8 text-center text-xs text-gray-500">
              {isId ? 'Tidak ada hasil yang cocok.' : 'No matching results found.'}
            </Command.Empty>

            <Command.Group
              heading={isId ? 'Kurikulum & Materi' : 'Curriculum & Materials'}
              className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a1c1c]"
            >
              {learningItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded-[2px] text-sm text-[#1c1917] cursor-pointer aria-selected:bg-[#240505] aria-selected:text-white transition-colors"
                  >
                    <Icon size={15} className="shrink-0 opacity-80" />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Group
              heading={isId ? 'Halaman & Fitur' : 'Pages & Features'}
              className="px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a1c1c]"
            >
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded-[2px] text-sm text-[#1c1917] cursor-pointer aria-selected:bg-[#240505] aria-selected:text-white transition-colors"
                  >
                    <Icon size={15} className="shrink-0 opacity-80" />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>

          <div className="border-t border-[#dfd5c6] px-4 py-2 bg-[#f5efe6] flex items-center justify-between text-[11px] text-gray-500">
            <span>{isId ? 'Gunakan ↑↓ untuk navigasi, Enter untuk buka' : 'Use ↑↓ to navigate, Enter to open'}</span>
            <kbd className="px-1.5 py-0.5 bg-white border border-[#dfd5c6] rounded-[2px] text-[10px] font-semibold">
              ESC
            </kbd>
          </div>
        </Command>
      </div>
    </div>
  );
}
