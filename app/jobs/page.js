import { getCountries, getJobs } from '@/lib/data';
import PageHero from '@/components/PageHero';
import JobsExplorer from '@/components/JobsExplorer';

export const revalidate = 0;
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
          <JobsExplorer jobs={jobs} countries={countries} />
        </div>
      </section>
    </>
  );
}
