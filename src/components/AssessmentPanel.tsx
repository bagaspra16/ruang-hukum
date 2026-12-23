'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StartAssessmentDialog from '@/components/StartAssessmentDialog';
import {createClient} from '@/lib/supabase/client';
import {useLanguage} from '@/lib/LanguageContext';

type Status={available:boolean;required:number|null;approved:number;duration:number|null;passing_grade:number;premium:boolean;completed:number;attempted:number;guide:boolean};
type Question={id:string;question:string;options:Record<string,string>};
type Attempt={id:string;expires_at:string|null;questions:Question[]};
type Result={score:number;passed:boolean;correct?:number;total?:number};
export default function AssessmentPanel({id,official=false}:{id:string;official?:boolean}){
 const {lang}=useLanguage();const isId=lang==='id';
 const [difficulty,setDifficulty]=useState('easy');
 const [confirmStart,setConfirmStart]=useState(false);
 const scope=official?id:id+':'+difficulty;
 const [status,setStatus]=useState<Status|null>(null);
 const [attempt,setAttempt]=useState<Attempt|null>(null);
 const [answers,setAnswers]=useState<Record<string,string>>({});
 const [result,setResult]=useState<Result|null>(null);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [now,setNow]=useState(0);
 useEffect(()=>{
  let live=true;void (async()=>{setLoading(true);setError('');setStatus(null);
   const {data,error}=await createClient().rpc('rh_assessment_status',{p_id:scope});
   if(live){setStatus(data as Status|null);setError(error?(isId?'Status belum dapat dimuat.':'Status unavailable.'): '');setLoading(false);}
  })();return()=>{live=false;};
 },[scope,isId]);
 useEffect(()=>{if(!attempt?.expires_at)return;const tick=()=>setNow(Date.now());tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);},[attempt]);
 const start=async()=>{
  if(!status?.available||loading)return;setLoading(true);setError('');
  const {data,error}=await createClient().rpc('rh_start_assessment',{p_id:scope,p_lang:lang});
  if(error||!data)setError(isId?'Penilaian belum dapat dimulai. Periksa persyaratan.':'Assessment cannot start. Check eligibility.');
  else{setAttempt(data as Attempt);setAnswers({});setResult(null);setNow(Date.now());}
  setLoading(false);
 };
 const submit=async()=>{
  if(!attempt||loading)return;setLoading(true);setError('');
  const {data,error}=await createClient().rpc('rh_submit_assessment',{p_attempt:attempt.id,p_answers:answers});
  if(error||!data)setError(isId?'Jawaban belum tersimpan. Periksa batas waktu dan kelengkapan jawaban.':'Answers were not saved. Check the time limit and completeness.');
  else setResult(data as Result);
  setLoading(false);
 };
 const remaining=attempt?.expires_at?Math.max(0,Math.ceil((Date.parse(attempt.expires_at)-now)/1000)):null;
 return <div className="min-h-screen bg-[#faf7f2]"><Navbar/>{status&&<StartAssessmentDialog open={confirmStart} lang={lang} title={scope} questionCount={status.required||0} passingGrade={status.passing_grade} duration={status.duration} onCancel={()=>setConfirmStart(false)} onConfirm={()=>{setConfirmStart(false);void start();}}/>}<main className="mx-auto max-w-4xl px-5 py-10 space-y-5">
 <Link href={official?'/tryout':'/quiz'} className="text-sm text-[#7a1c1c] underline">{isId?'Kembali':'Back'}</Link>
 <section className="border border-[#dfd5c6] bg-white p-6 sm:p-10 space-y-5">
 <p className="text-xs font-semibold tracking-widest text-[#7a1c1c] uppercase">{official?'Try Out':isId?'Kuis Bab':'Chapter Quiz'}</p>
 <h1 className="font-serif text-3xl text-[#240505]">{official?id.toUpperCase():(isId?'Kuis ': 'Quiz ')+id.toUpperCase()}</h1>
 {!official&&!attempt&&<div className="flex flex-wrap gap-2">{[['easy',20,isId?'Mudah':'Easy'],['medium',35,isId?'Sedang':'Medium'],['hard',50,isId?'Sulit':'Hard']].map(([d,n,label])=><button key={d} type="button" onClick={()=>setDifficulty(String(d))} className={'border px-4 py-2 text-sm '+(difficulty===d?'bg-[#2d0606] text-white':'border-[#dfd5c6]')}>{label} · {n}</button>)}</div>}
 {error&&<p role="alert" className="text-amber-800 text-sm">{error}</p>}
 {result?<div aria-live="polite" className="space-y-3"><p className="text-4xl font-serif">{result.score}%</p><p>{result.passed?(isId?'Lulus':'Passed'):(isId?'Perlu latihan':'Keep practicing')}</p><p className="text-sm text-gray-600">{isId?'Hasil tersimpan di akun.':'Result saved to your account.'}</p><Link href="/progress" className="underline text-[#7a1c1c]">{isId?'Lihat progress':'View progress'}</Link></div>:
 attempt?<div className="space-y-5">
 {remaining!==null&&<p className="font-semibold" aria-live="polite">{isId?'Waktu tersisa':'Time remaining'}: {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</p>}
 {attempt.questions.map((q,i)=><fieldset key={q.id} className="border-t border-[#dfd5c6] pt-4 space-y-2"><legend className="font-semibold text-sm">{i+1}. {q.question}</legend>{Object.entries(q.options).sort().map(([key,value])=><label key={key} className="flex gap-3 items-center text-sm p-3 border border-[#dfd5c6] cursor-pointer"><input type="radio" name={q.id} checked={answers[q.id]===key} onChange={()=>setAnswers(a=>({...a,[q.id]:key}))} disabled={remaining===0}/>{key}. {value}</label>)}</fieldset>)}
 <button disabled={loading||remaining===0||(!official&&Object.keys(answers).length!==attempt.questions.length)} onClick={submit} className="bg-[#2d0606] text-white px-6 py-3 disabled:opacity-40">{isId?'Kirim Jawaban':'Submit Answers'}</button></div>:
 <div className="space-y-3">
 {loading?<p>{isId?'Memeriksa status…':'Checking availability…'}</p>:status&&<>
 <p>{isId?'Soal terverifikasi':'Approved questions'}: {status.approved}/{status.required??'—'}</p>
 <p>{isId?'Nilai lulus':'Passing grade'}: {status.passing_grade}%</p>
 {status.duration&&<p>{isId?'Durasi':'Duration'}: {status.duration} min</p>}
 {official&&<ul className="space-y-1 text-sm"><li>Premium: {status.premium?'✓':'—'}</li><li>{isId?'Materi':'Materials'}: {status.completed}/3</li><li>{isId?'Percobaan kuis bab':'Chapter quiz attempts'}: {status.attempted}/3</li><li>{isId?'Panduan persiapan':'Preparation guide'}: {status.guide?'✓':'—'}</li></ul>}
 {!status.available&&<p className="text-sm text-amber-800">{isId?'Belum tersedia: bank soal/kriteria rilis atau persyaratan akun belum terpenuhi.':'Unavailable: approved question bank, release configuration or account prerequisites are incomplete.'}</p>}
 <button onClick={()=>setConfirmStart(true)} disabled={!status.available} className="bg-[#2d0606] px-6 py-3 text-white disabled:opacity-40">{isId?'Mulai':'Start'}</button></>}
 </div>}
 </section></main></div>;
}
