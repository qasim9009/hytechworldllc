-- The database behind the admin app, at /admin.
--
-- Once, in Supabase:
--   1. Authentication, Users, Add user, Create new user: the email and password the admin will sign
--      in with. It has to be the only account there.
--   2. SQL Editor: paste this whole file and press Run.
--
-- It can be run again at any time. Nothing that has been saved is changed or lost.


-- ---------------------------------------------------------------- who gets in

-- Makes the one account of this project the admin's. An account that is added later never becomes
-- an admin by itself, not even when this is run again.
do $$
declare
  accounts uuid[] := array(select id from auth.users);
begin
  if exists (select 1 from auth.users where raw_app_meta_data ->> 'role' = 'admin') then
    return;
  elsif cardinality(accounts) = 0 then
    raise exception 'There is no account yet. Add the admin''s under Authentication, Users. Then run this again.';
  elsif cardinality(accounts) > 1 then
    raise exception 'There are % accounts. Keep only the admin''s under Authentication, Users. Then run this again.',
      cardinality(accounts);
  end if;

  update auth.users
  set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb,
      email_confirmed_at = coalesce(email_confirmed_at, now())
  where id = accounts[1];
end $$;

-- True for an account marked above, and for nobody else, however they signed up. People can't
-- mark themselves: only this database can write to that part of an account.
create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;


-- --------------------------------------------------------------------- leads

-- What people send through the contact form. Only the website's own server adds to it.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'contacted', 'done')),
  intent text not null check (intent in ('pickup', 'offer', 'question')),
  items text[] not null default '{}',
  details text not null check (char_length(details) <= 5000),
  name text not null check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 200),
  phone text not null default '' check (char_length(phone) <= 40)
);

create index if not exists leads_newest_first on public.leads (created_at desc);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant select, delete, update (status) on public.leads to authenticated;
grant all on public.leads to service_role;

drop policy if exists "The admin reads leads" on public.leads;
create policy "The admin reads leads" on public.leads
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "The admin moves leads along" on public.leads;
create policy "The admin moves leads along" on public.leads
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "The admin deletes leads" on public.leads;
create policy "The admin deletes leads" on public.leads
  for delete to authenticated using ((select public.is_admin()));


-- --------------------------------------------------------- calls and texts

-- Who tapped Call or Text on the website. The call or the text itself goes from their phone to the
-- company's, so there is no name or number here. Only the website's own server adds to it.
create table if not exists public.taps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('call', 'text')),
  -- Roughly where they were, like "Springfield, VA". Empty if nobody can tell.
  place text not null default '' check (char_length(place) <= 120),
  page text not null default '' check (char_length(page) <= 120),
  computer boolean not null default false,
  -- A code that stays the same for one person for one day, so they count once.
  person text not null check (char_length(person) <= 64),
  seen boolean not null default false,
  unique (kind, person)
);

create index if not exists taps_newest_first on public.taps (kind, created_at desc);

alter table public.taps enable row level security;
revoke all on public.taps from anon, authenticated;
grant select, delete, update (seen) on public.taps to authenticated;
grant all on public.taps to service_role;

drop policy if exists "The admin reads taps" on public.taps;
create policy "The admin reads taps" on public.taps
  for select to authenticated using ((select public.is_admin()));

drop policy if exists "The admin has seen taps" on public.taps;
create policy "The admin has seen taps" on public.taps
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "The admin removes taps" on public.taps;
create policy "The admin removes taps" on public.taps
  for delete to authenticated using ((select public.is_admin()));


-- -------------------------------------------------------------- testimonials

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  detail text not null default '' check (char_length(detail) <= 120),
  quote text not null check (char_length(quote) between 1 and 2000),
  -- Out of 5, halves included.
  stars numeric(2, 1) not null check (stars between 0.5 and 5 and stars * 2 = trunc(stars * 2)),
  -- File names in the "testimonials" bucket below.
  photo text,
  pictures text[] not null default '{}' check (cardinality(pictures) <= 6),
  -- On the website at all, and at the front of the list. The first three are on the homepage.
  shown boolean not null default true,
  featured boolean not null default false
);

alter table public.testimonials enable row level security;
revoke all on public.testimonials from anon, authenticated;
grant select on public.testimonials to anon;
grant select, insert, update, delete on public.testimonials to authenticated;
grant all on public.testimonials to service_role;

drop policy if exists "Everyone reads what is on the website" on public.testimonials;
create policy "Everyone reads what is on the website" on public.testimonials
  for select to anon using (shown);

