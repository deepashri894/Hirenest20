import { listSheetRecords } from './google-sheets';
import * as seed from './seed';

const fallbackCountryFlagCodes = {
  germany: 'de',
  oman: 'om',
  saudi: 'sa',
  'saudi-arabia': 'sa',
  'saudi arabia': 'sa',
};

function withCountryFlagCode(country) {
  const code = String(country.code || '').trim().toLowerCase();
  const slug = String(country.slug || '').trim().toLowerCase();
  const name = String(country.name || '').trim().toLowerCase();
  return {
    ...country,
    code: code || fallbackCountryFlagCodes[slug] || fallbackCountryFlagCodes[name] || fallbackCountryFlagCodes[name.replace(/\s+/g, '-')] || '',
  };
}

async function load(table, fallback, transform = (rows) => rows) {
  try {
    const data = await listSheetRecords(table);
    return data.length ? transform(data) : fallback;
  } catch (error) {
    console.error(`Unable to load ${table} from Google Sheets:`, error.message);
    return fallback;
  }
}

export const getCountries = () => load('countries', seed.countries, (rows) => {
  const rowsBySlug = new Map(rows.map((country) => [country.slug, country]));
  const seededSlugs = new Set(seed.countries.map((country) => country.slug));
  const countries = [
    ...seed.countries.map((country) => ({ ...country, ...rowsBySlug.get(country.slug) })),
    ...rows.filter((country) => !seededSlugs.has(country.slug)),
  ];
  return countries.map(withCountryFlagCode).sort((a, b) => Number(a.sort) - Number(b.sort));
});
export const getJobs = () => load('jobs', seed.jobs, (rows) =>
  rows.filter((job) => job.is_active).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)));
export const getInternships = () => load('internships', seed.internships, (rows) => rows.filter((item) => item.is_active));
export const getTestimonials = () => load('testimonials', seed.testimonials.filter((item) => item.is_active && !item.is_sample && item.quote), (rows) =>
  rows.filter((item) => item.is_active && !item.is_sample && item.quote)
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .map((item) => ({
      id: item.id,
      created_at: item.created_at,
      updated_at: item.updated_at,
      name: item.name,
      country: item.country,
      quote: item.quote,
      photo_url: item.photo_url,
      is_sample: item.is_sample,
      is_active: item.is_active,
      rating: item.rating,
    })));

export async function getJob(id) {
  const jobs = await getJobs();
  return jobs.find((j) => String(j.id) === String(id)) || null;
}

export async function getContent() {
  try {
    const data = await listSheetRecords('site_content');
    const out = { ...seed.content };
    data.forEach((r) => { if (r.value) out[r.key] = r.value; });
    return out;
  } catch (error) {
    console.error('Unable to load site content from Google Sheets:', error.message);
    return seed.content;
  }
}

export const countryName = (countries, slug) => countries.find((c) => c.slug === slug)?.name || slug;
