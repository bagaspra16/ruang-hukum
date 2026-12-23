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
    <Command.Dialog open={open} onOpenChange={setOpen} label={isId?'Pencarian Ruang Hukum':'Ruang Hukum search'}
      overlayClassName="rh-command-overlay" contentClassName="rh-command-dialog" className="rh-command-root" loop vimBindings={false}>
          <div className="rh-command-header">
            <Search size={19} className="text-[var(--burgundy)] shrink-0" />
            <Command.Input
              autoFocus
              placeholder={
                isId ? 'Cari materi atau halaman…' : 'Search materials or pages…'
              }
              className="rh-command-input"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isId?"Tutup pencarian":"Close search"}
              className="rh-command-close"
            >
              <X size={16} />
            </button>
          </div>

          <Command.List className="rh-command-list">
            <Command.Empty className="rh-command-empty">
              {isId ? 'Tidak ada hasil yang cocok.' : 'No matching results found.'}
            </Command.Empty>

            <Command.Group
              heading={isId ? 'Kurikulum & Materi' : 'Curriculum & Materials'}
              className="rh-command-group"
            >
              {learningItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="rh-command-item"
                  >
                    <Icon size={16} strokeWidth={1.6} className="shrink-0 rh-command-icon" />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Group
              heading={isId ? 'Halaman & Fitur' : 'Pages & Features'}
              className="rh-command-group"
            >
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="rh-command-item"
                  >
                    <Icon size={16} strokeWidth={1.6} className="shrink-0 rh-command-icon" />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>

          <div className="rh-command-footer">
            <span>{isId?'↑↓ Navigasi · Enter untuk buka':'↑↓ Navigate · Enter to open'}</span>
            <span>Esc</span>
          </div>
    </Command.Dialog>
  );
}
