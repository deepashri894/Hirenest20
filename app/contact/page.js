import Image from 'next/image';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { getCountries } from '@/lib/data';
import { site } from '@/lib/config';
import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Reveal from '@/components/Reveal';

export const revalidate = 0;
export const metadata = {
  title: 'Contact HireNest – Overseas Placement Enquiry',
  description: 'Contact HireNest for international job placement, overseas recruitment and internship enquiries. Reach us by form, WhatsApp or Instagram.',
  alternates: { canonical: '/contact' },
};

export default async function Contact() {
  const countries = await getCountries();
  const items = [
    [MapPin, 'Office address', site.address], [Phone, 'Phone', site.phone], [Mail, 'Email', site.email], [Clock, 'Contact timings', site.hours],
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let’s talk about your career" text="Send us an enquiry and our team will get back to you." />
      <section className="section bg-brand-light">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal variant="left" className="space-y-6">
            <div className="card p-7">
              <div className="flex items-center gap-3"><Image src="/logo-icon.png" alt="HireNest logo" width={99} height={64} className="h-16 w-auto object-contain" /><h2 className="text-2xl font-extrabold">HireNest</h2></div>
              <ul className="mt-6 space-y-4">
                {items.map(([Icon, label, value]) => (
                  <li key={label} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon size={18} /></span>
                    <span><span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span><span className="text-brand-dark">{value}</span></span></li>
                ))}
                <li className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Instagram size={18} /></span>
                  <span><span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">Instagram</span>
                    <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-brand hover:text-accent">@hirenest_20</a></span></li>
              </ul>
            </div>
            <div className="card overflow-hidden">
              {site.mapEmbed ? (
                <iframe src={site.mapEmbed} title="HireNest office location" loading="lazy" className="h-64 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="flex h-64 items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-500">Google Map will appear here once the office address is provided (set NEXT_PUBLIC_MAP_EMBED_URL).</div>
              )}
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="card h-fit p-7 sm:p-9">
            <h2 className="mb-6 text-2xl font-bold">Send an enquiry</h2>
            <LeadForm mode="enquiry" countries={countries} source="contact" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
