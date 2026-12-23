'use client';

import Link from 'next/link';
import {
  Crown,
  Check,
  Gift,
  ArrowRight,
  BookOpen,
  BarChart2,
  Award,
  Star,
  Briefcase,
  Scale,
  Calendar,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/lib/LanguageContext';
import { toast } from 'sonner';
import {useLearningState} from '@/lib/learning-state';

export default function SubscriptionPage() {
  const { lang } = useLanguage();

  const {state:learning,loading,error}=useLearningState();
  const daysRemaining = 0;
  const trialEndDate = '—';

  const content = {
    en: {
      badge: 'PREMIUM ACCESS',
      heroTitle: 'Unlock Your Full Learning Potential',
      heroDesc:
        'Get unlimited access to all premium features, advanced materials, and exclusive content from legal experts.',
      trialTitle: loading?'Checking account…':error?'Account status unavailable':learning.premium?'Premium is active':'No active Premium',
      trialDesc: 'Paid activation and trial terms are not configured yet.',
      viewTrial: 'View Trial Details',
      choosePlan: 'Choose Your Plan',
      choosePlanSub: 'Select the best plan for your learning journey.',
      freePlan: 'Free Plan',
      freeDesc: 'Get started with essential features.',
      currentPlan: 'Current Plan',
      freeFeatures: [
        'Access to basic materials',
        'Limited quiz access',
        'Learning progress tracking',
        'Community support',
      ],
      monthlyPlan: 'Premium Monthly',
      mostPopular: 'Most Popular',
      monthlyDesc: 'Full access for a better learning experience.',
      monthlyFeatures: [
        'Unlimited access to all materials',
        'All quiz features & detailed results',
        'Downloadable certificates',
        'Expert content & career resources',
        'Priority customer support',
      ],
      yearlyPlan: 'Premium Yearly',
      yearlyDesc: 'Save more, learn further.',
      save25: 'Save 25%',
      upgradeNow: 'Upgrade Now',
      perMonth: '/month',
      perYear: '/year',
      yearlyFeatures: [
        'Everything in Premium Monthly',
        'Additional career resources',
        'Exclusive webinar access',
        'Early access to new content',
        'Priority customer support',
      ],
      whyTitle: 'Why Upgrade to Premium?',
      whySub: 'Invest in your legal education and build a stronger future.',
      whyItems: [
        { icon: BookOpen, title: 'More Learning Opportunities', desc: 'Access to exclusive materials and expert content' },
        { icon: Check, title: 'Better Learning Experience', desc: 'Personalized learning path and advanced features' },
        { icon: Briefcase, title: 'Build Your Career', desc: 'Gain valuable skills and industry insights' },
        { icon: Award, title: 'Get Recognized', desc: 'Earn certificates and showcase your achievements' },
      ],
      sidebarTrial: 'Account plan',
      daysLeft: learning.premium?'Premium':'Free',
      endsOn: `Ends on ${trialEndDate}`,
      premiumFeaturesTitle: 'Premium Features',
      premiumFeatures: [
        { icon: BookOpen, title: 'Unlimited Learning Materials', desc: 'Access all chapters, articles, and videos' },
        { icon: BarChart2, title: 'Advanced Quiz & Analytics', desc: 'Track your progress in detail' },
        { icon: Award, title: 'Certificates & Achievements', desc: 'Download certificates and unlock badges' },
        { icon: Star, title: 'Expert Content', desc: 'Learn from legal professionals' },
        { icon: Briefcase, title: 'Career & Industry Resources', desc: 'Get career tips and industry insights' },
      ],
      futureTitle: 'Your Future in Law',
      futureDesc: 'Start learning today with premium access and take the next step in your legal journey.',
    },
    id: {
      badge: 'AKSES PREMIUM',
      heroTitle: 'Buka Potensi Penuh Belajar Anda',
      heroDesc:
        'Dapatkan akses tanpa batas ke semua fitur premium, materi tingkat lanjut, dan konten eksklusif dari praktisi hukum.',
      trialTitle: loading?'Memeriksa akun…':error?'Status akun belum tersedia':learning.premium?'Premium aktif':'Belum ada Premium aktif',
      trialDesc: 'Aktivasi berbayar dan ketentuan trial belum dikonfigurasi.',
      viewTrial: 'Lihat Detail Uji Coba',
      choosePlan: 'Pilih Paket Belajar Anda',
      choosePlanSub: 'Pilih paket yang paling sesuai untuk perjalanan belajar Anda.',
      freePlan: 'Paket Gratis',
      freeDesc: 'Mulai belajar dengan fitur-fitur esensial.',
      currentPlan: 'Paket Saat Ini',
      freeFeatures: [
        'Akses ke materi pengantar',
        'Akses kuis terbatas',
        'Pelacakan progres belajar',
        'Dukungan komunitas',
      ],
      monthlyPlan: 'Premium Bulanan',
      mostPopular: 'Paling Populer',
      monthlyDesc: 'Akses penuh untuk pengalaman belajar yang optimal.',
      monthlyFeatures: [
        'Akses tanpa batas ke seluruh modul',
        'Fitur kuis komprehensif & analisis skor',
        'Sertifikat resmi yang dapat diunduh',
        'Konten ahli & panduan karier hukum',
        'Dukungan prioritas pelanggan',
      ],
      yearlyPlan: 'Premium Tahunan',
      yearlyDesc: 'Hemat lebih banyak, belajar lebih leluasa.',
      save25: 'Hemat 25%',
      upgradeNow: 'Tingkatkan Sekarang',
      perMonth: '/bulan',
      perYear: '/tahun',
      yearlyFeatures: [
        'Semua fitur dalam Premium Bulanan',
        'Materi persiapan karier tambahan',
        'Akses webinar hukum eksklusif',
        'Akses lebih awal ke materi baru',
        'Dukungan pelanggan prioritas 24/7',
      ],
      whyTitle: 'Mengapa Berlangganan Premium?',
      whySub: 'Investasikan pendidikan hukum Anda dan bangun masa depan yang kokoh.',
      whyItems: [
        { icon: BookOpen, title: 'Peluang Belajar Lebih Luas', desc: 'Akses materi eksklusif dan panduan praktisi' },
        { icon: Check, title: 'Pengalaman Belajar Lebih Baik', desc: 'Jalur pembelajaran terarah dan fitur interaktif' },
        { icon: Briefcase, title: 'Bangun Karier Hukum Anda', desc: 'Kembangkan keterampilan praktis bernilai tinggi' },
        { icon: Award, title: 'Pengakuan Kompetensi', desc: 'Raih sertifikat resmi untuk portofolio Anda' },
      ],
      sidebarTrial: 'Paket akun',
      daysLeft: learning.premium?'Premium':'Gratis',
      endsOn: `Berakhir pada ${trialEndDate}`,
      premiumFeaturesTitle: 'Fitur-Fitur Premium',
      premiumFeatures: [
        { icon: BookOpen, title: 'Materi Belajar Tanpa Batas', desc: 'Akses seluruh bab, bacaan, dan modul studi' },
        { icon: BarChart2, title: 'Kuis & Analitik Lengkap', desc: 'Pantau kemajuan skor secara detail' },
        { icon: Award, title: 'Sertifikat & Lencana', desc: 'Unduh sertifikat resmi penyelesaian modul' },
        { icon: Star, title: 'Wawasan Ahli Hukum', desc: 'Belajar langsung dari praktisi profesional' },
        { icon: Briefcase, title: 'Sumber Daya Karier Hukum', desc: 'Tips wawancara & wawasan industri hukum' },
      ],
      futureTitle: 'Masa Depan Anda di Bidang Hukum',
      futureDesc: 'Mulai belajar hari ini dengan akses premium dan raih langkah selanjutnya.',
    },
  }[lang];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-[#2d0606] border-b border-white/10">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{
            backgroundImage: `url('/wallpapers/wallpaper-4.jpg')`,
          }}
        />
        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 sm:py-12 flex items-center gap-6">
          <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center shrink-0">
            <Crown size={32} className="text-white" />
          </div>
          <div>
            <p className="text-[#d4af37] text-xs font-semibold tracking-widest uppercase mb-1">
              {content.badge}
            </p>
            <h1 className="text-white font-serif font-bold text-3xl md:text-4xl mb-2">
              {content.heroTitle}
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-xl">
              {content.heroDesc}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Trial Status Banner */}
            <div className="bg-[#f5efe6] border border-[#dfd5c6] rounded-[2px] p-5 sm:p-6 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#2d0606] rounded-[2px] flex items-center justify-center shrink-0">
                  <Gift size={18} className="text-[#c9a648]" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-[#240505] text-base">{content.trialTitle}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{content.trialDesc}</p>
                </div>
              </div>
              <Link
                href="#plans"
                className="shrink-0 bg-[#2d0606] text-white font-semibold px-5 py-2.5 rounded-[2px] hover:bg-[#4a0e0e] transition-colors text-xs uppercase tracking-wider flex items-center gap-2"
              >
                {content.viewTrial} <ArrowRight size={14} />
              </Link>
            </div>

            {/* Plans */}
            <div id="plans" className="space-y-6">
              <div>
                <h2 className="font-serif font-semibold text-2xl text-[#240505] mb-1">{content.choosePlan}</h2>
                <p className="text-gray-600 text-sm">{content.choosePlanSub}</p>
              </div>

              <div className="grid md:grid-cols-3 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
                {/* Free Plan */}
                <div className="bg-white p-7 relative flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">Tier 01</span>
                    <h3 className="font-serif font-semibold text-xl text-[#240505] mt-1 mb-1">{content.freePlan}</h3>
                    <p className="text-gray-500 text-xs mb-5">{content.freeDesc}</p>
                    <div className="mb-6 pb-5 border-b border-[#dfd5c6]">
                      <span className="text-3xl font-serif font-bold text-[#240505]">Rp 0</span>
                      <span className="text-gray-500 text-xs ml-1">{content.perMonth}</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {content.freeFeatures.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-gray-600 text-xs sm:text-sm">
                          <Check size={13} className="text-gray-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    disabled
                    className="w-full border border-[#dfd5c6] text-gray-500 font-semibold text-xs uppercase tracking-wider py-3 rounded-[2px] cursor-default"
                  >
                    {content.currentPlan}
                  </button>
                </div>

                {/* Premium 3 Months / Monthly Featured */}
                <div className="bg-[#240505] text-white p-7 relative flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-[#c9a648] text-[#240505] text-[10px] uppercase tracking-[0.18em] font-bold px-2.5 py-0.5 rounded-[2px]">
                      {content.mostPopular}
                    </span>
                    <h3 className="font-serif font-semibold text-xl text-white mt-2 mb-1">{content.monthlyPlan}</h3>
                    <p className="text-white/70 text-xs mb-5">{content.monthlyDesc}</p>
                    <div className="mb-6 pb-5 border-b border-white/15">
                      <span className="text-3xl font-serif font-bold text-white">Rp 28.000</span>
                      <span className="text-white/60 text-xs ml-1">/ 3 {lang === 'id' ? 'bulan' : 'months'}</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {content.monthlyFeatures.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-white/90 text-xs sm:text-sm">
                          <Check size={13} className="text-[#c9a648] shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    id="upgrade-monthly-btn"
                    disabled title={lang==='id'?'Checkout belum tersedia':'Checkout unavailable'}
                    className="w-full bg-[#faf7f2] hover:bg-[#ece2d0] text-[#240505] font-semibold text-xs uppercase tracking-wider py-3 rounded-[2px] transition-colors cursor-pointer"
                  >
                    {content.upgradeNow}
                  </button>
                </div>

                {/* Premium 1 Year */}
                <div className="bg-white p-7 relative flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-[#f5efe6] border border-[#dfd5c6] text-[#7a1c1c] text-[10px] uppercase tracking-[0.18em] font-bold px-2.5 py-0.5 rounded-[2px]">
                      {content.save25}
                    </span>
                    <h3 className="font-serif font-semibold text-xl text-[#240505] mt-2 mb-1">{content.yearlyPlan}</h3>
                    <p className="text-gray-500 text-xs mb-5">{content.yearlyDesc}</p>
                    <div className="mb-6 pb-5 border-b border-[#dfd5c6] flex items-baseline gap-2">
                      <span className="text-3xl font-serif font-bold text-[#240505]">Rp 80.000</span>
                      <span className="text-gray-500 text-xs">{content.perYear}</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {content.yearlyFeatures.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-gray-700 text-xs sm:text-sm">
                          <Check size={13} className="text-[#7a1c1c] shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    id="upgrade-yearly-btn"
                    disabled title={lang==='id'?'Checkout belum tersedia':'Checkout unavailable'}
                    className="w-full border border-[#2d0606] text-[#2d0606] hover:bg-[#2d0606] hover:text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-[2px] transition-colors cursor-pointer"
                  >
                    {content.upgradeNow}
                  </button>
                </div>
              </div>
            </div>

            {/* Why Upgrade */}
            <div className="space-y-4">
              <div>
                <h2 className="font-serif font-semibold text-xl text-[#240505]">{content.whyTitle}</h2>
                <p className="text-gray-500 text-xs">{content.whySub}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
                {content.whyItems.map((item) => (
                  <div key={item.title} className="bg-white p-5 space-y-2">
                    <item.icon size={18} className="text-[#7a1c1c]" />
                    <h4 className="font-serif font-semibold text-[#240505] text-sm">{item.title}</h4>
                    <p className="text-gray-600 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-5">
            {/* Trial Status Card */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6">
              <div className="flex items-center gap-2 mb-2">
                <Crown size={16} className="text-[#c9a648]" />
                <h3 className="font-serif font-semibold text-[#240505] text-sm">{content.sidebarTrial}</h3>
              </div>
              <p className="text-2xl font-serif font-bold text-[#240505] mb-3">{content.daysLeft}</p>

              <div className="h-1.5 bg-[#efe8dc] mb-3">
                <div
                  className="h-full bg-[#2d0606]"
                  style={{ width: `${(daysRemaining / 7) * 100}%` }}
                />
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-xs mb-5">
                <Calendar size={12} />
                <span>{content.endsOn}</span>
              </div>

              <button
                onClick={() => toast.info(lang === 'id' ? 'Silakan pilih paket langganan di sebelah kiri.' : 'Please choose a subscription plan.')}
                className="w-full bg-[#2d0606] hover:bg-[#4a0e0e] text-white font-semibold py-2.5 rounded-[2px] transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                {content.upgradeNow} <ArrowRight size={13} />
              </button>
            </div>

            {/* Premium Features */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6">
              <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-[#dfd5c6]">
                <Star size={16} className="text-[#c9a648]" />
                <h3 className="font-serif font-semibold text-[#240505] text-sm">{content.premiumFeaturesTitle}</h3>
              </div>
              <ul className="divide-y divide-[#dfd5c6]">
                {content.premiumFeatures.map((feature) => (
                  <li key={feature.title}>
                    <Link href="#plans" className="flex items-center justify-between gap-3 group py-3">
                      <div className="flex items-center gap-3">
                        <feature.icon size={15} className="text-[#7a1c1c] shrink-0" />
                        <div>
                          <p className="text-[#240505] text-xs font-semibold leading-tight">{feature.title}</p>
                          <p className="text-gray-500 text-[11px] mt-0.5">{feature.desc}</p>
                        </div>
                      </div>
                      <ArrowRight size={13} className="text-gray-400 group-hover:text-[#7a1c1c] transition-colors shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future in Law Card */}
            <div className="bg-[#2d0606] border border-[#c9a648]/30 rounded-[2px] p-5 flex items-center gap-3.5">
              <Scale size={24} className="text-[#c9a648] shrink-0" />
              <div>
                <h4 className="text-white font-serif font-semibold text-sm">{content.futureTitle}</h4>
                <p className="text-white/70 text-xs mt-0.5">{content.futureDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
