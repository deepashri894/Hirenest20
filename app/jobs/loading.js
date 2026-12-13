import PageHero from '@/components/PageHero';
import { JobsGridSkeleton } from '@/components/Skeletons';

export default function JobsLoading() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Jobs & Career Opportunities"
        text="Search by country, industry, experience and job type, then apply online."
      />
      <section className="section bg-brand-light">
        <div className="container-x space-y-6">
          <div className="card grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5" aria-hidden="true">
            <div className="skeleton h-12 rounded-xl sm:col-span-2 lg:col-span-5" />
            <div className="skeleton h-12 rounded-xl" />
            <div className="skeleton h-12 rounded-xl" />
            <div className="skeleton h-12 rounded-xl" />
            <div className="skeleton h-12 rounded-xl" />
            <div className="skeleton h-12 rounded-xl" />
          </div>
          <JobsGridSkeleton count={6} />
        </div>
      </section>
    </>
  );
}
