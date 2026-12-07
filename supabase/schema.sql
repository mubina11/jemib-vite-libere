-- Run this in Supabase → SQL Editor.

create table if not exists wines (
  wine_id    bigint generated always as identity primary key,
  wine_name  text not null,
  type       text not null check (type in ('R', 'W')),
  grape      text,
  region     text,
  price      numeric(8,2),
  image_url  text,
  in_stock   boolean not null default true
);

create table if not exists vineyard_plots (
  id             bigint generated always as identity primary key,
  name           text not null,
  description    text,
  vines_count    int not null,
  price_per_year numeric(8,2) not null,
  available      boolean not null default true,
  created_at     timestamptz not null default now()
);

create table if not exists adoptions (
  id         bigint generated always as identity primary key,
  plot_id    bigint not null references vineyard_plots(id),
  full_name  text not null,
  email      text not null,
  message    text,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id         bigint generated always as identity primary key,
  name       text not null,
  email      text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: visitors can read wines/plots and submit forms, nothing else.
alter table wines            enable row level security;
alter table vineyard_plots   enable row level security;
alter table adoptions        enable row level security;
alter table contact_messages enable row level security;

create policy "Public can read wines"
  on wines for select using (true);

create policy "Public can read plots"
  on vineyard_plots for select using (true);

create policy "Public can submit adoption requests"
  on adoptions for insert with check (true);

create policy "Public can send contact messages"
  on contact_messages for insert with check (true);

-- Sample data (delete or replace with your own)
insert into wines (wine_name, type, grape, region, price) values
  ('Riserva', 'R', 'Nebbiolo', 'Piedmont', 38.00),
  ('Colle Alto', 'W', 'Arneis', 'Piedmont', 16.50);

insert into vineyard_plots (name, description, vines_count, price_per_year) values
  ('South Slope', 'Old Barbera vines facing south, around 40 years old.', 10, 180.00),
  ('The Terrace', 'Young Nebbiolo planted on the lower terrace.', 6, 140.00),
  ('Chalk Row', 'A single row of Arneis on white soil.', 4, 95.00);
