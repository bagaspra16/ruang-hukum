begin;
create table public.rh_learning_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  item_id text not null check (item_id ~ '^(ls-[1-7]|(itl|cl|lc|lr|cp)-[1-4]|prep-0[12])$'),
  completed_at timestamptz not null default now(),
  primary key(user_id,item_id)
);
create table public.rh_premium_entitlements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  valid_until timestamptz not null
);
-- Only trusted content administrators can publish questions or enable assessments.
create table public.rh_assessments (
  id text primary key,
  chapter_id text,
  difficulty text check(difficulty in ('easy','medium','hard')),
  question_count integer check(question_count > 0 and question_count <= 200),
  duration_minutes integer check(duration_minutes > 0 and duration_minutes <= 240),
  passing_grade integer not null default 75 check(passing_grade between 1 and 100),
  enabled boolean not null default false
);
create table public.rh_assessment_questions (
  id uuid primary key default gen_random_uuid(),
  assessment_id text not null references public.rh_assessments(id),
  question_id text not null,
  question_en text not null,
  options_id jsonb not null check(jsonb_typeof(options_id) = 'object'),
  options_en jsonb not null check(jsonb_typeof(options_en) = 'object'),
  correct_key text not null check(correct_key in ('A','B','C','D')),
  source_reference text not null check(length(trim(source_reference))>0),
  approved boolean not null default false
);
create index rh_assessment_questions_scope on public.rh_assessment_questions(assessment_id,approved);
create table public.rh_assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  assessment_id text not null references public.rh_assessments(id),
  question_ids uuid[] not null,
  -- Frozen answer key and passing grade: never accessible from the client.
  answer_key jsonb not null,
  passing_grade integer not null,
  started_at timestamptz not null default now(),
  expires_at timestamptz,
  submitted_at timestamptz,
  score integer check(score between 0 and 100),
  passed boolean
);
create index rh_assessment_attempts_user on public.rh_assessment_attempts(user_id,assessment_id,submitted_at desc);
alter table public.rh_learning_progress enable row level security;
alter table public.rh_premium_entitlements enable row level security;
alter table public.rh_assessments enable row level security;
alter table public.rh_assessment_questions enable row level security;
alter table public.rh_assessment_attempts enable row level security;
revoke all on public.rh_learning_progress,public.rh_premium_entitlements,public.rh_assessments,public.rh_assessment_questions,public.rh_assessment_attempts from public,anon,authenticated;
grant select,delete on public.rh_learning_progress to authenticated;
grant insert(item_id) on public.rh_learning_progress to authenticated;
create policy rh_progress_select on public.rh_learning_progress for select to authenticated using(user_id=(select auth.uid()));
create policy rh_progress_insert on public.rh_learning_progress for insert to authenticated with check(user_id=(select auth.uid()));
create policy rh_progress_delete on public.rh_learning_progress for delete to authenticated using(user_id=(select auth.uid()));

insert into public.rh_assessments(id,chapter_id,difficulty,question_count,enabled)
select c||':'||d,c,d,n,true from
  (select 'ls-'||i c from generate_series(1,7) i union all
   select p||'-'||i from unnest(array['itl','cl','lc','lr','cp']) p cross join generate_series(1,4) i) chapters
cross join (values ('easy',20),('medium',35),('hard',50)) as levels(d,n);
-- The official Try Out configuration is not agreed yet. Keep it disabled until approved.
insert into public.rh_assessments(id) values ('tryout-01'),('tryout-02');

create function public.rh_learning_state() returns jsonb language sql security definer set search_path='' stable as $$
select jsonb_build_object(
  'completed',coalesce((select jsonb_agg(item_id) from public.rh_learning_progress where user_id=auth.uid()),'[]'::jsonb),
  'premium',exists(select 1 from public.rh_premium_entitlements where user_id=auth.uid() and valid_until>now()),
  'attempts',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'assessment_id',a.assessment_id,'score',a.score,'passed',a.passed,'submitted_at',a.submitted_at) order by a.submitted_at desc) from public.rh_assessment_attempts a where a.user_id=auth.uid() and a.submitted_at is not null),'[]'::jsonb)
) where auth.uid() is not null
$$;

