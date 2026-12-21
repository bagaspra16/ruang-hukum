'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { createClient } from '@/lib/supabase/client';
import { useLanguage } from '@/lib/LanguageContext';

export default function ForgotPasswordPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError(isId ? 'Silakan masukkan alamat email Anda.' : 'Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const redirectTo =
        typeof window !== 'undefined' ? `${window.location.origin}/login` : undefined;
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo,
      });
      if (resetErr) {
        setError(resetErr.message);
      } else {
        setSent(true);
      }
    } catch {
      setError(
        isId
          ? 'Terjadi kesalahan saat mengirim tautan reset kata sandi.'
          : 'An error occurred while sending the password reset link.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center px-6 py-10 bg-[var(--oxblood-deep)] text-[var(--ink)]">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 sepia-[.35]"
          style={{ backgroundImage: `url('/wallpapers/wallpaper-4.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--oxblood-deep)]/90 to-[var(--oxblood)]/95" />
      </div>

      <div className="relative z-10 w-full max-w-[440px] bg-[var(--ivory-surface)] rounded-[2px] border border-[var(--border-hairline)] p-8 sm:p-10 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <BrandLogo variant="horizontal" size="sm" href="/" />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--burgundy)] hover:text-[var(--oxblood)]"
          >
            <ArrowLeft size={13} />
            <span>{isId ? 'Kembali' : 'Back'}</span>
          </Link>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--oxblood)]">
            {isId ? 'Lupa Kata Sandi' : 'Reset Password'}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
            {isId
              ? 'Masukkan alamat email terdaftar Anda untuk menerima tautan pemulihan kata sandi.'
              : 'Enter your registered email address to receive a password reset link.'}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-[2px] text-red-700 text-xs flex items-start gap-2">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {sent ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-[2px] text-emerald-800 text-xs space-y-2">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 size={15} />
              <span>{isId ? 'Tautan Terkirim' : 'Reset Link Sent'}</span>
            </div>
            <p className="leading-relaxed">
              {isId
                ? `Jika email ${email} terdaftar, tautan pemulihan kata sandi telah dikirimkan ke kotak masuk Anda.`
                : `If ${email} is registered, a password reset link has been sent to your inbox.`}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail size={16} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isId ? 'Alamat email' : 'Email address'}
                required
                className="w-full pl-10 pr-4 py-3 border border-[var(--border-hairline)] rounded-[2px] text-sm text-[var(--ink)] bg-white focus:outline-none focus:border-[var(--oxblood)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--oxblood)] hover:bg-[var(--burgundy)] text-white font-semibold py-3 rounded-[2px] text-xs uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading
                ? isId
                  ? 'Mengirim...'
                  : 'Sending...'
                : isId
                ? 'Kirim Tautan Pemulihan'
                : 'Send Reset Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
