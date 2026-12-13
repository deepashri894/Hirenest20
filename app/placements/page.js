import { CheckCircle2 } from 'lucide-react';
import { getCountries } from '@/lib/data';
import PageHero from '@/components/PageHero';
import CountryCard from '@/components/CountryCard';
import CountryEnquiry from '@/components/CountryEnquiry';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const revalidate = 0;
export const metadata = {
  title: 'International Job Placement – Kuwait, Dubai, Thailand, Mauritius, Maldives, Hong Kong',
  description: 'Overseas placement consultancy for abroad job opportunities in Kuwait, Thailand, Dubai, Mauritius, India, Maldives and Hong Kong. Foreign job opportunities for freshers.',
  alternates: { canonical: '/placements' },
};

export default async function Placements() {
  const countries = await getCountries();
  return (
    <>
      <PageHero eyebrow="International Placements" title="Career opportunities across seven destinations" text="Explore overseas placement support for Kuwait, Thailand, Dubai, Mauritius, India, Maldives and Hong Kong." />
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading title="Choose your destination" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {countries.map((c, i) => <Reveal key={c.slug} delay={(i % 4) * 0.07}><CountryCard country={c} index={i} /></Reveal>)}
          </div>
        </div>
      </section>
      <div>
        {countries.map((c, i) => (
          <section key={c.slug} id={c.slug} className={`section scroll-mt-20 ${i % 2 ? 'bg-brand-light' : ''}`}>
            <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
              <Reveal variant="left">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://flagcdn.com/w80/${c.code}.png`} alt={`${c.name} flag`} width="48" height="32" loading="lazy" className="h-8 w-12 rounded-md object-cover shadow" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-accent">{c.tagline}</p>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold">Placements in {c.name}</h2>
                <p className="mt-4 text-slate-600">{c.details}</p>
                <CountryEnquiry country={c} countries={countries} />
              </Reveal>
              <Reveal variant="right" delay={0.1}>
                <div className="card p-7">
                  <h3 className="text-lg font-bold">Available job categories</h3>
                  <p className="mt-1 text-xs text-slate-500">Editable placeholders – final categories depend on current openings.</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(c.categories || []).map((cat) => (
                      <li key={cat} className="flex items-center gap-2 rounded-xl bg-brand/5 px-4 py-3 text-sm font-medium text-brand-dark"><CheckCircle2 size={18} className="text-accent" />{cat}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
