'use client';

import Link from 'next/link';
import StartAssessmentDialog from '@/components/StartAssessmentDialog';
import { useState, useCallback } from 'react';
import {
  BookOpen,
  Scale,
  Shield,
  Users,
  Search,
  Briefcase,
  ChevronRight,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Target,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { moduleContent, quizContent } from '@/lib/mock-data-i18n';
import { useLanguage } from '@/lib/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Scale, BookOpen, Shield, Users, Search, Briefcase,
};

export default function QuizPage() {
  const { t, lang } = useLanguage();
  const [activeSlug, setActiveSlug] = useState('legal-science');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [started,setStarted]=useState(false);
  const [confirmStart,setConfirmStart]=useState(false);

  const modules = moduleContent[lang];
  const questions = quizContent[lang][activeSlug] || [];
  const question = questions[currentQuestion];

  const correctCount = Object.entries(selectedAnswers).filter(([idx, ans]) => {
    const q = questions[parseInt(idx)];
    return q && ans === q.correct_answer;
  }).length;

  const incorrectCount = Object.keys(selectedAnswers).length - correctCount;
  const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const progressPercent = questions.length > 0 ? Math.round(((currentQuestion + 1) / questions.length) * 100) : 0;

  const handleSelectAnswer = useCallback((key: string) => {
    if (selectedAnswers[currentQuestion] !== undefined) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion]: key }));
  }, [currentQuestion, selectedAnswers]);

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) setCurrentQuestion(prev => prev - 1);
  };

  const handleReset = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResult(false);
  };

  const handleChangeModule = (slug: string) => {
    setStarted(false);
    setActiveSlug(slug);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResult(false);
  };

  const selectedAnswer = selectedAnswers[currentQuestion];
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isAnswered && question && selectedAnswer === question.correct_answer;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      <Navbar />
      <StartAssessmentDialog open={confirmStart} lang={lang} title={modules.find(m=>m.slug===activeSlug)?.title||activeSlug} questionCount={questions.length} passingGrade={75} onCancel={()=>setConfirmStart(false)} onConfirm={()=>{setConfirmStart(false);setStarted(true);}}/>

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-8">
        {/* Mobile Category Switcher (visible < lg) */}
        <div className="lg:hidden mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif font-bold text-gray-800 text-xs">{t.quiz.categories}</h3>
            <span className="text-[11px] text-gray-500">
              {modules.find((m) => m.slug === activeSlug)?.title}
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {modules.map((m) => {
              const MIcon = iconMap[m.icon] || BookOpen;
              const isActive = m.slug === activeSlug;
              return (
                <button
                  key={m.id}
                  onClick={() => handleChangeModule(m.slug)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-[2px] text-xs font-semibold whitespace-nowrap transition-colors border shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2d0606] text-white border-[#2d0606]'
                      : 'bg-white text-[#240505] border-[#dfd5c6] hover:bg-[#fcfaf6]'
                  }`}
                >
                  <MIcon size={14} className={isActive ? 'text-[#d4af37]' : 'text-gray-400'} />
                  <span>{m.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 xl:gap-8 items-start">
          {/* Left Sidebar - Quiz Categories (hidden < lg, shown on desktop) */}
          <aside className="hidden lg:block lg:w-64 xl:w-72 shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <ArrowLeft size={16} className="text-gray-500" />
              <span className="text-gray-500 text-sm">{t.quiz.backToQuiz}</span>
            </div>
            <h3 className="font-serif font-bold text-gray-800 text-sm mb-3 px-1">{t.quiz.categories}</h3>
            <nav className="bg-white rounded-[2px] border border-[#dfd5c6] overflow-hidden divide-y divide-[#dfd5c6]">
              {modules.map((m) => {
                const MIcon = iconMap[m.icon] || BookOpen;
                const mQuizzes = quizContent[lang][m.slug] || [];
                const mAnswered = Object.keys(selectedAnswers).length;
                const isActive = m.slug === activeSlug;
                return (
                  <button
                    key={m.id}
                    onClick={() => handleChangeModule(m.slug)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[#fcfaf6] transition-colors text-left cursor-pointer ${
                      isActive ? 'bg-[#faf7f2] border-l-4 border-l-[#7a1c1c] text-[#240505]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MIcon size={15} className={isActive ? 'text-[#7a1c1c]' : 'text-gray-400'} />
                      <div>
                        <p className={`text-sm font-serif font-semibold leading-tight ${isActive ? 'text-[#240505]' : 'text-gray-700'}`}>
                          {m.title}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {isActive ? `${mAnswered}/${mQuizzes.length}` : `0/${mQuizzes.length}`} {t.quiz.quizzes}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className={isActive ? 'text-[#7a1c1c]' : 'text-gray-300'} />
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Quiz Area */}
          <div className="flex-1 space-y-6">
            {/* Quiz Header Banner */}
            <div className="relative rounded-[2px] border border-white/10 overflow-hidden bg-[#2d0606]">
              <div
                className="absolute inset-0 opacity-20 bg-cover bg-center sepia-[.3]"
                style={{ backgroundImage: `url('/wallpapers/wallpaper-3.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#240505]/95 via-[#2d0606]/80 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 flex items-center gap-5">
                <div className="w-14 h-14 rounded-[2px] border border-[#c9a648]/40 bg-[#240505]/80 flex items-center justify-center shrink-0">
                  <BookOpen size={24} className="text-[#c9a648]" />
                </div>
                <div>
                  <p className="text-[#c9a648] text-[11px] font-semibold tracking-[0.2em] uppercase mb-1">
                    {modules.find(m => m.slug === activeSlug)?.title?.toUpperCase()}
                  </p>
                  <h1 className="text-white font-serif font-semibold text-2xl sm:text-3xl mb-1">{t.quiz.interactiveQuiz}</h1>
                  <p className="text-white/75 text-sm">{t.quiz.quizDesc}</p>
                  <div className="flex items-center gap-5 mt-3">
                    <div className="flex items-center gap-1.5 text-white/75 text-xs">
                      <BookOpen size={13} className="text-[#c9a648]" />
                      <span>{started ? `${t.quiz.quizOf} ${currentQuestion + 1} ${t.quiz.of} ${questions.length}` : `${questions.length} ${t.quiz.quizzes}`}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/75 text-xs">
                      <Target size={13} className="text-[#c9a648]" />
                      <span>{t.quiz.estimatedTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {!started ? (
              <section className="bg-white border border-[#dfd5c6] p-6 sm:p-10 rounded-[2px]">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#7a1c1c] mb-3">{lang==='id'?'Sebelum mulai':'Before you begin'}</p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#240505] mb-3">{modules.find(m=>m.slug===activeSlug)?.title}</h2>
                <p className="text-sm text-gray-600 mb-5">{lang==='id'?'Pilih kategori, baca petunjuk, dan mulai saat siap. Kuis latihan menggunakan bank soal yang tersedia; tingkat kesulitan per bab belum tersedia.':'Choose a category, read the instructions, and start when ready. This practice quiz uses the available question bank; chapter-level difficulty is not yet available.'}</p>
                <div className="grid sm:grid-cols-3 gap-3 mb-6 text-sm">
                  <div className="p-4 bg-[#faf7f2] border border-[#dfd5c6]"><b>{questions.length}</b><p>{lang==='id'?'Soal tersedia':'Available questions'}</p></div>
                  <div className="p-4 bg-[#faf7f2] border border-[#dfd5c6]"><b>75%</b><p>{lang==='id'?'Nilai lulus':'Passing score'}</p></div>
                  <div className="p-4 bg-[#faf7f2] border border-[#dfd5c6]"><b>{lang==='id'?'Pilihan ganda':'Multiple choice'}</b><p>{lang==='id'?'Satu jawaban benar':'One correct answer'}</p></div>
                </div>
                <div className="mb-5 flex flex-wrap gap-2">{Array.from({length:modules.find(m=>m.slug===activeSlug)?.total_chapters||0},(_,i)=>{const prefix=({'legal-science':'ls','introduction-to-law':'itl','criminal-law':'cl','legal-clinic':'lc','legal-reasoning':'lr','career-preparation':'cp'} as Record<string,string>)[activeSlug];return <Link key={i} href={`/quiz/chapter/${prefix}-${i+1}`} className="border border-[#dfd5c6] px-3 py-2 text-xs text-[#7a1c1c]">{lang==='id'?'Kuis Bab':'Chapter Quiz'} {i+1}</Link>})}</div>
                <button type="button" onClick={()=>setConfirmStart(true)} disabled={!questions.length} className="inline-flex items-center gap-2 bg-[#2d0606] text-white px-6 py-3 text-xs uppercase tracking-widest font-semibold disabled:opacity-50">{lang==='id'?'Mulai Kuis':'Start Quiz'}<ArrowRight size={16}/></button>
              </section>
            ) : showResult ? (
              /* Results Screen */
              <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-8 sm:p-10 text-center">
                <div className="w-24 h-24 mx-auto mb-6 relative">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#efe8dc" strokeWidth="10" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke={score >= 75 ? '#15803d' : '#7a1c1c'}
                      strokeWidth="10"
                      strokeDasharray={`${(score / 100) * 264} 264`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-serif font-bold text-[#240505]">{score}%</span>
                  </div>
                </div>
                <h2 className="text-2xl font-serif font-semibold text-[#240505] mb-2">
                  {score >= 80 ? t.quiz.excellent : score >= 60 ? t.quiz.goodJob : t.quiz.keepPracticing}
                </h2>
                <p className="text-gray-600 text-sm mb-6">
                  {t.quiz.youAnswered} {correctCount} {t.quiz.outOf} {questions.length} {t.quiz.questionsCorrectly}
                </p>
                <div className="grid grid-cols-3 gap-px bg-[#dfd5c6] border border-[#dfd5c6] mb-8">
                  <div className="bg-[#faf7f2] p-4">
                    <p className="text-2xl font-serif font-bold text-[#240505]">{questions.length}</p>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">{t.quiz.totalQuestions}</p>
                  </div>
                  <div className="bg-[#faf7f2] p-4">
                    <p className="text-2xl font-serif font-bold text-emerald-700">{correctCount}</p>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">{t.quiz.correctAnswers}</p>
                  </div>
                  <div className="bg-[#faf7f2] p-4">
                    <p className="text-2xl font-serif font-bold text-[#7a1c1c]">{incorrectCount}</p>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">{t.quiz.incorrectAnswers}</p>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 bg-[#2d0606] hover:bg-[#4a0e0e] text-white font-semibold px-6 py-3 rounded-[2px] text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                  {t.quiz.retryQuiz}
                </button>
              </div>
            ) : (
              question && (
                <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-6 sm:p-8">
                  {/* Question Progress */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#7a1c1c] text-xs uppercase tracking-wider font-semibold">
                      {t.quiz.questionOf} {currentQuestion + 1} {t.quiz.of} {questions.length}
                    </span>
                    <span className="text-[#240505] text-xs font-bold">{progressPercent}%</span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-1.5 bg-[#efe8dc] mb-6">
                    <div
                      className="h-full bg-[#2d0606] transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  {/* Question */}
                  <h2 className="text-xl font-serif font-semibold text-[#240505] mb-6 leading-relaxed">{question.question}</h2>

                  {/* Options */}
                  <div className="space-y-2.5 mb-8">
                    {question.options.map((option) => {
                      const isSelected = selectedAnswer === option.key;
                      const isCorrectOption = option.key === question.correct_answer;

                      let optionStyle = 'border-[#dfd5c6] bg-white hover:border-[#7a1c1c] hover:bg-[#fcfaf6]';
                      if (isAnswered) {
                        if (isSelected && isCorrectOption) optionStyle = 'border-emerald-600 bg-emerald-50/70';
                        else if (isSelected && !isCorrectOption) optionStyle = 'border-red-500 bg-red-50/70';
                        else if (!isSelected && isCorrectOption) optionStyle = 'border-emerald-500 bg-emerald-50/40';
                        else optionStyle = 'border-[#dfd5c6] bg-white opacity-60';
                      }

                      return (
                        <button
                          key={option.key}
                          id={`option-${option.key}`}
                          onClick={() => handleSelectAnswer(option.key)}
                          disabled={isAnswered}
                          className={`w-full flex items-center gap-4 p-4 border rounded-[2px] text-left transition-colors cursor-pointer ${optionStyle}`}
                        >
                          <div
                            className={`w-8 h-8 rounded-[2px] flex items-center justify-center font-serif font-bold text-xs shrink-0 ${
                              isAnswered && isCorrectOption
                                ? 'bg-emerald-700 text-white'
                                : isAnswered && isSelected && !isCorrectOption
                                ? 'bg-red-600 text-white'
                                : 'bg-[#f5efe6] text-[#240505]'
                            }`}
                          >
                            {option.key}
                          </div>
                          <span className="text-[#1c1917] text-sm flex-1">{option.text}</span>
                          {isAnswered && isCorrectOption && <CheckCircle size={17} className="text-emerald-700 shrink-0" />}
                          {isAnswered && isSelected && !isCorrectOption && <XCircle size={17} className="text-red-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback */}
                  {isAnswered && (
                    <div className={`p-4 rounded-[2px] mb-6 border ${isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <CheckCircle size={16} className="text-emerald-700" />
                        ) : (
                          <XCircle size={16} className="text-red-600" />
                        )}
                        <span className={`font-semibold text-sm ${isCorrect ? 'text-emerald-800' : 'text-red-700'}`}>
                          {isCorrect ? t.quiz.correct : `${t.quiz.incorrect} ${question.correct_answer}.`}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#dfd5c6]">
                    <button
                      id="prev-question-btn"
                      onClick={handlePrev}
                      disabled={currentQuestion === 0}
                      className="flex items-center gap-2 border border-[#2d0606] text-[#2d0606] hover:bg-[#2d0606]/5 font-semibold px-5 py-2.5 rounded-[2px] transition-colors text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      {t.quiz.previous}
                    </button>
                    <button
                      id="next-question-btn"
                      onClick={handleNext}
                      disabled={!isAnswered}
                      className="flex items-center gap-2 bg-[#2d0606] hover:bg-[#4a0e0e] text-white font-semibold px-5 py-2.5 rounded-[2px] transition-colors text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {currentQuestion === questions.length - 1 ? t.quiz.finishQuiz : t.quiz.nextQuestion}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Right Sidebar - Score */}
          <div className="lg:w-72 shrink-0 space-y-5">
            {/* Progress Ring */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-5">
              <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-[#dfd5c6]">
                <Target size={16} className="text-[#7a1c1c]" />
                <h3 className="font-serif font-semibold text-[#240505] text-sm">{t.quiz.yourProgress}</h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 relative shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#efe8dc" strokeWidth="10" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke="#2d0606"
                      strokeWidth="10"
                      strokeDasharray={`${(score / 100) * 264} 264`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-serif font-bold text-[#240505]">{score}%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-xs">{t.quiz.quizOf} {currentQuestion + 1} {t.quiz.of} {questions.length}</p>
                  <p className="text-[#240505] text-sm font-serif font-semibold truncate">
                    {modules.find(m => m.slug === activeSlug)?.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <CheckCircle size={13} className="text-emerald-700" />
                    <span className="text-xs text-emerald-700">{correctCount} {t.quiz.correctAnswer}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <XCircle size={13} className="text-red-600" />
                    <span className="text-xs text-red-600">{incorrectCount} {t.quiz.incorrectAnswer}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="bg-white rounded-[2px] border border-[#dfd5c6] p-5">
              <h3 className="font-serif font-semibold text-[#240505] text-sm mb-3 pb-2.5 border-b border-[#dfd5c6]">
                {t.quiz.quickSummary}
              </h3>
              <div className="space-y-2.5">
                {[
                  { label: t.quiz.totalQuestions, value: questions.length },
                  { label: t.quiz.correctAnswers, value: correctCount },
                  { label: t.quiz.incorrectAnswers, value: incorrectCount },
                  { label: t.quiz.score, value: `${score}%` },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-serif font-bold text-[#240505]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Motivation quote */}
            <div className="bg-[#2d0606] text-white border border-[#c9a648]/30 rounded-[2px] p-5 text-center space-y-2.5">
              <Scale size={20} className="text-[#c9a648] mx-auto" />
              <blockquote className="text-white/85 text-xs italic leading-relaxed">
                {t.quiz.quote}
              </blockquote>
              <p className="text-[#c9a648] text-[10px] font-semibold tracking-[0.2em]">— RUANG HUKUM —</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
