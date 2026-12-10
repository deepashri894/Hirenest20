<<<<<<< HEAD
# HireNest website

Next.js 14 (App Router) + Tailwind CSS + Supabase + Framer Motion + Lucide.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
```
Without Supabase credentials the site shows clearly-labelled sample content and forms return a "not enabled" message.

## Connect Supabase
1. Create a Supabase project.
2. SQL Editor → run `supabase/schema.sql` (tables, Row Level Security, the 7 countries).
3. Authentication → Users → add your admin user, then run:
   `insert into public.admins (user_id) values ('<user uuid>');`
4. Put the project URL and **anon** key in `.env.local` (see `.env.example`). Never use the service-role key in this project.
5. Restart, then log in at `/admin`.

Security model: the anon key is public by design. Visitors can only *insert* applications/enquiries and *read* published content; everything else requires a logged-in user listed in `admins` (enforced by RLS).

## Company details
The default contact details are configured in `lib/config.js` and included on the public contact page and footer. To override them, set `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP` (digits with country code), `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS`, `NEXT_PUBLIC_MAP_EMBED_URL` (Google Maps → Share → Embed → src URL), or `NEXT_PUBLIC_SITE_URL` in `.env.local`.

## Images
Country cards use gradients + flags until you add a landmark photo URL per country in Admin → Countries.
Use only photos you have rights to.

## To do before launch
- Replace sample jobs/internships/testimonials from `/admin`.
- Have Privacy Policy and Terms reviewed legally.
=======
# Hirenest20
Hirenest manpower and placements
>>>>>>> f1cf4c31e69c93bcd9fba92613b79d41d6fcff1c
