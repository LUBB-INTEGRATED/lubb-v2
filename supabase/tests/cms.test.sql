-- Who can do what in the CMS. Run through run.sh.
\set QUIET on
create schema t;
grant usage on schema t to anon, authenticated, service_role;

-- Runs a statement as a role and user, and compares the outcome: 'ok', an error name, or a row count for selects.
create function t.try(p_role text, p_user uuid, p_sql text) returns text language plpgsql as $$
declare
  n bigint;
  r text;
begin
  perform set_config('request.jwt.claims', coalesce(json_build_object('sub', p_user)::text, ''), true);
  execute format('set local role %I', p_role);
  begin
    execute p_sql;
    get diagnostics n = row_count;
    r := case when p_sql ilike 'select * from public.%' and p_sql not like '%(%' then n::text else 'ok' end;
  exception when others then
    r := case when sqlerrm like 'permission denied%' then 'denied' else sqlerrm end;
  end;
  reset role;
  return r;
end $$;

create table t.results (n serial, name text, want text, got text);
create function t.is(p_name text, p_want text, p_got text) returns void language sql as $$ insert into t.results (name, want, got) values (p_name, p_want, p_got) $$;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'owner@test.example'),
  ('00000000-0000-0000-0000-00000000000b', 'editor@test.example'),
  ('00000000-0000-0000-0000-00000000000c', 'stranger@test.example'),
  ('00000000-0000-0000-0000-00000000000d', 'invited@test.example'),
  ('00000000-0000-0000-0000-00000000000e', 'owner2@test.example');
insert into public.cms_people (id, user_id, email, role, active) values
  ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000a', 'owner@test.example', 'owner', true),
  ('10000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000b', 'editor@test.example', 'editor', true),
  ('10000000-0000-0000-0000-00000000000d', '00000000-0000-0000-0000-00000000000d', 'invited@test.example', 'owner', false);
insert into public.leads (id, name, company, email, whatsapp, stage, service, description, lang) values
  ('20000000-0000-0000-0000-000000000001', 'Test Lead', 'Test Co', 'lead@test.example', '0500000000', 'x', 'web', '', 'en');

do $$
declare
  o uuid := '00000000-0000-0000-0000-00000000000a';
  e uuid := '00000000-0000-0000-0000-00000000000b';
  s uuid := '00000000-0000-0000-0000-00000000000c';
  i uuid := '00000000-0000-0000-0000-00000000000d';
  a text := 'authenticated';
  tbl text;
  who record;
  rev bigint;
