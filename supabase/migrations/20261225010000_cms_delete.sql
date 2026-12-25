-- The CMS, second part: what removes something, and two more lead statuses. On its own so that the first part, which only
-- adds, can go in without it.

alter table public.leads drop constraint if exists leads_status_check;
alter table public.leads add constraint leads_status_check check (status in ('new', 'contacted', 'qualified', 'won', 'lost', 'closed'));

-- Only documents people add can be deleted (case studies, and articles once the site has them); every other one belongs
-- to a page that exists in the code. History stays.
create function public.cms_delete_document(p_id text, p_version integer) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_id not like 'case/%' and p_id not like 'article/%' then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  perform public.cms_open(p_id, p_version);
  delete from public.cms_documents d where d.id = p_id;
end
$$;

-- For a person who asks for their data to be removed (privacy policy). Takes the notes with it.
create function public.cms_delete_lead(p_lead uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.cms_require(true);
  delete from public.leads l where l.id = p_lead;
end
$$;

-- Functions are callable by everyone unless told otherwise.
revoke all on function public.cms_delete_document(text, integer), public.cms_delete_lead(uuid) from public, anon, authenticated;
grant execute on function public.cms_delete_document(text, integer), public.cms_delete_lead(uuid) to authenticated;
