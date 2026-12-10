'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { nav, site } from '@/lib/config';
import { countries } from '@/lib/seed';

export default function Footer() {
  const path = usePathname();
  if (path?.startsWith('/admin')) return null;
  return (
    <footer className="bg-brand-dark text-slate-300">
      <div className="container-x grid gap-10 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-flex rounded-2xl bg-white p-2">
            <Image src="/logo.png" alt="HireNest logo" width={176} height={147} className="h-auto w-44 object-contain" />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            HireNest is a recruitment and placement consultancy helping students, freshers and job seekers find career opportunities in India and abroad.
          </p>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="HireNest on Instagram"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent">
            <Instagram size={18} />
          </a>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Placement Countries</h3>
          <ul className="space-y-2 text-sm">
            {countries.map((c) => <li key={c.slug}><Link href={`/placements#${c.slug}`} className="hover:text-accent">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" />{site.address}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="hover:text-accent">{site.phone}</a></li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-accent" /><a href={`mailto:${site.email}`} className="break-all hover:text-accent">{site.email}</a></li>
          </ul>
          <p className="mt-3 text-xs text-slate-400">{site.hours}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© 2026 HireNest. All Rights Reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
