import PageHero from '@/components/PageHero';

export const metadata = { title: 'Terms and Conditions', description: 'Terms and conditions for using the HireNest website and services.', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <>
      <PageHero title="Terms and Conditions" />
      <section className="section"><div className="container-x max-w-3xl space-y-5 text-slate-600">
        <p className="rounded-xl bg-accent/10 p-4 text-sm text-accent-dark">Template text – please have this reviewed by a legal professional before launch.</p>
        <h2 className="text-2xl font-bold">Use of this website</h2>
        <p>The information on this website is provided for general guidance about HireNest’s recruitment and placement services.</p>
        <h2 className="text-2xl font-bold">No guarantee of employment</h2>
        <p>HireNest provides placement assistance and guidance. Submitting an application does not guarantee a job offer, interview or placement. Final hiring decisions rest with employers.</p>
        <h2 className="text-2xl font-bold">Accuracy of information</h2>
        <p>Candidates must provide accurate and truthful information. Job listings and opportunities may change or be withdrawn without notice.</p>
        <h2 className="text-2xl font-bold">Changes</h2>
        <p>We may update these terms from time to time. Continued use of the site constitutes acceptance of the updated terms.</p>
      </div></section>
    </>
  );
}
