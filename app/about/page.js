import Image from 'next/image';
import { Eye, Target, Search, HeartHandshake, Globe2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const metadata = {
  title: 'About HireNest – Overseas Recruitment Agency',
  description: 'Learn about HireNest, an international recruitment and placement consultancy connecting students, freshers and job seekers with career opportunities abroad and in India.',
  alternates: { canonical: '/about' },
};

const blocks = [
  { icon: Search, title: 'Our Recruitment Approach', text: 'We evaluate every profile carefully, understand each candidate’s goals and qualifications, and match them with suitable opportunities through a clear, structured process.' },
  { icon: HeartHandshake, title: 'Our Commitment to Candidates', text: 'We are committed to honest communication, professional guidance and continued support at every stage of the placement journey.' },
  { icon: Globe2, title: 'Our Focus on International Placements', text: 'Our primary focus is connecting talented candidates with employment opportunities across Kuwait, Thailand, Dubai, Mauritius, India, the Maldives and Hong Kong.' },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A trusted partner for your global career" text="HireNest is a recruitment and placement consultancy focused on helping students, freshers and job seekers find employment and career opportunities in India and abroad." />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal variant="left">
            <h2 className="text-3xl font-extrabold">Who we are</h2>
            <p className="mt-4 text-slate-600">HireNest provides international recruitment, overseas job placement, manpower consultancy and internship placement services. Our primary focus is international placements — connecting talented candidates with suitable employment opportunities across different countries.</p>
            <p className="mt-4 text-slate-600">We work with students, freshers and experienced job seekers, guiding them from registration through to placement assistance.</p>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="flex justify-center">
            <div className="rounded-3xl bg-brand-light p-8 transition-transform duration-300 hover:scale-[1.02]"><Image src="/logo.png" alt="HireNest logo" width={360} height={300} className="h-auto w-72" /></div>
          </Reveal>
        </div>
      </section>
      <section className="section bg-brand-light">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal variant="left"><div className="card h-full p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent"><Eye /></div><h2 className="text-2xl font-bold">Our Vision</h2><p className="mt-3 text-slate-600">To become a trusted placement partner connecting talented individuals with career opportunities across the globe.</p></div></Reveal>
          <Reveal variant="right" delay={0.1}><div className="card h-full p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><Target /></div><h2 className="text-2xl font-bold">Our Mission</h2><p className="mt-3 text-slate-600">To guide and support candidates in finding suitable employment and career opportunities through professional recruitment and placement assistance.</p></div></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="Built around candidates" />
          <div className="grid gap-6 md:grid-cols-3">
            {blocks.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="card h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><b.icon /></div>
                  <h3 className="text-lg font-bold">{b.title}</h3><p className="mt-2 text-sm text-slate-600">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
