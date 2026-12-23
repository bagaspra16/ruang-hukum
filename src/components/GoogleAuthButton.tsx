'use client';

import Image from 'next/image';
import {useState} from 'react';
import {createClient} from '@/lib/supabase/client';
import {safeNext} from '@/lib/auth-next';

export default function GoogleAuthButton({lang,next,disabled=false,onError,onPending}:{lang:'id'|'en';next:string;disabled?:boolean;onError:(message:string)=>void;onPending?:(pending:boolean)=>void}){
 const [pending,setPending]=useState(false);
 const isId=lang==='id';
 const signIn=async()=>{
  if(pending||disabled)return;
  setPending(true);onPending?.(true);onError('');
  try{
   const redirectTo=window.location.origin+'/auth/callback?next='+encodeURIComponent(safeNext(next));
   const {error}=await createClient().auth.signInWithOAuth({provider:'google',options:{redirectTo}});
   if(error)throw error;
  }catch{
   onError(isId?'Tidak dapat membuka Google. Coba lagi atau gunakan email.':'Could not open Google sign-in. Try again or continue with email.');
   setPending(false);onPending?.(false);
  }
 };
 return <button type="button" onClick={signIn} disabled={disabled||pending} aria-busy={pending}
 className="relative w-full min-h-11 rounded-full border border-[#747775] bg-white text-[#1f1f1f] px-3 py-2.5 flex items-center justify-center gap-2.5 text-sm font-medium leading-5 transition-colors hover:bg-[#f8f9fa] active:bg-[#eef1f3] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1a73e8] disabled:cursor-wait disabled:opacity-60"
 style={{fontFamily:'Google Sans, Arial, sans-serif'}}>
  <Image src="/google-g.png" alt="" width={20} height={20} className="shrink-0 object-contain" aria-hidden="true"/>
  <span>{pending?(isId?'Membuka Google…':'Opening Google…'):(isId?'Lanjutkan dengan Google':'Continue with Google')}</span>
 </button>;
}
