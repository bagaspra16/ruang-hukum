'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  BookOpen,
  Scale,
  Users,
  Search,
  Briefcase,
  Menu,
  X,
} from 'lucide-react';
import { LEX_SAMPLE_QUESTIONS } from '@/lib/lex-examples';
import BrandLogo from '@/components/BrandLogo';
import LandingScrollbar from '@/components/LandingScrollbar';
import './home-editorial.css';

const FEATURED_PATHS = [
  {
    slug: 'legal-science',
    eyebrow: 'Mulai dari dasar',
    title: 'Pengantar Ilmu Hukum',
    description:
      'Memahami hakikat, sumber, serta asas-asas fundamental ilmu hukum secara sistematis.',
    image: '/editorial/law-library.jpg',
    alt: 'Ruang baca perpustakaan hukum dengan rak buku dan meja belajar',
  },
  {
    slug: 'criminal-law',
    eyebrow: 'Topik pilihan · Hukum publik',
    title: 'Hukum Pidana',
    description:
      'Mengkaji asas legalitas, unsur tindak pidana, dan prinsip pertanggungjawaban pidana.',
    image: '/editorial/trial-courtroom.jpg',
    alt: 'Ruang simulasi sidang di fakultas hukum',
  },
];

const ADDITIONAL_PATHS = [
  {
    slug: 'introduction-to-law',
    category: 'Dasar Hukum',
    title: 'Pengantar Hukum',
    desc: 'Fungsi hukum dalam masyarakat, sistem hukum dunia, serta klasifikasi hukum publik dan privat.',
    icon: BookOpen,
  },
  {
    slug: 'legal-clinic',
    category: 'Praktik',
    title: 'Klinik Hukum',
    desc: 'Penerapan praktis analisis kasus, dasar konsultasi, dan etika pendampingan hukum.',
    icon: Users,
  },
  {
    slug: 'legal-reasoning',
    category: 'Metodologi',
    title: 'Penalaran & Riset Hukum',
    desc: 'Metode penafsiran regulasi, penalaran analogis, dan teknik penelitian hukum normatif.',
    icon: Search,
  },
  {
    slug: 'career-preparation',
    category: 'Profesi',
    title: 'Persiapan Karier Hukum',
    desc: 'Pemetaan profesi hukum, kode etik profesi, dan standar kompetensi di dunia praktik.',
    icon: Briefcase,
  },
];

