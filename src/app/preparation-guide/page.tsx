'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { toast } from 'sonner';
import {useLearningState,setLearningComplete} from '@/lib/learning-state';
import { useLanguage } from '@/lib/LanguageContext';
import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Scale,
  ArrowRight,
  BookmarkCheck,
  FileQuestion,
} from 'lucide-react';

interface PrepGuide {
  id: 'prep-01' | 'prep-02';
  tryOutNumber: string;
  titleId: string;
  titleEn: string;
  chaptersId: string;
  chaptersEn: string;
  topics: { id: string; en: string }[];
  concepts: { term: string; defId: string; defEn: string }[];
  principles: { id: string; en: string }[];
  foundations: string[];
  questionExample: {
    questionId: string;
    questionEn: string;
    tipId: string;
    tipEn: string;
  };
  tips: { id: string; en: string }[];
}

const PREP_GUIDES: PrepGuide[] = [
  {
    id: 'prep-01',
    tryOutNumber: 'Try Out 01',
    titleId: 'Panduan Persiapan Try Out 01',
    titleEn: 'Try Out 01 Preparation Guide',
    chaptersId: 'Bab 1 – 3 (Pengantar Ilmu Hukum & Dasar Hukum)',
    chaptersEn: 'Chapters 1 – 3 (Introduction to Law & Legal Foundations)',
    topics: [
      { id: 'Hakikat, tujuan, dan fungsi hukum dalam masyarakat', en: 'Nature, purpose, and functions of law in society' },
      { id: 'Sumber-sumber hukum formal dan material', en: 'Formal and material sources of law' },
      { id: 'Subjek hukum, objek hukum, dan peristiwa hukum', en: 'Legal subjects, legal objects, and legal events' },
    ],
    concepts: [
      {
        term: 'Lex Superior Derogat Legi Inferiori',
        defId: 'Peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah.',
        defEn: 'Higher-ranking legislation overrides lower-ranking legislation.',
      },
      {
        term: 'Rechtssubject',
        defId: 'Segala sesuatu yang dapat menyandang hak dan kewajiban hukum (orang & badan hukum).',
        defEn: 'Any entity capable of holding legal rights and obligations (natural & legal persons).',
      },
    ],
    principles: [
      { id: 'Asas Kepastian Hukum, Keadilan, dan Kemanfaatan (Gustav Radbruch)', en: 'Legal Certainty, Justice, and Utility (Gustav Radbruch)' },
      { id: 'Asas Presumption of Innocence & Equality Before the Law', en: 'Presumption of Innocence & Equality Before the Law' },
    ],
    foundations: [
      'UUD Negara Republik Indonesia Tahun 1945',
      'UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan',
      'KUHPerdata (Burgerlijk Wetboek)',
    ],
    questionExample: {
      questionId: 'Contoh tipe soal: Mengidentifikasi hierarki peraturan perundang-undangan yang berlaku saat terjadi konflik norma.',
      questionEn: 'Example question type: Identifying the applicable hierarchy of legislation when a norm conflict occurs.',
      tipId: 'Fokus pada perbandingan kedudukan UU, PP, Perpres, dan Perda sesuai Pasal 7 UU 12/2011.',
      tipEn: 'Focus on comparing the hierarchy of Laws, Government Regulations, Presidential Regulations, and Regional Regulations.',
    },
    tips: [
      { id: 'Pahami perbedaan sumber hukum formal (UU, kebiasaan, traktat, yurisprudensi, doktrin) dan material.', en: 'Understand the difference between formal and material sources of law.' },
      { id: 'Latih analisis kasus singkat dengan membedakan fakta hukum dan norma hukum.', en: 'Practice short case analysis by separating legal facts from legal norms.' },
    ],
  },
  {
    id: 'prep-02',
    tryOutNumber: 'Try Out 02',
    titleId: 'Panduan Persiapan Try Out 02',
    titleEn: 'Try Out 02 Preparation Guide',
    chaptersId: 'Bab 4 – 6 (Hukum Pidana & Riset Hukum)',
    chaptersEn: 'Chapters 4 – 6 (Criminal Law & Legal Research)',
    topics: [
      { id: 'Asas legalitas, unsur tindak pidana (actus reus & mens rea)', en: 'Principle of legality, elements of crime (actus reus & mens rea)' },
      { id: 'Alasan pembenar dan alasan pemaaf dalam hukum pidana', en: 'Justification and excuse defenses in criminal law' },
      { id: 'Metode penelitian hukum normatif dan empiris', en: 'Normative and empirical legal research methods' },
    ],
    concepts: [
      {
        term: 'Nullum Delictum Nulla Poena Sine Praevia Lege Poenali',
        defId: 'Tidak ada perbuatan yang dapat dipidana tanpa aturan pidana yang telah ada sebelumnya.',
        defEn: 'No crime and no punishment without a pre-existing penal law.',
      },
      {
        term: 'Bahan Hukum Primer & Sekunder',
        defId: 'Peraturan perundang-undangan & putusan hakim (primer) serta doktrin/jurnal hukum (sekunder).',
        defEn: 'Statutes and court decisions (primary) vs legal doctrine and journals (secondary).',
      },
    ],
    principles: [
      { id: 'Asas Legalitas (Pasal 1 ayat (1) KUHP)', en: 'Principle of Legality (Article 1(1) Indonesian Criminal Code)' },
      { id: 'Asas Lex Specialis Derogat Legi Generali', en: 'Specific law prevails over general law' },
    ],
    foundations: [
      'KUHP (Kitab Undang-Undang Hukum Pidana) & UU No. 1 Tahun 2023',
      'KUHAP (UU No. 8 Tahun 1981)',
      'Pedoman Penulisan & Sitasi Riset Hukum',
    ],
    questionExample: {
      questionId: 'Contoh tipe soal: Menentukan apakah suatu perbuatan memenuhi unsur kesengajaan (dolus) atau kealpaan (culpa).',
      questionEn: 'Example question type: Determining whether an act satisfies intent (dolus) or negligence (culpa).',
      tipId: 'Perhatikan kata kunci dalam kronologi kasus terkait niat pelaku dan akibat yang dapat diduga.',
      tipEn: 'Pay attention to keywords in the case chronology regarding intent and foreseeable consequences.',
    },
    tips: [
      { id: 'Bedakan dengan jelas antara alasan pembenar (menghapus sifat melawan hukum) dan alasan pemaaf (menghapus kesalahan).', en: 'Clearly distinguish justification defenses from excuse defenses.' },
      { id: 'Kuasai klasifikasi bahan hukum primer, sekunder, dan tersier untuk soal riset hukum.', en: 'Master primary, secondary, and tertiary legal materials for legal research questions.' },
    ],
  },
];

