'use client';
import { useEffect,useState,useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type LearningAttempt={id:string;assessment_id:string;score:number;passed:boolean;submitted_at:string};
export type LearningState={completed:string[];premium:boolean;attempts:LearningAttempt[]};
const EMPTY:LearningState={completed:[],premium:false,attempts:[]};
export async function getLearningState():Promise<LearningState>{
  const supabase=createClient();
  const {data,error}=await supabase.rpc('rh_learning_state');
  if(error||!data)throw new Error(error?.message||'Sign in required');
  return data as LearningState;
}
export async function setLearningComplete(id:string,completed:boolean){
  const supabase=createClient();
  const {error}=completed
    ? await supabase.from('rh_learning_progress').insert({item_id:id})
    : await supabase.from('rh_learning_progress').delete().eq('item_id',id);
  if(error&&error.code!=='23505')throw new Error(error.message);
}
export function useLearningState(enabled=true){
  const [state,setState]=useState<LearningState>(EMPTY);
  const [loading,setLoading]=useState(enabled);
  const [error,setError]=useState(false);
  const refresh=useCallback(async()=>{
    if(!enabled){setState(EMPTY);setLoading(false);return;}
    setLoading(true);setError(false);
    try{setState(await getLearningState());}catch{setState(EMPTY);setError(true);}finally{setLoading(false);}
  },[enabled]);
  useEffect(()=>{void refresh();},[refresh]);
  return {state,loading,error,refresh};
}
