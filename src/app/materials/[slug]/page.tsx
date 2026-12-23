import { Suspense } from 'react';
import {getChapterCatalog} from '@/lib/chapter-data';
import {createClient} from '@/lib/supabase/server';
import ModuleClient from './ModuleClient';
async function ModulePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  return <ModuleClient chapterLists={{id:getChapterCatalog(slug,'id'),en:getChapterCatalog(slug,'en')}} signedIn={!!user}/>;
}

export default function Page(props:{params:Promise<{slug:string}>}) { return <Suspense fallback={<div className="min-h-screen bg-[#faf7f2] p-8 text-sm text-[#7a1c1c]">Memuat materi…</div>}><ModulePage {...props} /></Suspense>; }
