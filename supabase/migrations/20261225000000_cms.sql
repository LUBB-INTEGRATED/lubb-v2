-- The LUBB CMS (apps/admin): content drafts and publishing, history, the people who may edit, lead tracking, images.
--
-- How content works: every page's text lives in the code (lib/site/content) and is the default. A row here holds only
-- what someone changed, so an empty table is the site exactly as it is in the code, and clearing an edit brings the
-- original text back. lib/cms/build.ts merges the two.
--
-- Who can do what: signed-in people listed in cms_people read through row level security. Nobody writes to these
-- tables directly. Every change goes through a function below, which checks the person's role, refuses to overwrite a
-- newer version, and records history in the same transaction. The public keys (anon) can reach nothing here.

-- ---------------------------------------------------------------- people

create table public.cms_people (
  id          uuid primary key default gen_random_uuid(),
  -- Null until the person first asks for a sign-in link. Set by the server, never from the browser.
  user_id     uuid unique references auth.users (id) on delete set null,
  email       text not null unique check (email = lower(email) and char_length(email) <= 200 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  name        text not null default '' check (char_length(name) <= 120),
  -- owner: everything, including people, markets, prices and contact numbers. editor: page text, case studies, images and leads.
  role        text not null check (role in ('owner', 'editor')),
  -- True once the person has set a password from the emailed link.
  active      boolean not null default false,
  -- Set when an owner takes access away. A removed person gets no sign-in link, so only an owner can bring them back.
  removed_at  timestamptz,
  -- When the last sign-in link was emailed, so links cannot be requested over and over.
  link_sent_at timestamptz,
  created_at  timestamptz not null default now()
);
comment on table public.cms_people is 'Who may use the admin. An account in auth.users alone gives no access.';

-- The signed-in person's role, or null. Checks the account id, never the email in the token: an email can be claimed
-- by whoever signs up with it first.
create function public.cms_role() returns text
language sql stable security definer set search_path = '' as $$
  select p.role from public.cms_people p where p.user_id = (select auth.uid()) and p.active and p.removed_at is null
$$;

create function public.cms_me() returns uuid
language sql stable security definer set search_path = '' as $$
  select p.id from public.cms_people p where p.user_id = (select auth.uid()) and p.active and p.removed_at is null
$$;

-- Stops the caller unless they hold a role (or the owner role).
create function public.cms_require(p_owner boolean default false) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare
  r text := public.cms_role();
begin
  if r is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if p_owner and r <> 'owner' then
    raise exception 'owner_only' using errcode = '42501';
  end if;
  return public.cms_me();
end
$$;

-- ---------------------------------------------------------------- documents and history

create table public.cms_documents (
  -- 'service/web', 'case/velo', 'market/en-nl', 'home' (lib/cms/docs.ts lists them)
  id            text primary key check (id ~ '^[a-z0-9-]+(/[a-z0-9-]+)?$' and char_length(id) <= 80),
  -- Unpublished changes; null when there are none.
  draft         jsonb,
  -- What the site shows on top of the text in the code; null when nothing was ever published.
  published     jsonb,
  -- Goes up with every change. A save must name the version it started from.
  version       integer not null default 1,
  updated_at    timestamptz not null default now(),
  updated_by    uuid references public.cms_people (id) on delete set null,
  published_at  timestamptz,
  published_by  uuid references public.cms_people (id) on delete set null
);

create table public.cms_revisions (
  id           bigint generated always as identity primary key,
  document_id  text not null,
  -- What the site showed from this moment on.
  data         jsonb not null,
  created_at   timestamptz not null default now(),
  created_by   uuid references public.cms_people (id) on delete set null
);
create index cms_revisions_document_idx on public.cms_revisions (document_id, id desc);

-- Checks the person and the document, locks its row and confirms the version. Returns the person's id.
create function public.cms_open(p_id text, p_version integer) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_require(p_id like 'market/%' or p_id = 'settings');
  have integer;
begin
  select d.version into have from public.cms_documents d where d.id = p_id for update;
  if coalesce(have, 0) <> coalesce(p_version, 0) then
    raise exception 'version_conflict' using errcode = 'P0001', hint = 'Someone else changed this since you opened it.';
  end if;
  return me;
end
$$;

create function public.cms_save_draft(p_id text, p_data jsonb, p_version integer) returns public.cms_documents
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_open(p_id, p_version);
  doc public.cms_documents;
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) > 1000000 then
    raise exception 'bad_data' using errcode = '22023';
  end if;
  insert into public.cms_documents as d (id, draft, updated_by) values (p_id, p_data, me)
  on conflict (id) do update set draft = excluded.draft, version = d.version + 1, updated_at = now(), updated_by = me
    -- Two first saves at once: the second finds a row its version 0 did not expect.
    where d.version = p_version
  returning * into doc;
  if doc.id is null then
    raise exception 'version_conflict' using errcode = 'P0001', hint = 'Someone else changed this since you opened it.';
  end if;
  return doc;
end
$$;

create function public.cms_publish(p_id text, p_version integer) returns public.cms_documents
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_open(p_id, p_version);
  doc public.cms_documents;
begin
  update public.cms_documents d
     set published = d.draft, draft = null, version = d.version + 1, updated_at = now(), updated_by = me, published_at = now(), published_by = me
   where d.id = p_id and d.draft is not null
  returning * into doc;
  if doc.id is null then
    raise exception 'nothing_to_publish' using errcode = 'P0001';
  end if;
  insert into public.cms_revisions (document_id, data, created_by) values (p_id, doc.published, me);
  return doc;
end
$$;

-- Throws away unpublished changes; the published text stays.
create function public.cms_discard_draft(p_id text, p_version integer) returns public.cms_documents
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_open(p_id, p_version);
  doc public.cms_documents;
