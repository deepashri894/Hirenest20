import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Briefcase, Clock, Factory, MapPin } from 'lucide-react';
import { getCountries, getJob, countryName } from '@/lib/data';
import LeadForm from '@/components/LeadForm';
import Reveal from '@/components/Reveal';

export const revalidate = 0;

export async function generateMetadata({ params }) {
  const job = await getJob(params.id);
  if (!job) return { title: 'Job not found' };
  return { title: job.title, description: `${job.title} – ${job.industry}. Apply online with HireNest.`, alternates: { canonical: `/jobs/${job.id}` } };
}

export default async function JobDetail({ params }) {
  const [job, countries] = await Promise.all([getJob(params.id), getCountries()]);
  if (!job) notFound();
  const country = countryName(countries, job.country_slug);
  const facts = [[MapPin, country], [Factory, job.industry], [Briefcase, job.experience], [Clock, job.job_type]];

  return (
    <section className="bg-brand-light py-10 sm:py-16">
      <div className="container-x">
        <Link href="/jobs" className="group mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-accent"><ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-1" /> All opportunities</Link>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal variant="left">
            <div className="card p-7 sm:p-10">
              {job.is_sample && <span className="mb-3 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-dark">Sample listing</span>}
              <h1 className="text-3xl font-extrabold">{job.title}</h1>
              <ul className="mt-5 flex flex-wrap gap-3">
                {facts.map(([Icon, text], i) => <li key={i} className="flex items-center gap-2 rounded-full bg-brand/5 px-4 py-2 text-sm text-brand-dark"><Icon size={15} className="text-brand" />{text}</li>)}
              </ul>
              <h2 className="mt-8 text-xl font-bold">Job description</h2>
              <p className="mt-2 whitespace-pre-line text-slate-600">{job.description}</p>
              {job.requirements && (<><h2 className="mt-8 text-xl font-bold">Requirements</h2><p className="mt-2 whitespace-pre-line text-slate-600">{job.requirements}</p></>)}
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.08}>
            <div id="apply" className="card h-fit scroll-mt-24 p-7">
              <h2 className="text-xl font-bold">Apply for this job</h2>
              <p className="mb-5 mt-1 text-sm text-slate-500">Fill in your details and our team will get in touch.</p>
              <LeadForm mode="application" countries={countries} defaultCountry={country} jobId={job.id} jobTitle={job.title} source="job" compact />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