begin
  -- Reading
  foreach tbl in array array['cms_people', 'cms_documents', 'cms_revisions', 'cms_media', 'lead_events', 'leads'] loop
    perform t.is('anon cannot read ' || tbl, 'denied', t.try('anon', null, 'select * from public.' || tbl));
    perform t.is('a stranger sees nothing in ' || tbl, '0', t.try(a, s, 'select * from public.' || tbl));
    perform t.is('someone not yet active sees nothing in ' || tbl, '0', t.try(a, i, 'select * from public.' || tbl));
  end loop;
  perform t.is('editor reads leads', '1', t.try(a, e, 'select * from public.leads'));

  -- Direct writes are closed to everyone, owner included
  perform t.is('no direct insert', 'denied', t.try(a, o, $q$insert into public.cms_documents (id, published) values ('home', '{}')$q$));
  perform t.is('no direct update of people', 'denied', t.try(a, e, $q$update public.cms_people set role = 'owner'$q$));
  perform t.is('no direct update of leads', 'denied', t.try(a, o, $q$update public.leads set status = 'won'$q$));
  perform t.is('no direct delete of leads', 'denied', t.try(a, o, 'delete from public.leads'));
  perform t.is('no direct media row', 'denied', t.try(a, e, $q$insert into public.cms_media (src, small, width, height) values ('a', 'b', 1, 1)$q$));

  -- Functions: outsiders
  for who in select * from (values ('anon', null::uuid, 'denied'), (a, s, 'not_allowed'), (a, i, 'not_allowed')) v (role, uid, want) loop
    perform t.is(who.role || ' cannot save', who.want, t.try(who.role, who.uid, $q$select public.cms_save_draft('home', '{}', 0)$q$));
    perform t.is(who.role || ' cannot publish', who.want, t.try(who.role, who.uid, $q$select public.cms_publish('home', 1)$q$));
    perform t.is(who.role || ' cannot restore', who.want, t.try(who.role, who.uid, $q$select public.cms_restore(1, 1)$q$));
    perform t.is(who.role || ' cannot add people', who.want, t.try(who.role, who.uid, $q$select public.cms_add_person('x@test.example', '', 'owner')$q$));
    perform t.is(who.role || ' cannot set a lead', who.want, t.try(who.role, who.uid, $q$select public.cms_set_lead_status('20000000-0000-0000-0000-000000000001', 'won')$q$));
    perform t.is(who.role || ' cannot delete a lead', who.want, t.try(who.role, who.uid, $q$select public.cms_delete_lead('20000000-0000-0000-0000-000000000001')$q$));
  end loop;
  perform t.is('helpers are not callable', 'denied', t.try(a, o, $q$select public.cms_open('home', 0)$q$));
  perform t.is('helpers are not callable 2', 'denied', t.try(a, o, $q$select public.cms_me()$q$));

  -- Editing and versions
  perform t.is('editor saves a first draft', 'ok', t.try(a, e, $q$select public.cms_save_draft('home', '{"en":{"a":1}}', 0)$q$));
  perform t.is('a second first save conflicts', 'version_conflict', t.try(a, o, $q$select public.cms_save_draft('home', '{"en":{"a":2}}', 0)$q$));
  perform t.is('an old version conflicts', 'version_conflict', t.try(a, o, $q$select public.cms_publish('home', 9)$q$));
  perform t.is('a draft is not published', '', (select coalesce(published::text, '') from public.cms_documents where id = 'home'));
  perform t.is('editor publishes', 'ok', t.try(a, e, $q$select public.cms_publish('home', 1)$q$));
  perform t.is('published', '{"en": {"a": 1}}|2', (select published::text || '|' || version || coalesce(draft::text, '') from public.cms_documents where id = 'home'));
  perform t.is('nothing left to publish', 'nothing_to_publish', t.try(a, e, $q$select public.cms_publish('home', 2)$q$));
  perform t.is('one entry in history, with its author', '1|10000000-0000-0000-0000-00000000000b', (select count(*) || '|' || max(created_by::text) from public.cms_revisions where document_id = 'home'));
  perform t.is('not an object', 'bad_data', t.try(a, e, $q$select public.cms_save_draft('home', '[1]', 2)$q$));
  perform t.is('discard', 'ok', t.try(a, e, $q$select public.cms_save_draft('home', '{"en":{"a":3}}', 2)$q$) );
  perform t.is('discard 2', 'ok', t.try(a, e, $q$select public.cms_discard_draft('home', 3)$q$));
  perform t.is('published text survives a discard', '{"en": {"a": 1}}|4', (select published::text || '|' || version || coalesce(draft::text, '') from public.cms_documents where id = 'home'));
  select id into rev from public.cms_revisions where document_id = 'home';
  perform t.is('restore makes a draft', 'ok', t.try(a, e, format('select public.cms_restore(%s, 4)', rev)));
  perform t.is('restored as a draft only', '{"en": {"a": 1}}', (select draft::text from public.cms_documents where id = 'home'));
  perform t.is('odd ids are refused', 'violates', (select case when t.try(a, e, $q$select public.cms_save_draft('../x', '{}', 0)$q$) like '%violates check%' then 'violates' else 'no' end));

  -- Owner-only documents
  perform t.is('editor cannot change prices', 'owner_only', t.try(a, e, $q$select public.cms_save_draft('market/en-nl', '{}', 0)$q$));
  perform t.is('editor cannot change contact numbers', 'owner_only', t.try(a, e, $q$select public.cms_save_draft('settings', '{}', 0)$q$));
  perform t.is('owner changes prices', 'ok', t.try(a, o, $q$select public.cms_save_draft('market/en-nl', '{"shared":{}}', 0)$q$));
  perform t.is('owner publishes prices', 'ok', t.try(a, o, $q$select public.cms_publish('market/en-nl', 1)$q$));
  select id into rev from public.cms_revisions where document_id = 'market/en-nl';
  perform t.is('editor cannot restore prices', 'owner_only', t.try(a, e, format('select public.cms_restore(%s, 2)', rev)));

  -- Deleting
  perform t.is('a page cannot be deleted', 'not_allowed', t.try(a, o, $q$select public.cms_delete_document('home', 5)$q$));
  perform t.is('add a case', 'ok', t.try(a, e, $q$select public.cms_save_draft('case/new-one', '{}', 0)$q$));
  perform t.is('delete a case', 'ok', t.try(a, e, $q$select public.cms_delete_document('case/new-one', 1)$q$));

  -- People
  perform t.is('editor cannot add people', 'owner_only', t.try(a, e, $q$select public.cms_add_person('x@test.example', '', 'owner')$q$));
  perform t.is('editor cannot promote themself', 'owner_only', t.try(a, e, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000b', 'owner', true)$q$));
  perform t.is('owner adds a person', 'ok', t.try(a, o, $q$select public.cms_add_person(' New@Test.example ', 'New', 'editor')$q$));
  perform t.is('stored tidy and without access', 'new@test.example|false', (select email || '|' || active from public.cms_people where name = 'New'));
  perform t.is('an owner may change an invitation', 'ok', t.try(a, o, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000d', 'editor', true)$q$));
  perform t.is('which does not switch access on', 'false', (select active::text from public.cms_people where email = 'invited@test.example'));
  perform t.is('the last owner stays', 'last_owner', t.try(a, o, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000a', 'editor', true)$q$));
  perform t.is('the last owner stays 2', 'last_owner', t.try(a, o, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000a', 'owner', false)$q$));
  perform t.is('owner removes the editor', 'ok', t.try(a, o, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000b', 'editor', false)$q$));
  perform t.is('access ends at once', '0', t.try(a, e, 'select * from public.leads'));
  perform t.is('and for functions', 'not_allowed', t.try(a, e, $q$select public.cms_save_draft('about', '{}', 0)$q$));
  update public.cms_people set active = true where email = 'editor@test.example';
  perform t.is('a removed person stays out even with a password set', 'not_allowed', t.try(a, e, $q$select public.cms_save_draft('about', '{}', 0)$q$));
  perform t.is('owner brings them back', 'ok', t.try(a, o, $q$select public.cms_update_person('10000000-0000-0000-0000-00000000000b', 'editor', true)$q$));

  -- Leads
  perform t.is('status', 'ok', t.try(a, e, $q$select public.cms_set_lead_status('20000000-0000-0000-0000-000000000001', 'contacted')$q$));
  perform t.is('unknown status is refused', 'violates', (select case when t.try(a, e, $q$select public.cms_set_lead_status('20000000-0000-0000-0000-000000000001', 'nope')$q$) like '%violates check%' then 'violates' else 'no' end));
  perform t.is('note', 'ok', t.try(a, e, $q$select public.cms_add_lead_note('20000000-0000-0000-0000-000000000001', 'Called')$q$));
  perform t.is('kept with the lead', 'contacted|2', (select l.status || '|' || (select count(*) from public.lead_events) from public.leads l));
  perform t.is('editor cannot delete a lead', 'owner_only', t.try(a, e, $q$select public.cms_delete_lead('20000000-0000-0000-0000-000000000001')$q$));
  perform t.is('owner deletes a lead', 'ok', t.try(a, o, $q$select public.cms_delete_lead('20000000-0000-0000-0000-000000000001')$q$));
  perform t.is('with its notes', '0', (select count(*)::text from public.lead_events));

  -- The server's key
  perform t.is('server reads content', '2', t.try('service_role', null, 'select * from public.cms_documents'));
  perform t.is('server cannot write content', 'denied', t.try('service_role', null, $q$update public.cms_documents set published = '{}'$q$));
  perform t.is('server records an upload', 'ok', t.try('service_role', null, $q$insert into public.cms_media (src, small, width, height) values ('a', 'b', 1, 1)$q$));
  perform t.is('server still stores leads', 'ok', t.try('service_role', null, $q$insert into public.leads (name, company, email, whatsapp, stage, service, description, lang) values ('Ann Bee', 'Co', 'a@test.example', '0500000000', 'x', 'web', '', 'ar')$q$));
end $$;

\pset format unaligned
\pset tuples_only on
select 'FAIL ' || name || ': wanted ' || want || ', got ' || coalesce(got, 'null') from t.results where got is distinct from want order by n;
select count(*) filter (where got = want) || ' passed, ' || count(*) filter (where got is distinct from want) || ' failed' from t.results;
do $$ begin if exists (select 1 from t.results where got is distinct from want) then raise exception 'database checks failed'; end if; end $$;