begin
  update public.cms_documents d set draft = null, version = d.version + 1, updated_at = now(), updated_by = me
   where d.id = p_id returning * into doc;
  return doc;
end
$$;

-- Brings an earlier version back as a draft, so it can be checked before it goes live.
create function public.cms_restore(p_revision bigint, p_version integer) returns public.cms_documents
language plpgsql security definer set search_path = '' as $$
declare
  rev public.cms_revisions;
begin
  perform public.cms_require();
  select * into rev from public.cms_revisions r where r.id = p_revision;
  if rev.id is null then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  return public.cms_save_draft(rev.document_id, rev.data, p_version);
end
$$;

-- ---------------------------------------------------------------- people management (owners)

create function public.cms_add_person(p_email text, p_name text, p_role text) returns public.cms_people
language plpgsql security definer set search_path = '' as $$
declare
  person public.cms_people;
begin
  perform public.cms_require(true);
  insert into public.cms_people (email, name, role) values (lower(trim(p_email)), trim(coalesce(p_name, '')), p_role) returning * into person;
  return person;
end
$$;

-- p_access false takes access away at once. True gives it back: the person signs in through a new link.
create function public.cms_update_person(p_id uuid, p_role text, p_access boolean) returns public.cms_people
language plpgsql security definer set search_path = '' as $$
declare
  person public.cms_people;
begin
  perform public.cms_require(true);
  -- One change to the owners at a time, so two owners cannot remove each other in the same moment.
  perform pg_advisory_xact_lock(hashtext('cms_people_owners'));
  select * into person from public.cms_people p where p.id = p_id;
  if person.id is null then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  update public.cms_people p
     set role = p_role,
         active = p.active and p_access,
         removed_at = case when p_access then null else coalesce(p.removed_at, now()) end
   where p.id = p_id returning * into person;
  if not exists (select 1 from public.cms_people p where p.role = 'owner' and p.active and p.removed_at is null) then
    raise exception 'last_owner' using errcode = 'P0001';
  end if;
  return person;
end
$$;

-- ---------------------------------------------------------------- leads

create table public.lead_events (
  id          bigint generated always as identity primary key,
  lead_id     uuid not null references public.leads (id) on delete cascade,
  kind        text not null check (kind in ('note', 'status')),
  body        text not null check (char_length(body) between 1 and 4000),
  created_at  timestamptz not null default now(),
  created_by  uuid references public.cms_people (id) on delete set null
);
create index lead_events_lead_idx on public.lead_events (lead_id, id desc);

create function public.cms_set_lead_status(p_lead uuid, p_status text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_require();
begin
  update public.leads l set status = p_status where l.id = p_lead and l.status <> p_status;
  if found then
    insert into public.lead_events (lead_id, kind, body, created_by) values (p_lead, 'status', p_status, me);
  end if;
end
$$;

create function public.cms_add_lead_note(p_lead uuid, p_body text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.cms_require();
begin
  insert into public.lead_events (lead_id, kind, body, created_by) values (p_lead, 'note', trim(p_body), me);
end
$$;

-- ---------------------------------------------------------------- images

create table public.cms_media (
  id          uuid primary key default gen_random_uuid(),
  -- The full-size file and an 800px copy, both WebP, in the public 'site' bucket.
  src         text not null unique check (char_length(src) <= 400),
  small       text not null check (char_length(small) <= 400),
  name        text not null default '' check (char_length(name) <= 200),
  width       integer not null check (width between 1 and 4000),
  height      integer not null check (height between 1 and 4000),
  created_at  timestamptz not null default now(),
  created_by  uuid references public.cms_people (id) on delete set null
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site', 'site', true, 5242880, array['image/webp'])
on conflict (id) do nothing;

-- ---------------------------------------------------------------- access

alter table public.cms_people enable row level security;
alter table public.cms_documents enable row level security;
alter table public.cms_revisions enable row level security;
alter table public.lead_events enable row level security;
alter table public.cms_media enable row level security;

revoke all on public.cms_people, public.cms_documents, public.cms_revisions, public.lead_events, public.cms_media from anon, authenticated, service_role;
grant usage on schema public to authenticated, service_role;
grant select on public.cms_people, public.cms_documents, public.cms_revisions, public.lead_events, public.cms_media, public.leads to authenticated;

create policy "cms people read" on public.cms_people for select to authenticated using ((select public.cms_role()) is not null);
create policy "cms people read" on public.cms_documents for select to authenticated using ((select public.cms_role()) is not null);
create policy "cms people read" on public.cms_revisions for select to authenticated using ((select public.cms_role()) is not null);
create policy "cms people read" on public.lead_events for select to authenticated using ((select public.cms_role()) is not null);
create policy "cms people read" on public.cms_media for select to authenticated using ((select public.cms_role()) is not null);
create policy "cms people read" on public.leads for select to authenticated using ((select public.cms_role()) is not null);

-- The server's secret key: reads content for the site, links accounts to people, records uploads.
grant select on public.cms_documents to service_role;
grant select, update on public.cms_people to service_role;
grant select, insert, delete on public.cms_media to service_role;

-- Functions are callable by everyone unless told otherwise.
do $$
declare
  f regprocedure;
begin
  for f in
    select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public' and p.proname like 'cms\_%'
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
  end loop;
end
$$;
grant execute on function
  public.cms_role(),
  public.cms_save_draft(text, jsonb, integer),
  public.cms_publish(text, integer),
  public.cms_discard_draft(text, integer),
  public.cms_restore(bigint, integer),
  public.cms_add_person(text, text, text),
  public.cms_update_person(uuid, text, boolean),
  public.cms_set_lead_status(uuid, text),
  public.cms_add_lead_note(uuid, text)
to authenticated;
