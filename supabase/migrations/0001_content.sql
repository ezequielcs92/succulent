-- Succulent Spirits: blog ("What's Pouring") and product catalogue, editable from /admin.
-- Run once in the Supabase SQL editor (or `supabase db push`), then run seed.sql.

-- ---------------------------------------------------------------------------
-- Panel users. Accounts are created in Supabase Auth (no public sign-up); a row
-- here with a role is what lets an account into /admin.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'editor' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- security definer so RLS policies can call it without recursing into profiles' own policies
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid());
$$;

drop policy if exists "profiles: own row or staff" on public.profiles;
create policy "profiles: own row or staff" on public.profiles
  for select using (id = auth.uid() or public.is_staff());

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Posts. The body follows the article template of the Figma
-- ("What's Pouring Internal"): intro, text + photo, quote, photo + text, closing.
-- Paragraphs inside a text field are separated by a blank line.
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  excerpt text not null default '',
  published_on date not null default current_date,
  cover_image text,
  featured boolean not null default false,
  published boolean not null default false,
  intro text not null default '',
  side_a text not null default '',
  side_a_image text,
  quote text not null default '',
  quote_by text not null default '',
  side_b text not null default '',
  side_b_image text,
  closing text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists posts_published_on_idx on public.posts (published_on desc);
-- only one post leads the listing
create unique index if not exists posts_one_featured_idx on public.posts (featured) where featured;

drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
  for each row execute function public.touch_updated_at();

alter table public.posts enable row level security;

drop policy if exists "posts: public reads published" on public.posts;
create policy "posts: public reads published" on public.posts
  for select using (published or public.is_staff());

drop policy if exists "posts: staff writes" on public.posts;
create policy "posts: staff writes" on public.posts
  for all using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Products (Home "Pour In" grid today; brand/category pages later).
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in ('mezcal', 'tequila', 'other')),
  description text,
  image text,
  position integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_position_idx on public.products (category, position);

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

alter table public.products enable row level security;

drop policy if exists "products: public reads active" on public.products;
create policy "products: public reads active" on public.products
  for select using (active or public.is_staff());

drop policy if exists "products: staff writes" on public.products;
create policy "products: staff writes" on public.products
  for all using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Storage: public bucket for photos uploaded from the panel (compressed WebP).
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media: public read" on storage.objects;
create policy "media: public read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media: staff upload" on storage.objects;
create policy "media: staff upload" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_staff());

drop policy if exists "media: staff update" on storage.objects;
create policy "media: staff update" on storage.objects
  for update using (bucket_id = 'media' and public.is_staff());

drop policy if exists "media: staff delete" on storage.objects;
create policy "media: staff delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_staff());
