begin;

create table public.lex_threads (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  updated_at timestamptz not null default now()
);

create table public.lex_messages (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  thread_id uuid not null references public.lex_threads(id) on delete cascade,
  sequence bigint generated always as identity,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 100000),
  partial boolean not null default false,
  created_at timestamptz not null default now()
);

create index lex_threads_user_activity on public.lex_threads (user_id, updated_at desc, id desc);
create index lex_messages_thread_sequence on public.lex_messages (thread_id, sequence);

alter table public.lex_threads enable row level security;
alter table public.lex_messages enable row level security;

revoke all on public.lex_threads, public.lex_messages from public, anon, authenticated;
grant select, delete on public.lex_threads to authenticated;
grant insert (id, user_id, title), update (title, updated_at) on public.lex_threads to authenticated;
grant select on public.lex_messages to authenticated;
grant insert (id, user_id, thread_id, role, content, partial) on public.lex_messages to authenticated;

create policy lex_threads_read_owned on public.lex_threads
  for select to authenticated using ((select auth.uid()) = user_id);
create policy lex_threads_create_owned on public.lex_threads
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy lex_threads_update_owned on public.lex_threads
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy lex_threads_delete_owned on public.lex_threads
  for delete to authenticated using ((select auth.uid()) = user_id);
create policy lex_messages_read_owned on public.lex_messages
  for select to authenticated using (
    user_id = (select auth.uid()) and
    exists (select 1 from public.lex_threads t where t.id = thread_id and t.user_id = (select auth.uid()))
  );
create policy lex_messages_create_owned on public.lex_messages
  for insert to authenticated with check (
    user_id = (select auth.uid()) and
    exists (select 1 from public.lex_threads t where t.id = thread_id and t.user_id = (select auth.uid()))
  );

-- SECURITY INVOKER: this uses the same caller and owner policies as the insert.
create function public.lex_touch_thread() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  update public.lex_threads set updated_at = greatest(updated_at, new.created_at) where id = new.thread_id;
  return new;
end;
$$;
revoke all on function public.lex_touch_thread() from public, anon, authenticated;
create trigger lex_touch_thread_after_insert
  after insert on public.lex_messages for each row execute function public.lex_touch_thread();

commit;
