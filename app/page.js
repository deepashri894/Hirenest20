import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, GraduationCap, HeartHandshake, Globe2, Users, UserCheck, ClipboardList, SearchCheck, Handshake, Quote } from 'lucide-react';
import { getContent, getCountries, getJobs, getTestimonials, countryName } from '@/lib/data';
import CountryCard from '@/components/CountryCard';
import JobCard from '@/components/JobCard';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const revalidate = 60;

const features = [
  { icon: Globe2, title: 'International Placement Opportunities', text: 'Access career pathways across seven destinations worldwide.' },
  { icon: Compass, title: 'Career Guidance and Support', text: 'Clear, honest guidance on choosing the right career direction.' },
  { icon: GraduationCap, title: 'Student and Fresher Placement Assistance', text: 'Dedicated support for students and first-time job seekers.' },
  { icon: Users, title: 'Professional Recruitment Support', text: 'A structured, professional approach to every application.' },
  { icon: HeartHandshake, title: 'Internship and Training Opportunities', text: 'Build practical, industry-ready skills through internships.' },
  { icon: UserCheck, title: 'Candidate-focused Placement Services', text: 'Your goals and profile guide how we match opportunities.' },
];

const steps = [
  { icon: ClipboardList, title: 'Register', text: 'Submit your application.' },
  { icon: SearchCheck, title: 'Profile Evaluation', text: 'Our team reviews your profile.' },
  { icon: Compass, title: 'Opportunity Matching', text: 'Find suitable opportunities.' },
  { icon: Handshake, title: 'Placement Assistance', text: 'Receive guidance throughout the placement process.' },
];

export default async function Home() {
  const [content, countries, jobs, testimonials] = await Promise.all([getContent(), getCountries(), getJobs(), getTestimonials()]);
  const featured = jobs.slice(0, 6);
  const sampleJobs = featured.some((j) => j.is_sample);
  const sampleStories = testimonials.some((t) => t.is_sample);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-sky-50">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/10 blur-3xl" aria-hidden />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden />
        <div className="absolute inset-0 opacity-[0.045] [background-image:radial-gradient(circle_at_center,#073B5C_1px,transparent_1px)] [background-size:26px_26px]" aria-hidden />
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white/80 px-4 py-2 text-sm font-semibold text-brand shadow-sm">
              <Globe2 size={16} className="text-accent" /> {content.trust_statement}
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-brand-dark sm:text-5xl lg:text-6xl">{content.hero_title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{content.hero_subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/placements" className="btn-primary">Explore Opportunities <ArrowRight size={16} /></Link>
              <Link href="/jobs" className="btn-outline-dark">Browse Jobs</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {countries.map((c) => (
                <Link key={c.slug} href={`/placements#${c.slug}`} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-brand/20 hover:text-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" width="20" height="14" className="h-3.5 w-5 rounded-sm object-cover" />{c.name}
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15} className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-brand/15 to-accent/20 blur-xl" aria-hidden />
              <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-lift sm:p-9">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-brand/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">Your next chapter</span>
                  <Globe2 size={19} className="text-accent" />
                </div>
                <Image src="/logo.png" alt="HireNest – Manpower & Internship Placement Drive" width={420} height={350} priority className="mx-auto h-auto w-64 sm:w-80" />
                <p className="mt-4 text-center text-sm font-medium text-slate-500">Career opportunities across {countries.length} destinations</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Countries */}
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading eyebrow="Destinations" title="Countries We Serve" text="Placement opportunities across seven destinations in Asia, the Gulf, Africa and beyond." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {countries.map((c, i) => <Reveal key={c.slug} delay={(i % 4) * 0.07}><CountryCard country={c} index={i} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Why HireNest" title="Why Choose HireNest?" text="A professional, candidate-first placement partner." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="card h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><f.icon size={24} /></div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-brand-dark">
        <div className="container-x">
          <SectionHeading light eyebrow="Process" title="How It Works" text="A simple four-step placement process." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                  <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-white/10">{i + 1}</span>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white"><s.icon size={24} /></div>
                  <h3 className="text-lg font-bold !text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Careers" title="Featured Opportunities"
            text={sampleJobs ? 'The listings below are clearly labelled sample content until real vacancies are published.' : 'Explore current openings and apply today.'} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((j, i) => <Reveal key={j.id} delay={(i % 3) * 0.07}><JobCard job={j} countryName={countryName(countries, j.country_slug)} /></Reveal>)}
          </div>
          <div className="mt-10 text-center"><Link href="/jobs" className="btn-blue">View All Opportunities <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      {/* Success stories */}
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading eyebrow="Success Stories" title="Candidate Success Stories"
            text={sampleStories ? 'Placeholder testimonials are shown until genuine candidate stories are shared with consent.' : 'Hear from candidates we have supported.'} />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <figure className="card h-full p-7">
                  <Quote className="text-accent" size={28} />
                  <blockquote className="mt-3 text-slate-600">{t.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {t.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.photo_url} alt={t.name} loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 font-bold text-brand">{t.name?.[0] || '?'}</span>
                    )}
                    <span><span className="block font-semibold text-brand-dark">{t.name}</span><span className="text-sm text-slate-500">{t.country}</span></span>
                  </figcaption>
                  {t.is_sample && <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-dark">Sample content</p>}
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-dark to-brand px-6 py-14 text-center sm:px-14">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/30 blur-2xl" aria-hidden />
              <h2 className="relative text-3xl font-extrabold !text-white sm:text-4xl">{content.cta_title}</h2>
              <p className="relative mx-auto mt-4 max-w-xl text-slate-200">{content.cta_text}</p>
              <Link href="/contact" className="btn-primary relative mt-8">Get Started Today <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
