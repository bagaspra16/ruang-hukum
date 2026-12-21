-- Run only in a disposable database with the migration installed.
begin;

insert into auth.users (id) values
  ('11111111-1111-4111-8111-111111111111'),
  ('22222222-2222-4222-8222-222222222222');

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
insert into public.lex_threads (id, user_id, title) values (
  'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'Private A'
) on conflict (id) do nothing;
insert into public.lex_messages (id, thread_id, user_id, role, content) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa1', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'user', 'Question'),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa2', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'assistant', 'Answer')
on conflict (id) do nothing;
-- Replayed writes must not duplicate messages.
insert into public.lex_messages (id, thread_id, user_id, role, content) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa2', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', 'assistant', 'Answer')
on conflict (id) do nothing;
do $$
begin
  if (select count(*) from public.lex_threads) <> 1 or (select count(*) from public.lex_messages) <> 2 then
    raise exception 'Owner cannot read expected thread and ordered messages';
  end if;
  if (select array_agg(role order by sequence) from public.lex_messages) <> array['user','assistant'] then
    raise exception 'History lost message order';
  end if;
end $$;

select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
do $$
begin
  if exists (select 1 from public.lex_threads) or exists (select 1 from public.lex_messages) then
    raise exception 'History must be private to the owner';
  end if;
  delete from public.lex_threads where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if found then raise exception 'Another account deleted a private conversation'; end if;
  begin
    insert into public.lex_messages (id, thread_id, user_id, role, content) values (
      'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb1', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
      '22222222-2222-4222-8222-222222222222', 'user', 'Cross-account write'
    );
    raise exception 'Another account wrote to the conversation';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.lex_threads (id, user_id, title) values (
      'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb2', '11111111-1111-4111-8111-111111111111', 'Stale session'
    );
    raise exception 'An in-flight write used the wrong account';
  exception when insufficient_privilege then null;
  end;
end $$;

set local role anon;
do $$
begin
  begin
    perform 1 from public.lex_threads;
    raise exception 'Anonymous access should be denied';
  exception when insufficient_privilege then null;
  end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
delete from public.lex_threads where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' returning id;
reset role;
do $$
begin
  if exists (select 1 from public.lex_messages) then raise exception 'Delete must cascade'; end if;
end $$;
rollback;
