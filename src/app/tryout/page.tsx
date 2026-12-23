'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StartAssessmentDialog from '@/components/StartAssessmentDialog';
import Navbar from '@/components/Navbar';
import PageHeader from '@/components/PageHeader';
import { toast } from 'sonner';
import {useLearningState} from '@/lib/learning-state';
import { useLanguage } from '@/lib/LanguageContext';
import {
  Clock,
  CheckCircle2,
  Lock,
  Play,
  AlertCircle,
  Award,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface TryOutQuestion {
  id: number;
  questionId: string;
  questionEn: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; id: string; en: string }[];
  correct: 'A' | 'B' | 'C' | 'D';
}

interface TryOutConfig {
  id: 'tryout-01' | 'tryout-02';
  number: string;
  titleId: string;
  titleEn: string;
  chaptersId: string;
  chaptersEn: string;
  prepGuideId: 'prep-01' | 'prep-02';
  durationMinutes: number;
  passingGrade: number;
  questions: TryOutQuestion[];
}

const TRYOUT_CONFIGS: TryOutConfig[] = [
  {
    id: 'tryout-01',
    number: 'Try Out 01',
    titleId: 'Try Out 01: Pengantar Ilmu Hukum',
    titleEn: 'Try Out 01: Introduction to Law',
    chaptersId: 'Bab 1 – 3',
    chaptersEn: 'Chapters 1 – 3',
    prepGuideId: 'prep-01',
    durationMinutes: 30,
    passingGrade: 75,
    questions: [
      {
        id: 1,
        questionId: 'Asas yang menyatakan bahwa peraturan perundang-undangan yang lebih tinggi mengesampingkan yang lebih rendah adalah...',
        questionEn: 'The legal principle stating that higher-ranking legislation overrides lower-ranking legislation is...',
        options: [
          { key: 'A', id: 'Lex Specialis Derogat Legi Generali', en: 'Lex Specialis Derogat Legi Generali' },
          { key: 'B', id: 'Lex Superior Derogat Legi Inferiori', en: 'Lex Superior Derogat Legi Inferiori' },
          { key: 'C', id: 'Lex Posterior Derogat Legi Priori', en: 'Lex Posterior Derogat Legi Priori' },
          { key: 'D', id: 'Nullum Delictum Nulla Poena', en: 'Nullum Delictum Nulla Poena' },
        ],
        correct: 'B',
      },
      {
        id: 2,
        questionId: 'Menurut Gustav Radbruch, tiga nilai dasar hukum yang harus diwujudkan adalah...',
        questionEn: 'According to Gustav Radbruch, the three fundamental values of law are...',
        options: [
          { key: 'A', id: 'Keadilan, Kepastian Hukum, dan Kemanfaatan', en: 'Justice, Legal Certainty, and Utility' },
          { key: 'B', id: 'Kebebasan, Persamaan, dan Persaudaraan', en: 'Liberty, Equality, and Fraternity' },
          { key: 'C', id: 'Ketertiban, Keamanan, dan Kesejahteraan', en: 'Order, Security, and Welfare' },
          { key: 'D', id: 'Moralitas, Adat, dan Kebiasaan', en: 'Morality, Custom, and Tradition' },
        ],
        correct: 'A',
      },
      {
        id: 3,
        questionId: 'Berikut ini yang termasuk sumber hukum formal adalah...',
        questionEn: 'Which of the following is a formal source of law?',
        options: [
          { key: 'A', id: 'Kesadaran hukum masyarakat', en: 'Public legal consciousness' },
          { key: 'B', id: 'Undang-Undang, Kebiasaan, Traktat, Yurisprudensi, Doktrin', en: 'Statutes, Custom, Treaties, Jurisprudence, Doctrine' },
          { key: 'C', id: 'Faktor ekonomi dan politik', en: 'Economic and political factors' },
          { key: 'D', id: 'Nilai-nilai sosiologis', en: 'Sociological values' },
        ],
        correct: 'B',
      },
      {
        id: 4,
        questionId: 'Segala sesuatu yang dapat menyandang hak dan kewajiban di hadapan hukum disebut...',
        questionEn: 'Any entity capable of holding rights and obligations under the law is called...',
        options: [
          { key: 'A', id: 'Objek Hukum', en: 'Legal Object' },
          { key: 'B', id: 'Peristiwa Hukum', en: 'Legal Event' },
          { key: 'C', id: 'Subjek Hukum', en: 'Legal Subject' },
          { key: 'D', id: 'Hubungan Hukum', en: 'Legal Relationship' },
        ],
        correct: 'C',
      },
    ],
  },
  {
    id: 'tryout-02',
    number: 'Try Out 02',
    titleId: 'Try Out 02: Hukum Pidana & Riset Hukum',
    titleEn: 'Try Out 02: Criminal Law & Legal Research',
    chaptersId: 'Bab 4 – 6',
    chaptersEn: 'Chapters 4 – 6',
    prepGuideId: 'prep-02',
    durationMinutes: 30,
    passingGrade: 75,
    questions: [
      {
        id: 1,
        questionId: 'Asas legalitas dalam hukum pidana Indonesia diatur dalam...',
        questionEn: 'The principle of legality in Indonesian criminal law is regulated in...',
        options: [
          { key: 'A', id: 'Pasal 1 ayat (1) KUHP', en: 'Article 1(1) of the Criminal Code' },
          { key: 'B', id: 'Pasal 1365 KUHPerdata', en: 'Article 1365 of the Civil Code' },
          { key: 'C', id: 'Pasal 28D UUD 1945', en: 'Article 28D of the 1945 Constitution' },
          { key: 'D', id: 'Pasal 10 UU Kekuasaan Kehakiman', en: 'Article 10 of the Judicial Power Law' },
        ],
        correct: 'A',
      },
      {
        id: 2,
        questionId: 'Dalam penelitian hukum normatif, peraturan perundang-undangan dan putusan pengadilan termasuk...',
        questionEn: 'In normative legal research, statutes and court decisions are classified as...',
        options: [
          { key: 'A', id: 'Bahan Hukum Tersier', en: 'Tertiary Legal Materials' },
          { key: 'B', id: 'Bahan Hukum Sekunder', en: 'Secondary Legal Materials' },
          { key: 'C', id: 'Bahan Hukum Primer', en: 'Primary Legal Materials' },
          { key: 'D', id: 'Data Empiris', en: 'Empirical Data' },
        ],
        correct: 'C',
      },
      {
        id: 3,
        questionId: 'Unsur batiniah atau sikap batin pelaku dalam tindak pidana dikenal dengan istilah...',
        questionEn: 'The mental element or guilty mind of the perpetrator in a crime is known as...',
        options: [
          { key: 'A', id: 'Actus Reus', en: 'Actus Reus' },
          { key: 'B', id: 'Mens Rea', en: 'Mens Rea' },
          { key: 'C', id: 'Corpus Delicti', en: 'Corpus Delicti' },
          { key: 'D', id: 'Locus Delicti', en: 'Locus Delicti' },
        ],
        correct: 'B',
      },
      {
        id: 4,
        questionId: 'Alasan yang menghapuskan sifat melawan hukum suatu perbuatan disebut...',
        questionEn: 'A defense that removes the unlawfulness of an act is called...',
        options: [
          { key: 'A', id: 'Alasan Pemaaf', en: 'Excuse Defense' },
          { key: 'B', id: 'Alasan Pembenar', en: 'Justification Defense' },
          { key: 'C', id: 'Daluwarsa', en: 'Statute of Limitations' },
          { key: 'D', id: 'Ne Bis In Idem', en: 'Ne Bis In Idem' },
        ],
        correct: 'B',
      },
    ],
  },
];

