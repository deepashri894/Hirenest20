'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '@/lib/config';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  if (path?.startsWith('/admin')) return null;
  const active = (href) => (href === '/' ? path === '/' : path.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-shadow ${scrolled ? 'shadow-card' : ''}`}>
      <div className="container-x flex h-[72px] items-center justify-between sm:h-[82px]">
        <Link href="/" aria-label="HireNest home" className="flex shrink-0 items-center">
          <Image src="/logo-icon.png" alt="" width={89} height={57} priority className="h-12 w-auto object-contain sm:h-14" />
          <span className="ml-1.5 font-display text-lg font-extrabold tracking-tight text-brand-dark sm:text-xl">Hire<span className="text-accent">Nest</span><span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">Global careers</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${active(n.href) ? 'bg-brand/5 text-brand' : 'text-slate-600 hover:bg-slate-50 hover:text-brand'}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/jobs" className="btn-primary ml-3 !min-h-11 !px-5 !py-2.5">Find a job</Link>
        </nav>
        <button className="rounded-xl p-2.5 text-brand-dark ring-1 ring-slate-200 transition hover:bg-slate-50 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-controls="mobile-navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="absolute left-0 right-0 border-t border-slate-100 bg-white shadow-lift lg:hidden" aria-label="Mobile">
          <div className="container-x flex max-h-[calc(100vh-5rem)] flex-col overflow-y-auto py-3">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`rounded-lg px-3 py-3 font-medium ${active(n.href) ? 'bg-brand/10 text-brand' : 'text-slate-700'}`}>{n.label}</Link>
            ))}
            <Link href="/jobs" className="btn-primary mt-3">Apply Now</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