create function public.rh_assessment_status(p_id text) returns jsonb language plpgsql security definer set search_path='' stable as $$
declare cfg public.rh_assessments%rowtype; uid uuid:=auth.uid(); bank_count integer; ch text; completed integer:=0; attempted integer:=0; guide boolean:=false; premium boolean:=false; eligible boolean:=false;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  select * into cfg from public.rh_assessments where id=p_id;
  if not found then raise exception 'Unknown assessment'; end if;
  select count(*) into bank_count from public.rh_assessment_questions where assessment_id=p_id and approved;
  premium:=exists(select 1 from public.rh_premium_entitlements where user_id=uid and valid_until>now());
  if p_id in ('tryout-01','tryout-02') then
    foreach ch in array (case p_id when 'tryout-01' then array['ls-1','ls-2','ls-3'] else array['ls-4','ls-5','ls-6'] end) loop
      if exists(select 1 from public.rh_learning_progress where user_id=uid and item_id=ch) then completed:=completed+1; end if;
      if exists(select 1 from public.rh_assessment_attempts a join public.rh_assessments s on s.id=a.assessment_id where a.user_id=uid and s.chapter_id=ch and a.submitted_at is not null) then attempted:=attempted+1; end if;
    end loop;
    guide:=exists(select 1 from public.rh_learning_progress where user_id=uid and item_id=case p_id when 'tryout-01' then 'prep-01' else 'prep-02' end);
    eligible:=premium and completed=3 and attempted=3 and guide;
  else eligible:=true;
  end if;
  return jsonb_build_object('id',p_id,'required',cfg.question_count,'approved',bank_count,'duration',cfg.duration_minutes,'passing_grade',cfg.passing_grade,'premium',premium,'completed',completed,'attempted',attempted,'guide',guide,
    'available',cfg.enabled and cfg.question_count is not null and bank_count>=cfg.question_count and eligible and (cfg.chapter_id is not null or cfg.duration_minutes is not null));
end;
$$;

create function public.rh_start_assessment(p_id text,p_lang text) returns jsonb language plpgsql security definer set search_path='' as $$
declare cfg public.rh_assessments%rowtype; uid uuid:=auth.uid(); v_status jsonb; ids uuid[]; v_answers jsonb; v_questions jsonb; attempt_id uuid; deadline timestamptz;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_lang not in ('id','en') then raise exception 'Invalid language'; end if;
  v_status:=public.rh_assessment_status(p_id);
  if not coalesce((v_status->>'available')::boolean,false) then raise exception 'Assessment not available'; end if;
  select * into cfg from public.rh_assessments where id=p_id;
  select array_agg(q.id order by q.id),jsonb_object_agg(q.id::text,q.correct_key),
    jsonb_agg(jsonb_build_object('id',q.id,'question',case p_lang when 'id' then q.question_id else q.question_en end,'options',case p_lang when 'id' then q.options_id else q.options_en end) order by q.id)
  into ids,v_answers,v_questions from (select * from public.rh_assessment_questions where assessment_id=p_id and approved order by random() limit cfg.question_count) q;
  if coalesce(cardinality(ids),0)<>cfg.question_count then raise exception 'Incomplete bank'; end if;
  deadline:=case when cfg.duration_minutes is not null then now()+make_interval(mins=>cfg.duration_minutes) else null end;
  insert into public.rh_assessment_attempts(user_id,assessment_id,question_ids,answer_key,passing_grade,expires_at) values(uid,p_id,ids,v_answers,cfg.passing_grade,deadline) returning id into attempt_id;
  return jsonb_build_object('id',attempt_id,'expires_at',deadline,'questions',v_questions);
end;
$$;

create function public.rh_submit_assessment(p_attempt uuid,p_answers jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.rh_assessment_attempts%rowtype; uid uuid:=auth.uid(); correct integer; total integer; result integer;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  select * into a from public.rh_assessment_attempts where id=p_attempt and user_id=uid for update;
  if not found then raise exception 'Attempt not found'; end if;
  if a.submitted_at is not null then return jsonb_build_object('score',a.score,'passed',a.passed); end if;
  if jsonb_typeof(p_answers) is distinct from 'object' then raise exception 'Invalid answers'; end if;
  if a.expires_at is not null and now()>a.expires_at then raise exception 'Attempt expired'; end if;
  if exists(select 1 from jsonb_each_text(p_answers) e where not (e.key=any(array(select unnest(a.question_ids)::text))) or e.value not in ('A','B','C','D')) then raise exception 'Invalid answer selection'; end if;
  total:=cardinality(a.question_ids);
  if not (a.assessment_id in ('tryout-01','tryout-02')) and (select count(*) from jsonb_object_keys(p_answers))<>total then raise exception 'Complete every question'; end if;
  select count(*) into correct from jsonb_each_text(a.answer_key) e where p_answers->>e.key=e.value;
  result:=round(100.0*correct/total);
  update public.rh_assessment_attempts set submitted_at=now(),score=result,passed=result>=a.passing_grade where id=a.id;
  return jsonb_build_object('score',result,'passed',result>=a.passing_grade,'correct',correct,'total',total);
end;
$$;
revoke all on function public.rh_learning_state(),public.rh_assessment_status(text),public.rh_start_assessment(text,text),public.rh_submit_assessment(uuid,jsonb) from public,anon,authenticated;
grant execute on function public.rh_learning_state(),public.rh_assessment_status(text),public.rh_start_assessment(text,text),public.rh_submit_assessment(uuid,jsonb) to authenticated;
commit;
