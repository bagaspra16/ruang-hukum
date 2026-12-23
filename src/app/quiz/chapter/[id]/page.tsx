import RouteLoading from '@/components/RouteLoading';
import AssessmentPanel from '@/components/AssessmentPanel';
import {notFound} from 'next/navigation';
import {Suspense} from 'react';
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!/^(ls-[1-7]|(itl|cl|lc|lr|cp)-[1-4])$/.test(id))notFound();
 return <AssessmentPanel id={id}/>;
}
export default function Page(props:{params:Promise<{id:string}>}){return <Suspense fallback={<RouteLoading/>}><Content {...props}/></Suspense>}
