'use client';
import Navbar from '@/components/Navbar';
import BrandLogo from '@/components/BrandLogo';
import {Suspense} from 'react';
import {useLanguage} from '@/lib/LanguageContext';

export default function RouteLoading({material=false}:{material?:boolean}){
 const {lang}=useLanguage();
 const id=lang==='id';
 return <div className="rh-loading-shell">
   <Suspense fallback={<header className="rh-stable-nav bg-[var(--oxblood-deep)] border-b border-white/10"><div className="h-16 px-4 sm:px-8 lg:px-10 xl:px-16 flex items-center"><BrandLogo href="/" size="md"/></div></header>}><Navbar/></Suspense>
   <main className="rh-loading-main" role="status" aria-live="polite" aria-busy="true">
     <div className="rh-loading-indicator"><span className="rh-loading-line"/><span>{material?(id?'Menyiapkan materi':'Preparing materials'):(id?'Memuat halaman':'Loading page')}</span></div>
     <div className="rh-loading-title" aria-hidden="true"/>
     <div className="rh-loading-copy" aria-hidden="true"/>
     <div aria-hidden="true" className="rh-loading-content">
       {[0,1,2].map(i=><div key={i} className="rh-loading-row"><span/><div><i/><i/></div></div>)}
     </div>
   </main>
 </div>;
}
