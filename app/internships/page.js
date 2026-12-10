import { MapPin, Timer } from 'lucide-react';
import { getCountries, getInternships } from '@/lib/data';
import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const revalidate = 60;
export const metadata = {
  title: 'Internship & Training Programmes',
  description: 'Internship placement and training opportunities for students and freshers with HireNest, an international recruitment and placement consultancy.',
  alternates: { canonical: '/internships' },
};

const process = ['Submit the enquiry form', 'Profile review by our team', 'Match with a suitable programme', 'Guidance through the placement process'];

export default async function Internships() {
  const [items, countries] = await Promise.all([getInternships(), getCountries()]);
  const publishedItems = items.filter((item) => {
    const title = String(item.title || '');
    const description = String(item.description || '');
    return !String(item.id || '').startsWith('sample-') &&
      !/\(sample\)/i.test(title) &&
      !/^sample listing\./i.test(description);
  });

  return (
    <>
      <PageHero eyebrow="Internship & Training" title="Start your career with hands-on experience" text="HireNest supports students and freshers with internship and training opportunities, particularly in hospitality." />
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading eyebrow="Programme details" title="Explore Internship Pathways" text="Learn how our training and placement support can help you take the next step." />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-7"><h2 className="text-2xl font-bold">Training information</h2>
              <p className="mt-3 text-slate-600">Training details, duration and structure will be shared by the HireNest team during profile evaluation. Contact us to learn about upcoming training programmes.</p></div>
            <div className="card p-7"><h2 className="text-2xl font-bold">Eligibility</h2>
              <p className="mt-3 text-slate-600">Open to students, freshers and job seekers. Specific eligibility criteria vary by programme and are listed with each opportunity.</p></div>
          </div>
        </div>
      </section>
      {publishedItems.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="Opportunities" title="Internship Opportunities" />
            <div className="grid gap-6 md:grid-cols-2">
              {publishedItems.map((it, i) => (
                <Reveal key={it.id} delay={i * 0.07}>
                  <div className="card h-full p-7">
                    <h3 className="text-xl font-bold">{it.title}</h3>
                    <p className="mt-3 text-sm text-slate-600">{it.description}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
                      {it.location && <span className="flex items-center gap-1.5"><MapPin size={15} className="text-brand" />{it.location}</span>}
                      {it.duration && <span className="flex items-center gap-1.5"><Timer size={15} className="text-brand" />{it.duration}</span>}
                    </div>
                    {it.eligibility && <p className="mt-3 text-sm"><strong className="text-brand-dark">Eligibility:</strong> {it.eligibility}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-extrabold">Application process</h2>
            <ol className="mt-6 space-y-4">
              {process.map((p, i) => (
                <li key={p} className="flex items-center gap-4"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-bold text-white">{i + 1}</span><span className="font-medium text-brand-dark">{p}</span></li>
              ))}
            </ol>
          </div>
          <div id="enquiry" className="card scroll-mt-24 p-7">
            <h2 className="mb-5 text-2xl font-bold">Internship enquiry</h2>
            <LeadForm mode="enquiry" countries={countries} source="internship" />
          </div>
        </div>
      </section>
    </>
  );
}
