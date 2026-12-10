import { getSupabase } from './supabase/client';
import * as seed from './seed';

async function load(table, fallback, build) {
  const sb = getSupabase();
  if (!sb) return fallback;
  try {
    let q = sb.from(table).select('*');
    if (build) q = build(q);
    const { data, error } = await q;
    if (error || !data || data.length === 0) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export const getCountries = () => load('countries', seed.countries, (q) => q.order('sort'));
export const getJobs = () =>
  load('jobs', seed.jobs, (q) => q.eq('is_active', true).order('created_at', { ascending: false }));
export const getInternships = () => load('internships', seed.internships, (q) => q.eq('is_active', true));
export const getTestimonials = () => load('testimonials', seed.testimonials, (q) => q.eq('is_active', true));

export async function getJob(id) {
  const jobs = await getJobs();
  return jobs.find((j) => String(j.id) === String(id)) || null;
}

export async function getContent() {
  const sb = getSupabase();
  if (!sb) return seed.content;
  try {
    const { data } = await sb.from('site_content').select('*');
    const out = { ...seed.content };
    (data || []).forEach((r) => { if (r.value) out[r.key] = r.value; });
    return out;
  } catch {
    return seed.content;
  }
}

export const countryName = (countries, slug) => countries.find((c) => c.slug === slug)?.name || slug;
