import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { getLocalizedChapters } from '@/lib/chapter-data';
import { createClient } from '@/lib/supabase/server';
import ChapterClient from './ChapterClient';

async function ChapterPage({ params }: { params: Promise<{slug:string;id:string}> }) {
  const {slug,id} = await params;
  const idChapters = getLocalizedChapters(slug,'id');
  const chapter = idChapters.find(c=>c.id===id);
  if (!chapter) notFound();
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if (chapter.chapter_number > 1 && !user) redirect('/login?next='+encodeURIComponent('/materials/'+slug+'/chapter/'+id));
  const visible = (lang: 'id'|'en') => getLocalizedChapters(slug,lang).map(c =>
    c.id===id ? c : {...c, content_body:'',video_url:''});
  return <ChapterClient signedIn={!!user} chapterLists={{id:visible('id'),en:visible('en')}} />;
}

export default function Page(props:{params:Promise<{slug:string;id:string}>}) { return <Suspense fallback={<div className="min-h-screen bg-[#faf7f2] p-8 text-sm text-[#7a1c1c]">Memuat materi…</div>}><ChapterPage {...props} /></Suspense>; }
