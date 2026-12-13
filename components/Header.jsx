'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'shadow-card' : ''
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-[62px] sm:h-[68px]' : 'h-[72px] sm:h-[82px]'
        }`}
      >
        <Link href="/" aria-label="HireNest home" className="group flex shrink-0 items-center">
          <Image
            src="/logo-icon.png"
            alt=""
            width={89}
            height={57}
            priority
            className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              scrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-14'
            }`}
          />
          <span className="ml-1.5 font-display text-lg font-extrabold tracking-tight text-brand-dark sm:text-xl">
            Hire<span className="text-accent">Nest</span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Global careers
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => {
            const isActive = active(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`group relative rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isActive ? 'text-brand' : 'text-slate-600 hover:text-brand'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-brand/5"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{n.label}</span>
                <span
                  className={`pointer-events-none absolute bottom-1.5 left-3.5 right-3.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-200 ease-out ${
                    isActive ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
          <Link href="/jobs" className="btn-primary ml-3 !min-h-11 !px-5 !py-2.5">
            Find a job
          </Link>
        </nav>

        <button
          className="rounded-xl p-2.5 text-brand-dark ring-1 ring-slate-200 transition-all duration-200 hover:bg-slate-50 active:scale-95 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-controls="mobile-navigation"
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.16 }}
                className="block"
              >
                <X />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.16 }}
                className="block"
              >
                <Menu />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 origin-top border-t border-slate-100 bg-white/95 shadow-lift backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x flex max-h-[calc(100vh-5rem)] flex-col overflow-y-auto py-3">
              {nav.map((n, index) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                >
                  <Link
                    href={n.href}
                    className={`block rounded-lg px-3 py-3 font-medium transition-colors ${
                      active(n.href) ? 'bg-brand/10 text-brand' : 'text-slate-700 hover:bg-slate-50 hover:text-brand'
                    }`}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <Link href="/jobs" className="btn-primary mt-3">
                Apply Now
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
