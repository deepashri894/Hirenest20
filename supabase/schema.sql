-- HireNest database schema. Run in the Supabase SQL editor.
-- After creating your admin user (Authentication > Users), register them:
--   insert into public.admins (user_id) values ('<that user uuid>');

create extension if not exists pgcrypto;

create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create table if not exists public.countries (
  slug text primary key, name text not null, code text, tagline text, description text, details text,
  categories text[] default '{}', image_url text, sort int default 0
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null, country_slug text references public.countries(slug) on update cascade,
  industry text, experience text, job_type text, description text, requirements text,
  is_active boolean default true, is_sample boolean default false, created_at timestamptz default now()
);

create table if not exists public.internships (
  id uuid primary key default gen_random_uuid(),
  title text not null, field text, duration text, location text, description text, eligibility text,
  is_active boolean default true, created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null, country text, quote text not null, photo_url text,
  is_sample boolean default false, is_active boolean default true, created_at timestamptz default now()
);

create table if not exists public.site_content (key text primary key, value text);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete set null,
  job_title text, country text, full_name text not null, email text not null, phone text not null,
  qualification text, experience text, resume_url text, message text,
  status text default 'new', created_at timestamptz default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, email text not null, phone text not null, country text, job_role text,
  qualification text, experience text, message text, source text default 'contact',
  status text default 'new', created_at timestamptz default now()
);

-- Row Level Security
alter table public.admins enable row level security;
alter table public.countries enable row level security;
alter table public.jobs enable row level security;
alter table public.internships enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_content enable row level security;
alter table public.applications enable row level security;
alter table public.enquiries enable row level security;

-- Public can read published content
create policy "public read countries" on public.countries for select using (true);
create policy "public read jobs" on public.jobs for select using (is_active or public.is_admin());
create policy "public read internships" on public.internships for select using (is_active or public.is_admin());
create policy "public read testimonials" on public.testimonials for select using (is_active or public.is_admin());
create policy "public read content" on public.site_content for select using (true);

-- Admins manage everything
create policy "admin all countries" on public.countries for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all jobs" on public.jobs for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all internships" on public.internships for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());
create policy "admin read self" on public.admins for select using (user_id = auth.uid());

-- Visitors may submit (insert only), never read
create policy "public submit applications" on public.applications for insert with check (true);
create policy "public submit enquiries" on public.enquiries for insert with check (true);
create policy "admin all applications" on public.applications for all using (public.is_admin()) with check (public.is_admin());
create policy "admin all enquiries" on public.enquiries for all using (public.is_admin()) with check (public.is_admin());

-- Seed the seven destinations (edit later from the admin dashboard)
insert into public.countries (slug, name, code, tagline, description, details, categories, sort) values
('kuwait','Kuwait','kw','Gateway to the Gulf','A thriving Gulf economy with demand across hospitality, retail, healthcare and services.','Kuwait offers structured employment opportunities in a fast-growing Gulf market.',array['Hospitality','Retail','Healthcare','Administration'],1),
('thailand','Thailand','th','Land of Smiles','A global tourism hub with strong opportunities in hospitality and customer service.','Thailand’s tourism and hospitality sector offers career pathways for freshers and professionals.',array['Hospitality','Tourism','Customer Service','Food & Beverage'],2),
('dubai','Dubai (UAE)','ae','City of Possibilities','A world-class business and tourism capital with diverse career opportunities.','Dubai spans hospitality, retail, logistics and corporate services.',array['Hospitality','Retail','Logistics','Corporate Services'],3),
('mauritius','Mauritius','mu','The Island Paradise','Premier resorts and hotels offering internships and hospitality placements.','Mauritius is known for luxury resorts and hospitality management opportunities.',array['Hotel Management','Resort Operations','Food & Beverage','Front Office'],4),
('india','India','in','Careers at Home','Domestic placement support for students, freshers and experienced professionals.','HireNest supports candidates seeking employment within India across industries.',array['IT & Software','Hospitality','Sales & Marketing','Administration'],5),
('maldives','Maldives','mv','Resort Careers','Luxury island resorts with opportunities in hospitality and guest services.','The Maldives offers rewarding careers in resort operations and guest experience.',array['Resort Operations','Housekeeping','Food & Beverage','Guest Services'],6),
('hong-kong','Hong Kong','hk','Asia’s World City','A leading international finance and services hub with varied opportunities.','Hong Kong provides opportunities across hospitality, retail and professional services.',array['Hospitality','Retail','Finance Support','Customer Service'],7)
on conflict (slug) do nothing;