export default function PreparationGuidePage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const [selectedId, setSelectedId] = useState<'prep-01' | 'prep-02'>('prep-01');
  const {state:learning,loading:learningLoading,error:learningError,refresh}=useLearningState();
  const [saving,setSaving]=useState(false);
  const completedGuides=Object.fromEntries(learning.completed.filter(id=>id.startsWith('prep-')).map(id=>[id,true]));
  const toggleComplete=async(id:string)=>{
    if(saving||learningLoading||learningError)return;
    setSaving(true);
    try{await setLearningComplete(id,!completedGuides[id]);await refresh();toast.success(isId?'Status panduan tersimpan.':'Guide status saved.');}
    catch{toast.error(isId?'Status belum tersimpan. Coba lagi.':'Could not save status. Try again.');}
    finally{setSaving(false);}
  };
  const activeGuide = PREP_GUIDES.find((g) => g.id === selectedId) || PREP_GUIDES[0];
  const isCompleted = !!completedGuides[activeGuide.id];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      <Navbar />

      {learningError&&<p role="alert" className="text-amber-800 text-sm px-6 py-3">{isId?'Status akun belum dapat dimuat.':'Account status unavailable.'} <button onClick={refresh} className="underline">Retry</button></p>}
      <PageHeader
        eyebrow={isId ? 'Fitur Premium • Persiapan Try Out' : 'Premium Feature • Try Out Prep'}
        title={isId ? 'Panduan Persiapan (Preparation Guide)' : 'Preparation Guide'}
        subtitle={
          isId
            ? 'Pelajari ringkasan konsep kunci, asas hukum, dan contoh soal sebelum membuka akses Try Out.'
            : 'Review key legal concepts, principles, and study tips before unlocking your Try Out.'
        }
        action={
          <Link
            href="/tryout"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#faf7f2] text-[#240505] text-xs uppercase tracking-wider font-semibold hover:bg-[#ece2d0] transition-colors"
          >
            <span>{isId ? 'Ke Halaman Try Out' : 'Go to Try Out'}</span>
            <ArrowRight size={15} />
          </Link>
        }
      />

      <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 space-y-8">
        {/* Guide Selector */}
        <div className="grid sm:grid-cols-2 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
          {PREP_GUIDES.map((g) => {
            const done = !!completedGuides[g.id];
            const active = g.id === selectedId;
            return (
              <button
                key={g.id}
                onClick={() => setSelectedId(g.id)}
                className={`text-left p-6 transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                  active ? 'bg-white border-l-4 border-l-[#7a1c1c]' : 'bg-[#fcfaf6] hover:bg-white'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7a1c1c]">
                    {g.tryOutNumber}
                  </span>
                  <h2 className="text-lg font-serif font-semibold text-[#240505]">
                    {isId ? g.titleId : g.titleEn}
                  </h2>
                  <p className="text-xs text-gray-500">{isId ? g.chaptersId : g.chaptersEn}</p>
                </div>
                {done && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold shrink-0">
                    <CheckCircle2 size={13} />
                    {isId ? 'Selesai' : 'Done'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Guide Content */}
        <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dfd5c6] pb-6">
            <div>
              <h2 className="text-2xl font-serif font-semibold text-[#240505]">
                {isId ? activeGuide.titleId : activeGuide.titleEn}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {isId ? activeGuide.chaptersId : activeGuide.chaptersEn}
              </p>
            </div>

            <button
              onClick={() => toggleComplete(activeGuide.id)} disabled={saving||learningLoading||learningError}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-[#2d0606] text-white hover:bg-[#4a0e0e]'
              }`}
            >
              <BookmarkCheck size={15} />
              <span>
                {isCompleted
                  ? isId
                    ? 'Ditandai Selesai'
                    : 'Marked as Completed'
                  : isId
                  ? 'Tandai Selesai'
                  : 'Mark as Completed'}
              </span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Important Topics */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-base font-serif font-semibold text-[#240505]">
                <BookOpen size={17} className="text-[#7a1c1c]" />
                <span>{isId ? 'Topik Penting' : 'Important Topics'}</span>
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {activeGuide.topics.map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5 bg-[#faf7f2] border border-[#dfd5c6] p-3.5 rounded-[2px]">
                    <span className="text-[#7a1c1c] font-bold">{i + 1}.</span>
                    <span>{isId ? t.id : t.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Terminology & Concepts */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-base font-serif font-semibold text-[#240505]">
                <Scale size={17} className="text-[#7a1c1c]" />
                <span>{isId ? 'Konsep & Terminologi Hukum' : 'Key Legal Concepts & Terminology'}</span>
              </h3>
              <div className="space-y-2.5">
                {activeGuide.concepts.map((c) => (
                  <div key={c.term} className="bg-[#faf7f2] border border-[#dfd5c6] p-4 rounded-[2px] space-y-1">
                    <div className="text-sm font-serif font-semibold text-[#240505]">{c.term}</div>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {isId ? c.defId : c.defEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Principles & Foundations */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-[#dfd5c6] pt-6">
            <div className="space-y-3">
              <h3 className="text-base font-serif font-semibold text-[#240505]">
                {isId ? 'Asas Hukum Relevan' : 'Relevant Legal Principles'}
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {activeGuide.principles.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#c9a648] font-bold">—</span>
                    <span>{isId ? p.id : p.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-serif font-semibold text-[#240505]">
                {isId ? 'Dasar Hukum yang Berlaku' : 'Applicable Legal Foundations'}
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {activeGuide.foundations.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#7a1c1c] font-bold">—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Example Question Type & Tips */}
          <div className="grid md:grid-cols-2 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
            <div className="bg-[#faf7f2] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#7a1c1c] font-semibold text-xs uppercase tracking-wider">
                <FileQuestion size={15} />
                <span>{isId ? 'Contoh Tipe Soal' : 'Example Question Type'}</span>
              </div>
              <p className="text-sm text-[#240505] font-medium">
                {isId ? activeGuide.questionExample.questionId : activeGuide.questionExample.questionEn}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isId ? activeGuide.questionExample.tipId : activeGuide.questionExample.tipEn}
              </p>
            </div>

            <div className="bg-[#fcfaf6] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#240505] font-semibold text-xs uppercase tracking-wider">
                <Lightbulb size={15} className="text-[#c9a648]" />
                <span>{isId ? 'Rekomendasi & Tips Belajar' : 'Study Recommendations & Tips'}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-gray-700 leading-relaxed">
                {activeGuide.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#7a1c1c]">•</span>
                    <span>{isId ? tip.id : tip.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
