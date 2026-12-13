import PageHero from '@/components/PageHero';
import { InternshipsGridSkeleton } from '@/components/Skeletons';

export default function InternshipsLoading() {
  return (
    <>
      <PageHero
        eyebrow="Internship & Training"
        title="Start your career with hands-on experience"
        text="HireNest supports students and freshers with internship and training opportunities, particularly in hospitality."
      />
      <section className="section bg-brand-light">
        <div className="container-x">
          <InternshipsGridSkeleton count={2} />
        </div>
      </section>
    </>
  );
}
