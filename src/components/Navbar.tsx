'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BookOpen,
  HelpCircle,
  BarChart2,
  Scale,
  User,
  Settings,
  LogOut,
  Crown,
  ChevronDown,
  X,
  Menu,
  Languages,
  Bell,
  Search,
  Award,
  Info,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { Lang } from '@/lib/translations';
import BrandLogo from './BrandLogo';
import { logout } from '@/app/auth/actions';
import { useUser } from '@/lib/useUser';

export default function Navbar() {
  const pathname = usePathname();
  const { lang, t, setLang } = useLanguage();
  const { user, loading, displayName, initials, email } = useUser();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setProfileOpen(false);
    await logout();
  };

  const openCommandSearch = () => {
    setMobileOpen(false);
    setNotifOpen(false);
    setLangOpen(false);
    setProfileOpen(false);
    window.dispatchEvent(new Event('rh-open-command'));
  };

  const isActive = (href: string) => {
    if (href === '/dashboard' || href === '/') return pathname === href;
    return pathname.startsWith(href);
  };

  const isAuthenticated = !!user;

  const navItems = isAuthenticated
    ? [
        { label: t.nav.home, href: '/dashboard', icon: Home },
        { label: t.nav.materials, href: '/materials', icon: BookOpen },
        { label: t.nav.quiz, href: '/quiz', icon: HelpCircle },
        { label: 'Try Out', href: '/tryout', icon: Award },
        { label: 'Lex AI', href: '/lex-ai', icon: Scale },
      ]
    : [
        { label: t.nav.materials, href: '/materials', icon: BookOpen },
        { label: 'Lex AI', href: '/lex-ai', icon: Scale },
        { label: lang === 'id' ? 'Tentang Kami' : 'About Us', href: '/about', icon: Info },
      ];

  const languages: { code: Lang; label: string; flag: string; short: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧', short: 'EN' },
    { code: 'id', label: 'Indonesia', flag: '🇮🇩', short: 'ID' },
  ];

  const currentLang = languages.find((l) => l.code === lang) || languages[1];

  return (
    <header className="rh-stable-nav bg-[var(--oxblood-deep)] border-b border-white/10">
      <div className="w-full px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-24">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <BrandLogo href={isAuthenticated ? '/dashboard' : '/'} size="md" />

          {/* Desktop Nav */}
          <nav aria-label="Navigasi Aplikasi" className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 py-2 rounded-[2px] text-[13px] font-medium tracking-wide transition-colors relative ${
                  isActive(item.href) ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[var(--antique-gold)]" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={openCommandSearch}
              aria-label={lang === 'id' ? 'Pencarian Cepat' : 'Quick Search'}
              className="rh-search-trigger" aria-haspopup="dialog"
            >
              <Search size={17} strokeWidth={1.65} />
              <kbd className="hidden sm:inline-block">
                ⌘K
              </kbd>
            </button>

            {/* Notifications (authenticated users) */}
            {isAuthenticated && (
              <div className="relative hidden xl:block">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(!notifOpen);
                    setLangOpen(false);
                    setProfileOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative p-2 rounded-[2px] bg-white/5 hover:bg-white/15 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <Bell size={15} />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--antique-gold)]" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-[var(--ivory-surface)] rounded-[2px] shadow-xl border border-[var(--border-hairline)] py-2 z-50 text-[var(--ink)]">
                    <div className="px-4 py-2 border-b border-[var(--border-hairline)] text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--burgundy)]">
                      {lang === 'id' ? 'Notifikasi' : 'Notifications'}
                    </div>
                    <div className="divide-y divide-[var(--border-hairline)] text-xs">
                      <Link
                        href="/materials"
                        onClick={() => setNotifOpen(false)}
                        className="block px-4 py-3 hover:bg-white transition-colors"
                      >
                        <p className="font-semibold text-[var(--oxblood)]">
                          {lang === 'id' ? 'Lanjutkan Belajar Hari Ini' : 'Continue Learning Today'}
                        </p>
                        <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                          {lang === 'id'
                            ? 'Selesaikan 1 bab materi untuk menjaga konsistensi belajar Anda.'
                            : 'Complete 1 chapter to maintain your study consistency.'}
                        </p>
                      </Link>
                      <Link
                        href="/preparation-guide"
                        onClick={() => setNotifOpen(false)}
                        className="block px-4 py-3 hover:bg-white transition-colors"
                      >
                        <p className="font-semibold text-[var(--oxblood)]">
                          {lang === 'id' ? 'Try Out & Panduan Persiapan' : 'Try Out & Preparation Guide'}
                        </p>
                        <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                          {lang === 'id'
                            ? 'Tandai selesai Panduan Persiapan untuk membuka Try Out 01.'
                            : 'Complete the Preparation Guide to unlock Try Out 01.'}
                        </p>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Language Switcher */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                id="lang-switcher-btn"
                onClick={() => {
                  setLangOpen(!langOpen);
                  setProfileOpen(false);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[2px] bg-white/5 hover:bg-white/15 border border-white/15 transition-colors text-white text-xs font-semibold cursor-pointer"
                aria-label="Switch language"
              >
                <Languages size={14} className="text-[var(--antique-gold)]" />
                <span>{currentLang.short}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-[var(--ivory-surface)] rounded-[2px] shadow-xl border border-[var(--border-hairline)] py-1 z-50 overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-[var(--border-hairline)]">
                    <p className="text-[10px] font-semibold text-[var(--burgundy)] uppercase tracking-[0.16em]">
                      Bahasa
                    </p>
                  </div>
                  {languages.map((l) => (
                    <button
                      type="button"
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        lang === l.code
                          ? 'bg-[var(--oxblood)] text-white font-semibold'
                          : 'text-[var(--ink)] hover:bg-white'
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span className="flex-1">{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Actions vs Profile Menu */}
            {!loading && !isAuthenticated ? (
              <div className="hidden xl:flex items-center gap-2 pl-1">
                <Link
                  href="/login"
                  className="px-3.5 py-1.5 text-xs font-medium text-white/90 hover:text-white transition-colors"
                >
                  {lang === 'id' ? 'Masuk' : 'Log In'}
                </Link>
                <Link
                  href="/register"
                  className="px-3.5 py-1.5 rounded-[2px] bg-[var(--burgundy)] hover:bg-[#874744] text-white text-xs font-semibold transition-colors"
                >
                  {lang === 'id' ? 'Mulai Belajar' : 'Start Learning'}
                </Link>
              </div>
            ) : (
              <div className="relative hidden xl:block">
                <button
                  type="button"
                  id="profile-menu-btn"
                  onClick={() => {
                    setProfileOpen(!profileOpen);
                    setLangOpen(false);
                    setNotifOpen(false);
                  }}
                  className="flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer pl-1"
                >
                  <div
                    suppressHydrationWarning
                    className="w-8 h-8 rounded-[2px] bg-[var(--ivory-surface)] text-[var(--oxblood)] font-serif font-bold text-xs flex items-center justify-center border border-[var(--antique-gold)]/40"
                  >
                    <span suppressHydrationWarning>{loading ? '…' : initials || 'RH'}</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-white text-xs font-semibold leading-tight truncate max-w-[120px]">
                      {loading ? '…' : displayName}
                    </p>
                    <p className="text-white/60 text-[11px] flex items-center gap-1">
                      {t.nav.profile}{' '}
                      <ChevronDown
                        size={11}
                        className={`transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                      />
                    </p>
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-[var(--ivory-surface)] rounded-[2px] shadow-xl border border-[var(--border-hairline)] py-1.5 z-50">
                    <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] mb-1">
                      <p className="text-xs font-semibold text-[var(--oxblood)] truncate">
                        {displayName}
                      </p>
                      <p className="text-[11px] text-[var(--ink-muted)] truncate">{email}</p>
                    </div>
                    <Link
                      href="/progress"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--ink)] hover:bg-white text-xs font-medium transition-colors"
                    >
                      <BarChart2 size={14} className="text-[var(--burgundy)]" />
                      <span>{t.nav.progress}</span>
                    </Link>
                    <Link
                      href="/certificates"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--ink)] hover:bg-white text-xs font-medium transition-colors"
                    >
                      <Award size={14} className="text-[var(--burgundy)]" />
                      <span>{lang === 'id' ? 'Sertifikat' : 'Certificates'}</span>
                    </Link>
                    <Link
                      href="/subscription"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--ink)] hover:bg-white text-xs font-medium transition-colors"
                    >
                      <Crown size={14} className="text-[var(--antique-gold)]" />
                      <span>{t.nav.subscription}</span>
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--ink)] hover:bg-white text-xs font-medium transition-colors"
                    >
                      <User size={14} className="text-[var(--burgundy)]" />
                      <span>{t.nav.profile}</span>
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--ink)] hover:bg-white text-xs font-medium transition-colors"
                    >
                      <Settings size={14} className="text-[var(--burgundy)]" />
                      <span>{t.nav.accountSettings}</span>
                    </Link>
                    <div className="border-t border-[var(--border-hairline)] mt-1 pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-[var(--burgundy)] hover:bg-red-50 text-xs font-semibold transition-colors w-full cursor-pointer disabled:opacity-50"
                      >
                        <LogOut size={14} />
                        <span>{t.nav.logOut}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => {setMobileOpen(!mobileOpen);setProfileOpen(false);setNotifOpen(false);setLangOpen(false);}}
              className="xl:hidden text-white p-2 rounded-[2px] hover:bg-white/10 transition-colors"
              aria-label={lang==='id'?'Buka menu navigasi':'Toggle navigation menu'} aria-expanded={mobileOpen} aria-controls="rh-mobile-nav"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div id="rh-mobile-nav" className="rh-mobile-panel xl:hidden bg-[var(--oxblood-deep)] px-4 sm:px-8 pb-5 pt-3 border-t border-white/10 space-y-4">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-[2px] text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-white/15 text-white font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={16} />
                    <span>{item.label}</span>
                  </div>
                  {isActive(item.href) && <span className="w-1.5 h-1.5 bg-[var(--antique-gold)]" />}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 gap-2"><span className="text-xs text-white/70">{lang==='id'?'Bahasa':'Language'}</span><div className="flex gap-1">{languages.map(l=><button key={l.code} type="button" onClick={()=>{setLang(l.code);setMobileOpen(false);}} className={`px-3 py-1.5 rounded text-xs ${lang===l.code?'bg-white/15 text-white':'text-white/70'}`}>{l.short}</button>)}</div></div>
            {isAuthenticated ? (
              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
                <Link
                  href="/progress"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 px-3 text-center rounded-[2px] bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  {t.nav.progress}
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 px-3 text-center rounded-[2px] bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  {t.nav.profile}
                </Link>
                <Link href="/settings" onClick={()=>setMobileOpen(false)} className="flex-1 py-2 px-3 text-center text-xs text-white bg-white/10">{t.nav.accountSettings}</Link>
                <Link href="/certificates" onClick={()=>setMobileOpen(false)} className="flex-1 py-2 px-3 text-center text-xs text-white bg-white/10">{lang==='id'?'Sertifikat':'Certificates'}</Link>
                <Link href="/subscription" onClick={()=>setMobileOpen(false)} className="flex-1 py-2 px-3 text-center text-xs text-white bg-white/10">{t.nav.subscription}</Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="py-2 px-3 rounded-[2px] bg-[var(--burgundy)] hover:bg-[#874744] text-white text-xs font-medium transition-colors disabled:opacity-50"
                >
                  {t.nav.logOut}
                </button>
              </div>
            ) : (
              <div className="pt-2 border-t border-white/10 flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 px-3 text-center rounded-[2px] border border-white/25 text-white text-xs font-medium"
                >
                  {lang === 'id' ? 'Masuk' : 'Log In'}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2 px-3 text-center rounded-[2px] bg-[var(--ivory-surface)] text-[var(--oxblood-deep)] text-xs font-semibold"
                >
                  {lang === 'id' ? 'Mulai Belajar' : 'Start Learning'}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Backdrop for dropdowns */}
      {(profileOpen || langOpen || notifOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setProfileOpen(false);
            setLangOpen(false);
            setNotifOpen(false);
          }}
        />
      )}
    </header>
  );
}