const CASE_STEPS = [
  {
    title: 'Pisahkan fakta dari dugaan',
    text: 'Tulis tanggal kesepakatan, tenggat awal, dan apa yang benar-benar dikirim. Pisahkan klaim tentang tenggat baru dari bukti bahwa kedua pihak menyetujuinya.',
  },
  {
    title: 'Rumuskan isu hukumnya',
    text: 'Tanyakan: apakah kewajiban dan tenggat sudah jelas, dan adakah bukti bahwa keduanya berubah? Jangan mulai dari kesimpulan siapa yang salah.',
  },
  {
    title: 'Sebutkan apa yang perlu diverifikasi',
    text: 'Periksa isi kesepakatan, urutan pesan, dan dasar hukum yang relevan. Jelaskan kesimpulan sementara beserta fakta yang masih bisa mengubahnya.',
  },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-[var(--ivory-surface)] text-[var(--ink)] flex flex-col">
      <LandingScrollbar />
      <a href="#konten-utama" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
        Lewati ke konten utama
      </a>
      {/* Top Navigation */}
      <header className="rh-site-header rh-stable-nav bg-[var(--oxblood-deep)] border-b border-white/10">
        <div className="rh-site-container h-16 flex items-center justify-between gap-4">
          <BrandLogo href="/" size="md" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-wide text-white/80 font-medium"
          >
            <Link href="/materials" className="hover:text-white transition-colors">
              Materi
            </Link>
            <Link href="/lex-ai" className="hover:text-white transition-colors">
              Lex AI
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Tentang Kami
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('rh-open-command'))}
              aria-label="Pencarian Cepat"
              className="rh-search-trigger" aria-haspopup="dialog"
            >
              <Search size={17} strokeWidth={1.65} />
              <kbd>
                ⌘K
              </kbd>
            </button>
            <Link
              href="/login"
              className="px-4 py-2 text-[13px] font-medium text-white/90 hover:text-white transition-colors rounded-[2px]"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 text-[13px] font-semibold bg-[var(--burgundy)] hover:bg-[#874744] text-white border border-white/15 rounded-[2px] transition-colors"
            >
              Mulai Belajar
            </Link>
          </div>

          {/* Mobile Search and Menu */}
          <div className="flex items-center gap-1 lg:hidden">
          <button type="button" onClick={() => {setMobileMenuOpen(false); window.dispatchEvent(new Event('rh-open-command'));}} aria-label="Pencarian Cepat" aria-haspopup="dialog" className="rh-search-trigger"><Search size={19} strokeWidth={1.65}/></button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="home-mobile-menu"
            className="lg:hidden p-2 rounded-[2px] text-white/90 hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="rh-mobile-panel lg:hidden bg-[var(--oxblood-deep)] border-t border-white/10 px-6 py-5 space-y-4">
            <nav id="home-mobile-menu" aria-label="Navigasi Mobile" className="flex flex-col gap-3 text-sm text-white/90">
              <Link
                href="/materials"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white"
              >
                Materi
              </Link>
              <Link
                href="/lex-ai"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white"
              >
                Lex AI
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white"
              >
                Tentang Kami
              </Link>
            </nav>
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-[2px] border border-white/25 text-white text-sm font-medium"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-[2px] bg-[var(--ivory-surface)] text-[var(--oxblood-deep)] text-sm font-semibold"
              >
                Mulai Belajar
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="konten-utama" className="rh-home-main flex-1" tabIndex={-1}>
        <section className="rh-home-hero" aria-labelledby="rh-title">
          <div className="rh-inner rh-hero-grid">
            <div className="rh-hero-copy">
              <p className="rh-kicker">Platform edukasi hukum Indonesia</p>
              <h1 id="rh-title">Belajar hukum.<br /><em>Berpikir jernih.</em></h1>
              <p className="rh-lede">Pahami aturan, baca kasus, dan latih cara menyusun argumen. Mulai lewat modul atau tanyakan hal yang belum kamu pahami ke Lex AI.</p>
              <div className="rh-actions">
                <Link className="rh-button rh-button-light" href="/lex-ai">Coba Lex AI <ArrowRight size={16} aria-hidden="true" /></Link>
                <a className="rh-button rh-button-quiet" href="#jalur-belajar">Jelajahi materi</a>
              </div>
            </div>
            <figure className="rh-hero-figure">
              <div className="rh-hero-photo">
                <Image src="/wallpapers/wallpaper-4.jpg" alt="Patung Lady Justice memegang timbangan" fill sizes="(min-width: 1200px) 550px, (min-width: 721px) 47vw, 92vw" priority />
              </div>
              <figcaption><span>Ruang Hukum</span><span>Belajar membaca aturan dan konteks</span></figcaption>
            </figure>
          </div>
        </section>

        <nav className="rh-index" aria-label="Bagian halaman">
          <ol className="rh-inner rh-index-inner">
            <li><a href="#kenali-lex"><small>01</small><span>Lex AI</span><ArrowRight size={15} aria-hidden="true" /></a></li>
            <li><a href="#jalur-belajar"><small>02</small><span>Materi</span><ArrowRight size={15} aria-hidden="true" /></a></li>
            <li><a href="#latihan-kasus"><small>03</small><span>Studi kasus</span><ArrowRight size={15} aria-hidden="true" /></a></li>
            <li><a href="#rujukan-hukum"><small>04</small><span>Rujukan</span><ArrowRight size={15} aria-hidden="true" /></a></li>
          </ol>
        </nav>

        <section id="kenali-lex" className="rh-section rh-lex-band" aria-labelledby="rh-lex-title">
          <div className="rh-inner rh-section-split">
            <div>
              <p className="rh-kicker">01 / Tanya Lex AI</p>
              <h2 id="rh-lex-title">Mulai dari satu pertanyaan hukum.</h2>
              <p className="rh-lede">Mulai dari satu istilah, minta contoh sederhana, lalu catat aturan yang perlu kamu periksa di sumber resmi.</p>
              <ol className="rh-lex-steps">
                <li><span>01</span><div><strong>Tanyakan satu konsep</strong><p>Berikan konteks seperlunya tanpa menyertakan identitas pribadi.</p></div></li>
                <li><span>02</span><div><strong>Minta penjelasan dan contoh</strong><p>Kalau istilahnya masih abstrak, bandingkan dua contoh yang berbeda.</p></div></li>
                <li><span>03</span><div><strong>Cek rujukan</strong><p>Cocokkan pasal atau aturan yang disebutkan dengan dokumen resminya.</p></div></li>
              </ol>
              <Link className="rh-button rh-button-primary" href="/lex-ai">Buka Lex AI <ArrowRight size={16} /></Link>
            </div>

            <div className="rh-lex-preview">
              <div className="rh-preview-head">
                <span className="rh-preview-mark"><Scale size={18} aria-hidden="true" /></span>
                <div><h3>Mulai dengan contoh</h3><p>Pilih pertanyaan, lalu edit sebelum kirim.</p></div>
              </div>
              <ul className="rh-prompt-list">
                {LEX_SAMPLE_QUESTIONS.slice(0, 3).map((query) => (
                  <li key={query.id}>
                    <Link href={`/lex-ai?contoh=${query.id}`}>
                      <span><small>{query.tag}</small><strong>{query.question}</strong></span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="rh-preview-note">Lex AI untuk belajar, bukan pengganti nasihat hukum profesional.</p>
            </div>
          </div>
        </section>

        <section id="jalur-belajar" className="rh-section" aria-labelledby="rh-material-title">
          <div className="rh-inner">
            <div className="rh-section-head">
              <div>
                <p className="rh-kicker">02 / Peta materi</p>
                <h2 id="rh-material-title">Pilih jalur belajar.</h2>
                <p className="rh-lede">Kalau masih baru, ambil Pengantar Ilmu Hukum. Kalau sudah punya topik, langsung buka modul yang relevan.</p>
              </div>
              <Link href="/materials" className="rh-text-link">Lihat katalog materi <ArrowRight size={17} /></Link>
            </div>
            <div className="rh-featured">
              {FEATURED_PATHS.map((item) => (
                <Link key={item.slug} href={`/materials/${item.slug}`} className="rh-feature-card">
                  <div className="rh-feature-photo">
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1200px) 536px, (min-width: 600px) 46vw, 100vw" />
                  </div>
                  <div className="rh-feature-body">
                    <div>
                      <p className="rh-kicker">{item.eyebrow}</p>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <span aria-hidden="true"><ArrowUpRight size={18} /></span>
                  </div>
                </Link>
              ))}
            </div>
            <ul className="rh-module-list">
              {ADDITIONAL_PATHS.map(({ slug, category, title, desc, icon: Icon }) => (
                <li key={slug}><Link href={`/materials/${slug}`}>
                  <span className="rh-module-icon"><Icon size={18} aria-hidden="true" /></span>
                  <span><small>{category}</small><strong>{title}</strong><span className="rh-module-desc">{desc}</span></span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="latihan-kasus" className="rh-section rh-case-band" aria-labelledby="rh-case-title">
          <div className="rh-inner">
            <header className="rh-section-head rh-case-heading">
              <div>
                <p className="rh-kicker">03 / Bengkel analisis</p>
                <h2 id="rh-case-title">Latihan analisis kasus.</h2>
                <p className="rh-lede">Baca skenarionya, lalu buka petunjuk untuk memeriksa cara berpikirmu.</p>
              </div>
            </header>
            <div className="rh-section-split">
              <figure className="rh-case-file">
                <figcaption><FileText size={16} aria-hidden="true" /> Berkas latihan · Skenario fiktif</figcaption>
                <blockquote>Nara sepakat membuat desain poster untuk Dimas dalam lima hari. Saat tenggat lewat, draf belum dikirim. Nara bilang tenggatnya sudah diubah lewat pesan, tetapi Dimas belum menanggapi.</blockquote>
                <p><strong>Pertanyaan latihan:</strong> Informasi apa yang masih perlu kamu cek sebelum menarik kesimpulan?</p>
              </figure>
              <div className="rh-case-steps" aria-label="Petunjuk analisis kasus">
                <p className="rh-kicker">Buka petunjuk analisis</p>
                {CASE_STEPS.map((step, index) => (
                  <details key={step.title} name="rh-case-hints">
                    <summary><span className="rh-step-no">0{index + 1}</span><strong>{step.title}</strong><ChevronDown size={18} aria-hidden="true" /></summary>
                    <p>{step.text}</p>
                  </details>
                ))}
                <div className="rh-actions">
                  <Link href="/lex-ai?contoh=latihan-kontrak" className="rh-button rh-button-primary">Bahas kasus di Lex AI <ArrowRight size={16} /></Link>
                  <Link href="/materials/legal-reasoning" className="rh-text-link">Buka modul penalaran</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="rujukan-hukum" className="rh-section" aria-labelledby="rh-source-title">
          <div className="rh-inner rh-section-split rh-source-split">
            <figure className="rh-source-photo">
              <Image src="/editorial/indonesian-supreme-court.jpg" alt="Foto arsip gedung Mahkamah Agung RI pada 2008" sizes="(min-width: 1024px) 44vw, 100vw" fill />
              <figcaption>Gedung Mahkamah Agung RI · Arsip 2008</figcaption>
            </figure>
            <div>
              <p className="rh-kicker">04 / Meja rujukan</p>
              <h2 id="rh-source-title">Periksa sumber resminya.</h2>
              <p className="rh-lede">Untuk peraturan, catat jenis, nomor, tahun, dan statusnya. Untuk putusan, perhatikan fakta perkara dan pertimbangan hakim sebelum membandingkannya dengan kasus lain.</p>
              <ul className="rh-source-list">
                <li><a href="https://peraturan.bpk.go.id/" target="_blank" rel="noopener noreferrer"><span><strong>Database Peraturan BPK</strong><small>Cari naskah dan informasi status peraturan.</small></span><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (buka tab baru)</span></a></li>
                <li><a href="https://putusan3.mahkamahagung.go.id/" target="_blank" rel="noopener noreferrer"><span><strong>Direktori Putusan Mahkamah Agung</strong><small>Telusuri putusan untuk membaca konteks perkara.</small></span><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (buka tab baru)</span></a></li>
              </ul>
              <p className="rh-source-note">Tautan ini membuka situs resmi masing-masing lembaga. Ruang Hukum bukan bagian dari lembaga tersebut.</p>
            </div>
          </div>
        </section>

        <section className="rh-end" aria-labelledby="rh-end-title">
          <div className="rh-inner rh-end-inner">
            <div><p className="rh-kicker">Langkah berikutnya</p><h2 id="rh-end-title">Dari membaca ke berlatih.</h2><p>Buka materi, lanjutkan dengan kuis bab, atau masuk untuk melanjutkan belajar dari akunmu.</p></div>
            <div className="rh-actions"><Link className="rh-button rh-button-light" href="/materials">Mulai dari materi <ArrowRight size={16} /></Link><Link className="rh-button rh-button-quiet" href="/quiz">Buka kuis bab</Link></div>
          </div>
        </section>
      </main>

      {/* Compact Footer */}
      <footer className="bg-[var(--oxblood-deep)] text-white/75 py-8 border-t border-white/10">
        <div className="rh-site-container flex flex-wrap items-start sm:items-center justify-between gap-x-8 gap-y-5">
          <div className="space-y-0.5">
            <div className="font-serif font-bold text-white text-sm tracking-wide">Ruang Hukum</div>
            <p className="text-xs text-white/55">Pelajari Hukum. Pahami Lebih Jauh.</p>
          </div>
          <nav aria-label="Tautan Footer" className="flex flex-wrap items-center gap-6 text-xs">
            <Link href="/materials" className="hover:text-white transition-colors">
              Materi
            </Link>
            <Link href="/lex-ai" className="hover:text-white transition-colors">
              Lex AI
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Tentang Kami
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Ketentuan Layanan
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
