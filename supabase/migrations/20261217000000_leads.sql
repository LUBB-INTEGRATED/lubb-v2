-- Session requests from the website booking form (/api/lead).
-- Only the server writes here, with the secret key. Row level security is on and no policy
-- is granted to anon or authenticated, so the public keys can neither read nor insert leads.

create table if not exists public.leads (
  id           uuid primary key default gen_random_uuid(),
  received_at  timestamptz not null default now(),
  name         text not null check (char_length(name) between 3 and 120),
  company      text not null check (char_length(company) between 2 and 160),
  email        text not null check (char_length(email) <= 200),
  whatsapp     text not null check (char_length(whatsapp) <= 40),
  stage        text not null check (char_length(stage) <= 60),
  service      text not null check (service in ('web','erp','automation','cloud','brand','marketing','video','photo','unsure')),
  description  text not null default '' check (char_length(description) <= 3000),
  lang         text not null check (lang in ('ar','en')),
  source       text not null default '' check (char_length(source) <= 40),
  status       text not null default 'new' check (status in ('new','contacted','qualified','closed'))
);

comment on table public.leads is 'Booking form requests from the LUBB website. Written by /api/lead with the secret key only.';

create index if not exists leads_received_at_idx on public.leads (received_at desc);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