drop policy if exists "The admin does everything with testimonials" on public.testimonials;
create policy "The admin does everything with testimonials" on public.testimonials
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));


-- -------------------------------------------------------- photos for them

-- Anyone who has a photo's address can see it, as on any website. Only the admin adds or removes.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('testimonials', 'testimonials', true, 2097152, array['image/jpeg'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "The admin lists testimonial photos" on storage.objects;
create policy "The admin lists testimonial photos" on storage.objects
  for select to authenticated
  using (bucket_id = 'testimonials' and (select public.is_admin()));

drop policy if exists "The admin adds testimonial photos" on storage.objects;
create policy "The admin adds testimonial photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'testimonials' and (select public.is_admin()));

drop policy if exists "The admin removes testimonial photos" on storage.objects;
create policy "The admin removes testimonial photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'testimonials' and (select public.is_admin()));


-- -------------------------------------------------------------------- alerts

-- The phones and computers that asked to be told about new leads, calls and texts.
create table if not exists public.push_subscriptions (
  endpoint text primary key check (endpoint like 'https://%'),
  keys jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;
grant select, insert, update, delete on public.push_subscriptions to authenticated;
grant all on public.push_subscriptions to service_role;

drop policy if exists "The admin turns alerts on and off" on public.push_subscriptions;
create policy "The admin turns alerts on and off" on public.push_subscriptions
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- The key that signs those alerts. The website makes it the first time it is needed. Nobody but
-- the website's server can read it, not even the admin: there is no policy here on purpose.
create table if not exists public.server_secrets (
  name text primary key,
  value jsonb not null
);

alter table public.server_secrets enable row level security;
revoke all on public.server_secrets from anon, authenticated;
grant all on public.server_secrets to service_role;


-- ------------------------------------------- the ones already on the website

-- So the admin can edit or remove them too. Only into an empty table, so never twice.
insert into public.testimonials (created_at, name, detail, stars, featured, quote)
select now() - place * interval '1 minute', name, detail, stars, featured, quote
from (values
  (1, 'Robert Hayes', 'Virginia', 5, true,
   'We recently upgraded our entire checkout setup and had no use for the previous POS terminals, barcode scanners, and other equipment. Rather than leaving everything sitting in storage, we contacted Hytech World. The offer was reasonable, communication was clear, and we were happy to turn unused equipment into some extra cash.'),
  (2, 'Jessica Morgan', 'Virginia', 4.5, true,
   'I had accumulated quite a collection of monitors, docking stations, keyboards, and other computer accessories over the years. Some were barely used. Hytech World gave me an option to sell the equipment instead of letting it collect dust. The whole experience was much more convenient than trying to find individual buyers.'),
  (3, 'Christopher Reed', 'Virginia', 5, true,
   'After completing a networking upgrade for a client, I was left with several devices that were no longer needed for the project. Finding someone interested in purchasing mixed equipment isn’t always easy. Hytech World made the process straightforward, and I appreciated having another option for equipment that still had value.'),
  (4, 'Ashley Brooks', 'Virginia', 4, false,
   'I was upgrading my gaming setup and decided to sell some of my older electronics rather than keep everything packed away. I reached out to Hytech World and found the experience refreshingly simple. It’s nice to have a place where you can explore selling your old tech without dealing with dozens of online buyers.'),
  (5, 'Matthew Collins', 'Virginia', 4.5, false,
   'We had several generations of electronic equipment from previous upgrades, and honestly, nobody had thought much about what to do with it. Hytech World helped us look at the value of that unused inventory. I also appreciated that they were open to discussing responsible recycling options for equipment that wasn’t suitable for further use.'),
  (6, 'Justin Reynolds', 'Virginia', 5, false,
   'We were closing an office and had a room full of old laptops. One list, one pickup, and the room was empty.'),
  (7, 'Madison Clarke', 'Virginia', 4, false,
   'They asked about the hard drives before I did. That told me what I needed to know.'),
  (8, 'Emily Richardson', 'Virginia', 4.5, false,
   'They picked up a box of phones and cables I had moved from house to house for ten years.'),
  (9, 'Lauren Mitchell', 'Virginia', 4, false,
   'We had forty tablets in a closet. Now we have a closet.'),
  (10, 'Ashley Morgan', 'Virginia', 5, false,
   'They said straight away what they could not take, so I did not carry an old TV down three floors for nothing.')
) as already (place, name, detail, stars, featured, quote)
where not exists (select 1 from public.testimonials);
