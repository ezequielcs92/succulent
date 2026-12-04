-- Brand and Category templates (Figma "Brand - Mal Bien" and "Category - Mezcal").
--
-- What the panel called "products" are brands: one bottle per producer on the Home grid and on a
-- category page. The table is renamed, gains the content of the brand page, and a new `products`
-- table holds each brand's expressions (Mal Bien White Label Espadín, Black Tape Papalote…).
-- Every text block of the design is its own column: the template decides alignment and position,
-- the panel only edits content.

-- ---------------------------------------------------------------------------
-- products -> brands
-- ---------------------------------------------------------------------------
alter table public.products rename to brands;
alter index if exists public.products_category_position_idx rename to brands_category_position_idx;
alter trigger products_touch on public.brands rename to brands_touch;
alter policy "products: public reads active" on public.brands rename to "brands: public reads active";
alter policy "products: staff writes" on public.brands rename to "brands: staff writes";

-- ---------------------------------------------------------------------------
-- Categories (Mezcal, Tequila, Destilado de Agave, Raicilla, Sotol, Bacanora, Pulque)
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  position integer not null default 0,
  published boolean not null default false,
  -- block 1: text left, photo right
  intro text not null default '',
  intro_image text,
  -- block 2: photo left, text right
  origin text not null default '',
  origin_image text,
  -- species
  species_title text not null default '',
  species jsonb not null default '[]'::jsonb,
  species_text text not null default '',
  -- "Craft": photo left, text right
  craft_text text not null default '',
  craft_image text,
  -- "The Good Stuff": right-aligned copy above the brand grid
  portfolio_text text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_species_is_array check (jsonb_typeof(species) = 'array')
);

drop trigger if exists categories_touch on public.categories;
create trigger categories_touch before update on public.categories
  for each row execute function public.touch_updated_at();

alter table public.categories enable row level security;

drop policy if exists "categories: public reads published" on public.categories;
create policy "categories: public reads published" on public.categories
  for select using (published or public.is_staff());

drop policy if exists "categories: staff writes" on public.categories;
create policy "categories: staff writes" on public.categories
  for all using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- Brand page content. `category` stays: it is the Home "Pour In" tab (mezcal / tequila / other),
-- while `category_id` is the spirit category page the brand belongs to.
-- ---------------------------------------------------------------------------
alter table public.brands
  add column if not exists category_id uuid references public.categories (id) on delete set null,
  add column if not exists page_published boolean not null default false,
  add column if not exists tag text,
  add column if not exists intro text not null default '',
  add column if not exists intro_image text,
  add column if not exists regions text[] not null default '{}',
  add column if not exists regions_text text not null default '',
  add column if not exists range_text text not null default '',
  add column if not exists why_a text not null default '',
  add column if not exists why_b text not null default '',
  add column if not exists website text,
  add column if not exists gallery text[] not null default '{}';

create index if not exists brands_category_id_idx on public.brands (category_id);

-- ---------------------------------------------------------------------------
-- Products: the expressions of each brand, shown on the brand page.
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references public.brands (id) on delete cascade,
  name text not null,
  image text,
  position integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_brand_position_idx on public.products (brand_id, position);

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
-- Data API privileges (RLS above still decides what each role sees)
-- ---------------------------------------------------------------------------
grant select on public.categories, public.products, public.brands to anon, authenticated;
grant insert, update, delete on public.categories, public.products, public.brands to authenticated;

-- ---------------------------------------------------------------------------
-- A brand can be on a category page without being on the Home "Pour In" grid
-- (the Mezcal page lists 13 brands, the Home tab 10): no tab = not on the Home.
-- ---------------------------------------------------------------------------
alter table public.brands alter column category drop not null;

-- Names of every category, drafts included, for the "More good stuff" stickers
-- (a draft shows as a sticker without a link). Only names and order are exposed.
create or replace view public.category_menu as
  select slug, name, position, published from public.categories;
grant select on public.category_menu to anon, authenticated;
