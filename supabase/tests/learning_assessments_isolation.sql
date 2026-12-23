-- Run against disposable local DB with Supabase auth roles available.
begin;
insert into auth.users(id) values ('10000000-0000-0000-0000-000000000001'),('10000000-0000-0000-0000-000000000002');
insert into public.rh_premium_entitlements values('10000000-0000-0000-0000-000000000001',now()+interval '1 day');
-- Synthetic fixtures only: never publish these in the real bank.
insert into public.rh_assessment_questions(assessment_id,question_id,question_en,options_id,options_en,correct_key,source_reference,approved)
select chapter||':easy','Fixture '||i,'Fixture '||i,'{"A":"A","B":"B","C":"C","D":"D"}','{"A":"A","B":"B","C":"C","D":"D"}','A','synthetic test only',true
from unnest(array['ls-1','ls-2','ls-3']) chapter cross join generate_series(1,20) i;
update public.rh_assessments set enabled=true,question_count=4,duration_minutes=30 where id='tryout-01';
insert into public.rh_assessment_questions(assessment_id,question_id,question_en,options_id,options_en,correct_key,source_reference,approved)
select 'tryout-01','Fixture '||i,'Fixture '||i,'{"A":"A","B":"B","C":"C","D":"D"}','{"A":"A","B":"B","C":"C","D":"D"}','A','synthetic test only',true from generate_series(1,4) i;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000001',true);
do $$
declare attempt jsonb; answers jsonb; result jsonb; ch text; a uuid; 
begin
 if (public.rh_assessment_status('tryout-01')->>'available')::boolean then raise exception 'tryout unlocked prematurely';end if;
 if (public.rh_assessment_status('ls-1:medium')->>'available')::boolean then raise exception 'incomplete bank enabled';end if;
 foreach ch in array array['ls-1','ls-2','ls-3'] loop
   insert into public.rh_learning_progress(item_id) values(ch);
   attempt:=public.rh_start_assessment(ch||':easy','id');
   if jsonb_array_length(attempt->'questions')<>20 then raise exception 'wrong question count';end if;
   if (attempt->'questions'->0)?'correct_key' then raise exception 'answer leaked';end if;
   select jsonb_object_agg(q->>'id','B') into answers from jsonb_array_elements(attempt->'questions') q;
   result:=public.rh_submit_assessment((attempt->>'id')::uuid,answers);
   if (result->>'score')::int<>0 or (result->>'passed')::bool then raise exception 'wrong grade';end if;
 end loop;
 insert into public.rh_learning_progress(item_id) values('prep-01');
 if not (public.rh_assessment_status('tryout-01')->>'available')::boolean then raise exception 'failed quizzes should still count';end if;
 attempt:=public.rh_start_assessment('tryout-01','en');a:=(attempt->>'id')::uuid;
 select jsonb_object_agg(q->>'id','A') into answers from jsonb_array_elements(attempt->'questions') q;
 result:=public.rh_submit_assessment(a,answers);
 if (result->>'score')::int<>100 or not (result->>'passed')::bool then raise exception 'wrong score';end if;
 result:=public.rh_submit_assessment(a,'{}');
 if (result->>'score')::int<>100 then raise exception 'replay altered score';end if;
 perform set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000002',true);
 if jsonb_array_length(public.rh_learning_state()->'completed')<>0 then raise exception 'progress leaked';end if;
 if (public.rh_assessment_status('tryout-01')->>'available')::boolean then raise exception 'premium bypass';end if;
 begin perform public.rh_submit_assessment(a,'{}');raise exception 'cross-user access succeeded';exception when others then if sqlerrm<>'Attempt not found' then raise;end if;end;
 begin perform count(*) from public.rh_assessment_questions;raise exception 'answer table exposed';exception when insufficient_privilege then null;end;
 begin perform count(*) from public.rh_assessment_attempts;raise exception 'attempt table exposed';exception when insufficient_privilege then null;end;
end$$;
reset role;
rollback;