interface TryOutAttempt {
  tryOutId: string;
  score: number;
  correctCount: number;
  total: number;
  passed: boolean;
  date: string;
}

export default function TryOutPage() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  const [confirmStart,setConfirmStart]=useState(false);
  const [selectedId, setSelectedId] = useState<'tryout-01' | 'tryout-02'>('tryout-01');
  const [stage, setStage] = useState<'intro' | 'active' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const {state:learning,error:learningError}=useLearningState();
  const prepCompleted=Object.fromEntries(learning.completed.filter(id=>id.startsWith('prep-')).map(id=>[id,true]));
  const completedChapters=learning.completed;
  const [history, setHistory] = useState<TryOutAttempt[]>([]);
  const [lastResult, setLastResult] = useState<TryOutAttempt | null>(null);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('rh_tryout_history');
      if (savedHistory) setHistory(JSON.parse(savedHistory));
    } catch {
      // ignore
    }
  }, []);

  const activeConfig = TRYOUT_CONFIGS.find((c) => c.id === selectedId) || TRYOUT_CONFIGS[0];
  const isPrepDone = !!prepCompleted[activeConfig.prepGuideId];
  const previewChapterIds = selectedId==='tryout-01' ? ['ls-1','ls-2','ls-3'] : ['ls-4','ls-5','ls-6'];
  const completedCount = previewChapterIds.filter(id=>completedChapters.includes(id)).length;
  const attemptedCount=previewChapterIds.filter(id=>learning.attempts.some(a=>a.assessment_id.startsWith(id+':'))).length;

  useEffect(() => {
    if (stage !== 'active') return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, secondsLeft]);

  const startTryOut = () => {
    if(!isPrepDone) return;
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(activeConfig.durationMinutes * 60);
    setStage('active');
  };

  const handleSubmit = () => {
    let correctCount = 0;
    activeConfig.questions.forEach((q) => {
      if (answers[q.id] === q.correct) correctCount++;
    });
    const total = activeConfig.questions.length;
    const score = Math.round((correctCount / total) * 100);
    const attempt: TryOutAttempt = {
      tryOutId: activeConfig.id,
      score,
      correctCount,
      total,
      passed: score >= activeConfig.passingGrade,
      date: new Date().toLocaleDateString(isId ? 'id-ID' : 'en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    const nextHistory = [attempt, ...history];
    setHistory(nextHistory);
    setLastResult(attempt);
    setStage('result');
    toast.success(
      attempt.passed
        ? isId
          ? `Try Out selesai! Skor Anda: ${attempt.score}/100 (Lulus)`
          : `Try Out submitted! Score: ${attempt.score}/100 (Passed)`
        : isId
        ? `Try Out selesai. Skor Anda: ${attempt.score}/100`
        : `Try Out submitted. Score: ${attempt.score}/100`
    );
    try {
      localStorage.setItem('rh_tryout_history', JSON.stringify(nextHistory));
    } catch {
      // ignore
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      <Navbar />
      <StartAssessmentDialog open={confirmStart} lang={lang} title={isId?activeConfig.titleId:activeConfig.titleEn} questionCount={activeConfig.questions.length} passingGrade={activeConfig.passingGrade} duration={activeConfig.durationMinutes} onCancel={()=>setConfirmStart(false)} onConfirm={()=>{setConfirmStart(false);startTryOut();}}/>

      <PageHeader
        eyebrow={isId ? 'Pratinjau Evaluasi' : 'Assessment Preview'}
        title={isId ? 'Sistem Try Out' : 'Try Out System'}
        subtitle={
          isId
            ? 'Evaluasi komprehensif lintas bab untuk mengukur penguasaan materi hukum Anda.'
            : 'Comprehensive cross-chapter assessment to evaluate your legal mastery.'
        }
        action={
          <Link
            href="/preparation-guide"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#faf7f2] text-[#240505] text-xs uppercase tracking-wider font-semibold hover:bg-[#ece2d0] transition-colors"
          >
            <span>{isId ? 'Panduan Persiapan' : 'Preparation Guide'}</span>
          </Link>
        }
      />

      <main className="flex-1 w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 space-y-8">

        {/* Stage Selector */}
        {stage === 'intro' && (
          <>
            <div className="grid sm:grid-cols-2 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
              {TRYOUT_CONFIGS.map((cfg) => {
                const active = cfg.id === selectedId;
                const unlocked = !!prepCompleted[cfg.prepGuideId];
                return (
                  <button
                    key={cfg.id}
                    onClick={() => setSelectedId(cfg.id)}
                    className={`text-left p-6 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      active
                        ? 'bg-white border-l-4 border-l-[#7a1c1c]'
                        : 'bg-[#fcfaf6] hover:bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7a1c1c]">
                        {cfg.number}
                      </span>
                      <h2 className="text-lg font-serif font-semibold text-[#240505]">
                        {isId ? cfg.titleId : cfg.titleEn}
                      </h2>
                      <p className="text-xs text-gray-500">
                        {isId ? cfg.chaptersId : cfg.chaptersEn}
                      </p>
                    </div>
                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold shrink-0">
                        <CheckCircle2 size={13} />
                        {isId ? 'Latihan siap' : 'Practice ready'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-[#f5efe6] border border-[#dfd5c6] text-gray-600 text-xs font-semibold shrink-0">
                        <Lock size={13} />
                        {isId ? 'Panduan belum selesai' : 'Guide incomplete'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Intro Card */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-10 space-y-6">
              <div className="space-y-2 border-b border-[#dfd5c6] pb-5">
                <h2 className="text-2xl font-serif font-semibold text-[#240505]">
                  {isId ? activeConfig.titleId : activeConfig.titleEn}
                </h2>
                <p className="text-sm text-gray-600">
                  {isId
                    ? 'Uji pemahaman Anda lintas bab sebelum melanjutkan ke tahap berikutnya.'
                    : 'Test your cross-chapter understanding before advancing.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#dfd5c6] border border-[#dfd5c6]">
                <div className="bg-[#faf7f2] p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#7a1c1c] font-semibold">
                    {isId ? 'Cakupan Bab' : 'Chapters'}
                  </div>
                  <div className="text-sm font-serif font-semibold text-[#240505] mt-1">
                    {isId ? activeConfig.chaptersId : activeConfig.chaptersEn}
                  </div>
                </div>
                <div className="bg-[#faf7f2] p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#7a1c1c] font-semibold">
                    {isId ? 'Jumlah Soal' : 'Questions'}
                  </div>
                  <div className="text-sm font-serif font-semibold text-[#240505] mt-1">
                    {activeConfig.questions.length} {isId ? 'Pilihan Ganda' : 'MCQs'}
                  </div>
                </div>
                <div className="bg-[#faf7f2] p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#7a1c1c] font-semibold">
                    {isId ? 'Durasi' : 'Duration'}
                  </div>
                  <div className="text-sm font-serif font-semibold text-[#240505] mt-1">
                    {activeConfig.durationMinutes} {isId ? 'Menit' : 'Minutes'}
                  </div>
                </div>
                <div className="bg-[#faf7f2] p-4">
                  <div className="text-[11px] uppercase tracking-wider text-[#7a1c1c] font-semibold">
                    {isId ? 'Nilai Lulus' : 'Passing Grade'}
                  </div>
                  <div className="text-sm font-serif font-semibold text-[#240505] mt-1">
                    {activeConfig.passingGrade} / 100
                  </div>
                </div>
              </div>

              {/* Unlock Requirements */}
              <div className="bg-[#faf7f2] border border-[#dfd5c6] rounded-[2px] p-5 space-y-3">
                <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#240505]">
                  {isId ? 'Syarat Membuka Try Out' : 'Unlock Requirements'}
                </h3>
                <p className="text-xs text-gray-600">{isId?'Try Out resmi membutuhkan Premium aktif, penyelesaian materi, percobaan kuis tiap bab (tidak wajib lulus), dan panduan persiapan. Cek kelayakan resmi melalui tombol di bawah; latihan demo terpisah.':'Official Try Outs require active Premium, completed chapters, attempts at each chapter quiz (passing not required), and the guide. Check official eligibility below; the practice demo is separate.'}</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-amber-700"><Lock size={15}/>{isId?'Premium aktif':'Active Premium'}: {learningError?'—':learning.premium?'✓':'✗'}</li>
                  <li className="flex items-center gap-2 text-gray-700">
                    {completedCount===3?<CheckCircle2 size={15} className="text-emerald-700"/>:<AlertCircle size={15} className="text-amber-700"/>}
                    <span>
                      {isId ? `Materi PIH ${activeConfig.chaptersId}: ${completedCount}/3 selesai di akun` : `PIH materials ${activeConfig.chaptersEn}: ${completedCount}/3 completed in account`}
                    </span>
                  </li>
                  <li className="flex items-center gap-2 text-amber-700">
                    <AlertCircle size={15} />
                    <span>{isId ? 'Percobaan kuis bab terkait' : 'Chapter quiz attempts'}: {attemptedCount}/3</span>
                  </li>
                  <li className={`flex items-center gap-2 ${isPrepDone ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {isPrepDone ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                    <span>
                      {isId
                        ? 'Menyelesaikan Panduan Persiapan (Preparation Guide)'
                        : 'Complete the corresponding Preparation Guide'}
                    </span>
                    {!isPrepDone && (
                      <Link href="/preparation-guide" className="text-xs font-semibold text-[#7a1c1c] underline ml-1">
                        {isId ? 'Selesaikan sekarang' : 'Complete now'}
                      </Link>
                    )}
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 items-center justify-end">
                <Link href={`/tryout/official/${selectedId}`} className="border border-[#7a1c1c] px-5 py-3 text-[#7a1c1c] text-xs uppercase font-semibold">{isId?'Cek akses Try Out resmi':'Check official access'}</Link>
                <button
                  onClick={()=>setConfirmStart(true)}
                  disabled={!isPrepDone}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-[2px] text-xs uppercase tracking-wider font-semibold transition-colors ${
                    isPrepDone
                      ? 'bg-[#2d0606] text-white hover:bg-[#4a0e0e] cursor-pointer'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Play size={14} />
                  <span>{isId ? 'Mulai Latihan Demo' : 'Start Practice Demo'}</span>
                </button>
              </div>
            </div>

            {/* History */}
            {history.length > 0 && (
              <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-serif font-semibold text-[#240505]">
                  {isId ? 'Riwayat Latihan Demo (perangkat ini)' : 'Practice Demo History (this device)'}
                </h3>
                <div className="divide-y divide-[#dfd5c6]">
                  {history.slice(0, 5).map((h, i) => (
                    <div key={i} className="py-3.5 flex items-center justify-between text-sm">
                      <div>
                        <span className="font-semibold text-[#240505] uppercase">{h.tryOutId}</span>
                        <span className="text-gray-500 ml-3 text-xs">{h.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif font-bold text-[#240505]">{h.score}/100</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-[2px] text-xs font-semibold ${
                            h.passed
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                              : 'bg-amber-50 border border-amber-200 text-amber-800'
                          }`}
                        >
                          {h.passed ? (isId ? 'Lulus' : 'Passed') : isId ? 'Perlu Peningkatan' : 'Needs Improvement'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Active Assessment */}
        {stage === 'active' && (
          <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-[#dfd5c6] pb-4">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#7a1c1c]">
                {isId ? 'Soal' : 'Question'} {currentIdx + 1} / {activeConfig.questions.length}
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-[#2d0606] text-[#c9a648] text-xs font-bold">
                <Clock size={14} />
                <span>{formatTime(secondsLeft)}</span>
              </div>
            </div>

            {(() => {
              const q = activeConfig.questions[currentIdx];
              return (
                <div className="space-y-5">
                  <p className="text-base sm:text-lg font-serif font-medium text-[#240505] leading-relaxed">
                    {isId ? q.questionId : q.questionEn}
                  </p>
                  <div className="space-y-2.5">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.key;
                      return (
                        <button
                          key={opt.key}
                          onClick={() => setAnswers({ ...answers, [q.id]: opt.key })}
                          className={`w-full text-left p-4 rounded-[2px] border transition-colors flex items-center gap-3 cursor-pointer ${
                            selected
                              ? 'border-[#2d0606] bg-[#faf7f2] text-[#240505] font-medium'
                              : 'border-[#dfd5c6] hover:bg-[#fcfaf6] text-gray-700'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-[2px] flex items-center justify-center text-xs font-bold shrink-0 ${
                              selected ? 'bg-[#2d0606] text-[#c9a648]' : 'bg-[#f5efe6] text-[#240505]'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-sm">{isId ? opt.id : opt.en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <div className="flex items-center justify-between pt-4 border-t border-[#dfd5c6]">
              <button
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2px] border border-[#dfd5c6] text-xs uppercase tracking-wider font-semibold text-[#240505] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={15} />
                <span>{isId ? 'Sebelumnya' : 'Previous'}</span>
              </button>

              {currentIdx < activeConfig.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[2px] bg-[#2d0606] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#4a0e0e] cursor-pointer"
                >
                  <span>{isId ? 'Berikutnya' : 'Next'}</span>
                  <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-emerald-700 text-white text-xs uppercase tracking-wider font-semibold hover:bg-emerald-800 cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>{isId ? 'Kumpulkan Try Out' : 'Submit Try Out'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Result */}
        {stage === 'result' && lastResult && (
          <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-10 text-center space-y-6 max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-[2px] bg-[#2d0606] text-[#c9a648] flex items-center justify-center mx-auto">
              <Award size={28} />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-serif font-semibold text-[#240505]">
                {lastResult.passed
                  ? isId
                    ? 'Selamat! Anda Lulus'
                    : 'Congratulations! Passed'
                  : isId
                  ? 'Perlu Peningkatan'
                  : 'Needs Improvement'}
              </h2>
              <p className="text-xs text-gray-500">{lastResult.date}</p>
            </div>

            <div className="text-5xl font-serif font-bold text-[#2d0606]">{lastResult.score}</div>
            <p className="text-sm text-gray-600">
              {isId
                ? `Benar ${lastResult.correctCount} dari ${lastResult.total} soal`
                : `${lastResult.correctCount} out of ${lastResult.total} correct`}
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setStage('intro')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] border border-[#dfd5c6] text-xs uppercase tracking-wider font-semibold text-[#240505] hover:bg-[#faf7f2] cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>{isId ? 'Kembali' : 'Back'}</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
