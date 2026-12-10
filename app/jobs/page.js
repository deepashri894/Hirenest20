import { getCountries, getJobs } from '@/lib/data';
import PageHero from '@/components/PageHero';
import JobsExplorer from '@/components/JobsExplorer';

export const revalidate = 60;
export const metadata = {
  title: 'Jobs & Career Opportunities Abroad',
  description: 'Search and filter international job opportunities by country, industry, experience and job type. Apply online with HireNest overseas recruitment agency.',
  alternates: { canonical: '/jobs' },
};

export default async function Jobs() {
  const [jobs, countries] = await Promise.all([getJobs(), getCountries()]);
  return (
    <>
      <PageHero eyebrow="Careers" title="Jobs & Career Opportunities" text="Search by country, industry, experience and job type, then apply online." />
      <section className="section bg-brand-light">
        <div className="container-x">
          {jobs.some((j) => j.is_sample) && (
            <p className="mb-6 rounded-xl bg-accent/10 p-4 text-sm text-accent-dark">Listings marked “Sample” are placeholder content shown until real vacancies are published.</p>
          )}
          <JobsExplorer jobs={jobs} countries={countries} />
        </div>
      </section>
    </>
  );
}
