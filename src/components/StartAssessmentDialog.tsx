'use client';

import {useEffect,useRef} from 'react';

type Props={
 open:boolean;
 lang:'id'|'en';
 title:string;
 questionCount:number;
 passingGrade:number;
 duration?:number|null;
 onCancel:()=>void;
 onConfirm:()=>void;
};

export default function StartAssessmentDialog({open,lang,title,questionCount,passingGrade,duration,onCancel,onConfirm}:Props){
 const dialog=useRef<HTMLDialogElement>(null);
 const isId=lang==='id';
 useEffect(()=>{
   const el=dialog.current;
   if(!el)return;
   if(open&&!el.open)el.showModal();
   if(!open&&el.open)el.close();
 },[open]);
 return <dialog ref={dialog} className="rh-start-dialog" aria-labelledby="rh-start-title" onCancel={event=>{event.preventDefault();onCancel();}} onClick={event=>{if(event.target===event.currentTarget)onCancel();}}>
   <div className="p-6 sm:p-7">
     <p className="text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">{isId?'Konfirmasi penilaian':'Confirm assessment'}</p>
     <h2 id="rh-start-title" className="mt-2 text-2xl font-serif font-semibold text-[var(--oxblood)]">{isId?'Siap untuk mulai?':'Ready to begin?'}</h2>
     <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{isId?'Periksa kembali pilihanmu sebelum memulai.':'Review your selection before starting.'}</p>
     <dl className="my-5 border-y border-[var(--border-hairline)] divide-y divide-[var(--border-subtle)] text-sm">
       <div className="flex justify-between gap-4 py-3"><dt className="text-[var(--ink-muted)]">{isId?'Materi':'Assessment'}</dt><dd className="text-right font-semibold text-[var(--ink)]">{title}</dd></div>
       <div className="flex justify-between gap-4 py-3"><dt className="text-[var(--ink-muted)]">{isId?'Jumlah soal':'Questions'}</dt><dd className="font-semibold">{questionCount}</dd></div>
       <div className="flex justify-between gap-4 py-3"><dt className="text-[var(--ink-muted)]">{isId?'Nilai lulus':'Passing grade'}</dt><dd className="font-semibold">{passingGrade}%</dd></div>
       {duration!=null&&<div className="flex justify-between gap-4 py-3"><dt className="text-[var(--ink-muted)]">{isId?'Durasi':'Duration'}</dt><dd className="font-semibold">{duration} {isId?'menit':'min'}</dd></div>}
     </dl>
     <div className="flex justify-end gap-3">
       <button autoFocus type="button" onClick={onCancel} className="px-4 py-2.5 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--ivory)] rounded">{isId?'Batal':'Cancel'}</button>
       <button type="button" onClick={onConfirm} className="bg-[var(--oxblood)] text-white px-5 py-2.5 rounded text-sm font-semibold hover:bg-[var(--burgundy)]">{isId?'Mulai sekarang':'Start now'}</button>
     </div>
   </div>
 </dialog>;
}
