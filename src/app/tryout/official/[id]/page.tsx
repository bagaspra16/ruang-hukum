import RouteLoading from '@/components/RouteLoading';
import AssessmentPanel from '@/components/AssessmentPanel';
import {notFound} from 'next/navigation';
import {Suspense} from 'react';
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!['tryout-01','tryout-02'].includes(id))notFound();
 return <AssessmentPanel id={id} official/>;
}
export default function Page(props:{params:Promise<{id:string}>}){return <Suspense fallback={<RouteLoading/>}><Content {...props}/></Suspense>}
