# Vineyard site

React (Vite) + React Router + Supabase.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key
   (Supabase → Project Settings → API).
3. In Supabase → SQL Editor, run `supabase/schema.sql`. It creates the tables, row level
   security policies and a few sample rows.
4. `npm run dev`

## Structure

```
src/
  App.jsx                  routes
  components/Layout.jsx    header, nav, footer
  hooks/useSupabaseQuery.js  small data-loading hook
  lib/supabase.js          Supabase client (null if .env is missing)
  pages/                   Home, Catalogue, AdoptVineyard, About, Contacts, NotFound
supabase/schema.sql        tables, RLS, seed data
```

## Tables

| Table              | Used by            | Public access |
| ------------------ | ------------------ | ------------- |
| `wines`            | Catalogue          | read          |
| `vineyard_plots`   | Adopt a vineyard   | read          |
| `adoptions`        | Adopt a vineyard   | insert only   |
| `contact_messages` | Contacts           | insert only   |

Submissions are visible in the Supabase dashboard (Table Editor).

## Deploying

`npm run build` outputs to `dist/`. Single-page-app routing needs a fallback to `index.html`
on your host (Netlify, Vercel and Cloudflare Pages offer this).

## Images

Put photos in `public/images/`. The homepage uses `hero.jpg` (wide landscape, about 2000×800)
and `story.jpg` (about 1200×750). Current files are low-resolution crops from the mockup, so replace
them with real photos using the same names, or change `HERO_IMAGE` / `STORY_IMAGE` at the top of
`src/pages/Home.jsx`. Anything in `public/` is served from the site root, e.g. `/images/hero.jpg`.
