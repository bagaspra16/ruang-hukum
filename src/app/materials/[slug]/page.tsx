import {connection} from 'next/server';
import RouteLoading from '@/components/RouteLoading';
import { Suspense } from 'react';
import {getChapterCatalog} from '@/lib/chapter-data';
import {createClient} from '@/lib/supabase/server';
import ModuleClient from './ModuleClient';
async function ModulePage({params}:{params:Promise<{slug:string}>}){
  await connection();
  const {slug}=await params;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  return <ModuleClient chapterLists={{id:getChapterCatalog(slug,'id'),en:getChapterCatalog(slug,'en')}} signedIn={!!user}/>;
}

export default function Page(props:{params:Promise<{slug:string}>}) { return <Suspense fallback={<RouteLoading material/>}><ModulePage {...props} /></Suspense>; }
