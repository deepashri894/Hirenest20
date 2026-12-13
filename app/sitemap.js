import { site } from '@/lib/config';
import { getJobs } from '@/lib/data';

export const revalidate = 0;

export default async function sitemap() {
  const jobs = await getJobs();
  const pages = ['', '/about', '/placements', '/jobs', '/internships', '/contact', '/privacy', '/terms'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: 'weekly', priority: p === '' ? 1 : 0.7 })),
    ...jobs.map((j) => ({ url: `${site.url}/jobs/${j.id}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 })),
  ];
}
